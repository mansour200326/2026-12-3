var zb=Object.defineProperty;var Ob=(i,e,n)=>e in i?zb(i,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):i[e]=n;var ne=(i,e,n)=>Ob(i,typeof e!="symbol"?e+"":e,n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function n(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=n(o);fetch(o.href,l)}})();function Ib(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var eh={exports:{}},qa={},th={exports:{}},ze={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fx;function Vb(){if(fx)return ze;fx=1;var i=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),y=Symbol.iterator;function v(M){return M===null||typeof M!="object"?null:(M=y&&M[y]||M["@@iterator"],typeof M=="function"?M:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,b={};function k(M,$,ve){this.props=M,this.context=$,this.refs=b,this.updater=ve||w}k.prototype.isReactComponent={},k.prototype.setState=function(M,$){if(typeof M!="object"&&typeof M!="function"&&M!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,M,$,"setState")},k.prototype.forceUpdate=function(M){this.updater.enqueueForceUpdate(this,M,"forceUpdate")};function C(){}C.prototype=k.prototype;function j(M,$,ve){this.props=M,this.context=$,this.refs=b,this.updater=ve||w}var N=j.prototype=new C;N.constructor=j,S(N,k.prototype),N.isPureReactComponent=!0;var P=Array.isArray,L=Object.prototype.hasOwnProperty,O={current:null},R={key:!0,ref:!0,__self:!0,__source:!0};function I(M,$,ve){var fe,we={},_e=null,be=null;if($!=null)for(fe in $.ref!==void 0&&(be=$.ref),$.key!==void 0&&(_e=""+$.key),$)L.call($,fe)&&!R.hasOwnProperty(fe)&&(we[fe]=$[fe]);var Ce=arguments.length-2;if(Ce===1)we.children=ve;else if(1<Ce){for(var Pe=Array(Ce),pt=0;pt<Ce;pt++)Pe[pt]=arguments[pt+2];we.children=Pe}if(M&&M.defaultProps)for(fe in Ce=M.defaultProps,Ce)we[fe]===void 0&&(we[fe]=Ce[fe]);return{$$typeof:i,type:M,key:_e,ref:be,props:we,_owner:O.current}}function H(M,$){return{$$typeof:i,type:M.type,key:$,ref:M.ref,props:M.props,_owner:M._owner}}function z(M){return typeof M=="object"&&M!==null&&M.$$typeof===i}function J(M){var $={"=":"=0",":":"=2"};return"$"+M.replace(/[=:]/g,function(ve){return $[ve]})}var Y=/\/+/g;function he(M,$){return typeof M=="object"&&M!==null&&M.key!=null?J(""+M.key):$.toString(36)}function se(M,$,ve,fe,we){var _e=typeof M;(_e==="undefined"||_e==="boolean")&&(M=null);var be=!1;if(M===null)be=!0;else switch(_e){case"string":case"number":be=!0;break;case"object":switch(M.$$typeof){case i:case e:be=!0}}if(be)return be=M,we=we(be),M=fe===""?"."+he(be,0):fe,P(we)?(ve="",M!=null&&(ve=M.replace(Y,"$&/")+"/"),se(we,$,ve,"",function(pt){return pt})):we!=null&&(z(we)&&(we=H(we,ve+(!we.key||be&&be.key===we.key?"":(""+we.key).replace(Y,"$&/")+"/")+M)),$.push(we)),1;if(be=0,fe=fe===""?".":fe+":",P(M))for(var Ce=0;Ce<M.length;Ce++){_e=M[Ce];var Pe=fe+he(_e,Ce);be+=se(_e,$,ve,Pe,we)}else if(Pe=v(M),typeof Pe=="function")for(M=Pe.call(M),Ce=0;!(_e=M.next()).done;)_e=_e.value,Pe=fe+he(_e,Ce++),be+=se(_e,$,ve,Pe,we);else if(_e==="object")throw $=String(M),Error("Objects are not valid as a React child (found: "+($==="[object Object]"?"object with keys {"+Object.keys(M).join(", ")+"}":$)+"). If you meant to render a collection of children, use an array instead.");return be}function pe(M,$,ve){if(M==null)return M;var fe=[],we=0;return se(M,fe,"","",function(_e){return $.call(ve,_e,we++)}),fe}function ce(M){if(M._status===-1){var $=M._result;$=$(),$.then(function(ve){(M._status===0||M._status===-1)&&(M._status=1,M._result=ve)},function(ve){(M._status===0||M._status===-1)&&(M._status=2,M._result=ve)}),M._status===-1&&(M._status=0,M._result=$)}if(M._status===1)return M._result.default;throw M._result}var te={current:null},U={transition:null},Q={ReactCurrentDispatcher:te,ReactCurrentBatchConfig:U,ReactCurrentOwner:O};function T(){throw Error("act(...) is not supported in production builds of React.")}return ze.Children={map:pe,forEach:function(M,$,ve){pe(M,function(){$.apply(this,arguments)},ve)},count:function(M){var $=0;return pe(M,function(){$++}),$},toArray:function(M){return pe(M,function($){return $})||[]},only:function(M){if(!z(M))throw Error("React.Children.only expected to receive a single React element child.");return M}},ze.Component=k,ze.Fragment=n,ze.Profiler=o,ze.PureComponent=j,ze.StrictMode=r,ze.Suspense=d,ze.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Q,ze.act=T,ze.cloneElement=function(M,$,ve){if(M==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+M+".");var fe=S({},M.props),we=M.key,_e=M.ref,be=M._owner;if($!=null){if($.ref!==void 0&&(_e=$.ref,be=O.current),$.key!==void 0&&(we=""+$.key),M.type&&M.type.defaultProps)var Ce=M.type.defaultProps;for(Pe in $)L.call($,Pe)&&!R.hasOwnProperty(Pe)&&(fe[Pe]=$[Pe]===void 0&&Ce!==void 0?Ce[Pe]:$[Pe])}var Pe=arguments.length-2;if(Pe===1)fe.children=ve;else if(1<Pe){Ce=Array(Pe);for(var pt=0;pt<Pe;pt++)Ce[pt]=arguments[pt+2];fe.children=Ce}return{$$typeof:i,type:M.type,key:we,ref:_e,props:fe,_owner:be}},ze.createContext=function(M){return M={$$typeof:u,_currentValue:M,_currentValue2:M,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},M.Provider={$$typeof:l,_context:M},M.Consumer=M},ze.createElement=I,ze.createFactory=function(M){var $=I.bind(null,M);return $.type=M,$},ze.createRef=function(){return{current:null}},ze.forwardRef=function(M){return{$$typeof:c,render:M}},ze.isValidElement=z,ze.lazy=function(M){return{$$typeof:m,_payload:{_status:-1,_result:M},_init:ce}},ze.memo=function(M,$){return{$$typeof:p,type:M,compare:$===void 0?null:$}},ze.startTransition=function(M){var $=U.transition;U.transition={};try{M()}finally{U.transition=$}},ze.unstable_act=T,ze.useCallback=function(M,$){return te.current.useCallback(M,$)},ze.useContext=function(M){return te.current.useContext(M)},ze.useDebugValue=function(){},ze.useDeferredValue=function(M){return te.current.useDeferredValue(M)},ze.useEffect=function(M,$){return te.current.useEffect(M,$)},ze.useId=function(){return te.current.useId()},ze.useImperativeHandle=function(M,$,ve){return te.current.useImperativeHandle(M,$,ve)},ze.useInsertionEffect=function(M,$){return te.current.useInsertionEffect(M,$)},ze.useLayoutEffect=function(M,$){return te.current.useLayoutEffect(M,$)},ze.useMemo=function(M,$){return te.current.useMemo(M,$)},ze.useReducer=function(M,$,ve){return te.current.useReducer(M,$,ve)},ze.useRef=function(M){return te.current.useRef(M)},ze.useState=function(M){return te.current.useState(M)},ze.useSyncExternalStore=function(M,$,ve){return te.current.useSyncExternalStore(M,$,ve)},ze.useTransition=function(){return te.current.useTransition()},ze.version="18.3.1",ze}var dx;function zp(){return dx||(dx=1,th.exports=Vb()),th.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hx;function Bb(){if(hx)return qa;hx=1;var i=zp(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(c,d,p){var m,y={},v=null,w=null;p!==void 0&&(v=""+p),d.key!==void 0&&(v=""+d.key),d.ref!==void 0&&(w=d.ref);for(m in d)r.call(d,m)&&!l.hasOwnProperty(m)&&(y[m]=d[m]);if(c&&c.defaultProps)for(m in d=c.defaultProps,d)y[m]===void 0&&(y[m]=d[m]);return{$$typeof:e,type:c,key:v,ref:w,props:y,_owner:o.current}}return qa.Fragment=n,qa.jsx=u,qa.jsxs=u,qa}var px;function Hb(){return px||(px=1,eh.exports=Bb()),eh.exports}var x=Hb(),G=zp();const Ws=Ib(G);var ec={},nh={exports:{}},zn={},ih={exports:{}},rh={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mx;function Wb(){return mx||(mx=1,(function(i){function e(U,Q){var T=U.length;U.push(Q);e:for(;0<T;){var M=T-1>>>1,$=U[M];if(0<o($,Q))U[M]=Q,U[T]=$,T=M;else break e}}function n(U){return U.length===0?null:U[0]}function r(U){if(U.length===0)return null;var Q=U[0],T=U.pop();if(T!==Q){U[0]=T;e:for(var M=0,$=U.length,ve=$>>>1;M<ve;){var fe=2*(M+1)-1,we=U[fe],_e=fe+1,be=U[_e];if(0>o(we,T))_e<$&&0>o(be,we)?(U[M]=be,U[_e]=T,M=_e):(U[M]=we,U[fe]=T,M=fe);else if(_e<$&&0>o(be,T))U[M]=be,U[_e]=T,M=_e;else break e}}return Q}function o(U,Q){var T=U.sortIndex-Q.sortIndex;return T!==0?T:U.id-Q.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;i.unstable_now=function(){return l.now()}}else{var u=Date,c=u.now();i.unstable_now=function(){return u.now()-c}}var d=[],p=[],m=1,y=null,v=3,w=!1,S=!1,b=!1,k=typeof setTimeout=="function"?setTimeout:null,C=typeof clearTimeout=="function"?clearTimeout:null,j=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function N(U){for(var Q=n(p);Q!==null;){if(Q.callback===null)r(p);else if(Q.startTime<=U)r(p),Q.sortIndex=Q.expirationTime,e(d,Q);else break;Q=n(p)}}function P(U){if(b=!1,N(U),!S)if(n(d)!==null)S=!0,ce(L);else{var Q=n(p);Q!==null&&te(P,Q.startTime-U)}}function L(U,Q){S=!1,b&&(b=!1,C(I),I=-1),w=!0;var T=v;try{for(N(Q),y=n(d);y!==null&&(!(y.expirationTime>Q)||U&&!J());){var M=y.callback;if(typeof M=="function"){y.callback=null,v=y.priorityLevel;var $=M(y.expirationTime<=Q);Q=i.unstable_now(),typeof $=="function"?y.callback=$:y===n(d)&&r(d),N(Q)}else r(d);y=n(d)}if(y!==null)var ve=!0;else{var fe=n(p);fe!==null&&te(P,fe.startTime-Q),ve=!1}return ve}finally{y=null,v=T,w=!1}}var O=!1,R=null,I=-1,H=5,z=-1;function J(){return!(i.unstable_now()-z<H)}function Y(){if(R!==null){var U=i.unstable_now();z=U;var Q=!0;try{Q=R(!0,U)}finally{Q?he():(O=!1,R=null)}}else O=!1}var he;if(typeof j=="function")he=function(){j(Y)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,pe=se.port2;se.port1.onmessage=Y,he=function(){pe.postMessage(null)}}else he=function(){k(Y,0)};function ce(U){R=U,O||(O=!0,he())}function te(U,Q){I=k(function(){U(i.unstable_now())},Q)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(U){U.callback=null},i.unstable_continueExecution=function(){S||w||(S=!0,ce(L))},i.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<U?Math.floor(1e3/U):5},i.unstable_getCurrentPriorityLevel=function(){return v},i.unstable_getFirstCallbackNode=function(){return n(d)},i.unstable_next=function(U){switch(v){case 1:case 2:case 3:var Q=3;break;default:Q=v}var T=v;v=Q;try{return U()}finally{v=T}},i.unstable_pauseExecution=function(){},i.unstable_requestPaint=function(){},i.unstable_runWithPriority=function(U,Q){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var T=v;v=U;try{return Q()}finally{v=T}},i.unstable_scheduleCallback=function(U,Q,T){var M=i.unstable_now();switch(typeof T=="object"&&T!==null?(T=T.delay,T=typeof T=="number"&&0<T?M+T:M):T=M,U){case 1:var $=-1;break;case 2:$=250;break;case 5:$=1073741823;break;case 4:$=1e4;break;default:$=5e3}return $=T+$,U={id:m++,callback:Q,priorityLevel:U,startTime:T,expirationTime:$,sortIndex:-1},T>M?(U.sortIndex=T,e(p,U),n(d)===null&&U===n(p)&&(b?(C(I),I=-1):b=!0,te(P,T-M))):(U.sortIndex=$,e(d,U),S||w||(S=!0,ce(L))),U},i.unstable_shouldYield=J,i.unstable_wrapCallback=function(U){var Q=v;return function(){var T=v;v=Q;try{return U.apply(this,arguments)}finally{v=T}}}})(rh)),rh}var gx;function Ub(){return gx||(gx=1,ih.exports=Wb()),ih.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xx;function $b(){if(xx)return zn;xx=1;var i=zp(),e=Ub();function n(t){for(var s="https://reactjs.org/docs/error-decoder.html?invariant="+t,a=1;a<arguments.length;a++)s+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+t+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(t,s){u(t,s),u(t+"Capture",s)}function u(t,s){for(o[t]=s,t=0;t<s.length;t++)r.add(s[t])}var c=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},y={};function v(t){return d.call(y,t)?!0:d.call(m,t)?!1:p.test(t)?y[t]=!0:(m[t]=!0,!1)}function w(t,s,a,f){if(a!==null&&a.type===0)return!1;switch(typeof s){case"function":case"symbol":return!0;case"boolean":return f?!1:a!==null?!a.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function S(t,s,a,f){if(s===null||typeof s>"u"||w(t,s,a,f))return!0;if(f)return!1;if(a!==null)switch(a.type){case 3:return!s;case 4:return s===!1;case 5:return isNaN(s);case 6:return isNaN(s)||1>s}return!1}function b(t,s,a,f,h,g,_){this.acceptsBooleans=s===2||s===3||s===4,this.attributeName=f,this.attributeNamespace=h,this.mustUseProperty=a,this.propertyName=t,this.type=s,this.sanitizeURL=g,this.removeEmptyString=_}var k={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){k[t]=new b(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var s=t[0];k[s]=new b(s,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){k[t]=new b(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){k[t]=new b(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){k[t]=new b(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){k[t]=new b(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){k[t]=new b(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){k[t]=new b(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){k[t]=new b(t,5,!1,t.toLowerCase(),null,!1,!1)});var C=/[\-:]([a-z])/g;function j(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var s=t.replace(C,j);k[s]=new b(s,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var s=t.replace(C,j);k[s]=new b(s,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var s=t.replace(C,j);k[s]=new b(s,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){k[t]=new b(t,1,!1,t.toLowerCase(),null,!1,!1)}),k.xlinkHref=new b("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){k[t]=new b(t,1,!1,t.toLowerCase(),null,!0,!0)});function N(t,s,a,f){var h=k.hasOwnProperty(s)?k[s]:null;(h!==null?h.type!==0:f||!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(S(s,a,h,f)&&(a=null),f||h===null?v(s)&&(a===null?t.removeAttribute(s):t.setAttribute(s,""+a)):h.mustUseProperty?t[h.propertyName]=a===null?h.type===3?!1:"":a:(s=h.attributeName,f=h.attributeNamespace,a===null?t.removeAttribute(s):(h=h.type,a=h===3||h===4&&a===!0?"":""+a,f?t.setAttributeNS(f,s,a):t.setAttribute(s,a))))}var P=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,L=Symbol.for("react.element"),O=Symbol.for("react.portal"),R=Symbol.for("react.fragment"),I=Symbol.for("react.strict_mode"),H=Symbol.for("react.profiler"),z=Symbol.for("react.provider"),J=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),he=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),pe=Symbol.for("react.memo"),ce=Symbol.for("react.lazy"),te=Symbol.for("react.offscreen"),U=Symbol.iterator;function Q(t){return t===null||typeof t!="object"?null:(t=U&&t[U]||t["@@iterator"],typeof t=="function"?t:null)}var T=Object.assign,M;function $(t){if(M===void 0)try{throw Error()}catch(a){var s=a.stack.trim().match(/\n( *(at )?)/);M=s&&s[1]||""}return`
`+M+t}var ve=!1;function fe(t,s){if(!t||ve)return"";ve=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(s)if(s=function(){throw Error()},Object.defineProperty(s.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(s,[])}catch(B){var f=B}Reflect.construct(t,[],s)}else{try{s.call()}catch(B){f=B}t.call(s.prototype)}else{try{throw Error()}catch(B){f=B}t()}}catch(B){if(B&&f&&typeof B.stack=="string"){for(var h=B.stack.split(`
`),g=f.stack.split(`
`),_=h.length-1,E=g.length-1;1<=_&&0<=E&&h[_]!==g[E];)E--;for(;1<=_&&0<=E;_--,E--)if(h[_]!==g[E]){if(_!==1||E!==1)do if(_--,E--,0>E||h[_]!==g[E]){var F=`
`+h[_].replace(" at new "," at ");return t.displayName&&F.includes("<anonymous>")&&(F=F.replace("<anonymous>",t.displayName)),F}while(1<=_&&0<=E);break}}}finally{ve=!1,Error.prepareStackTrace=a}return(t=t?t.displayName||t.name:"")?$(t):""}function we(t){switch(t.tag){case 5:return $(t.type);case 16:return $("Lazy");case 13:return $("Suspense");case 19:return $("SuspenseList");case 0:case 2:case 15:return t=fe(t.type,!1),t;case 11:return t=fe(t.type.render,!1),t;case 1:return t=fe(t.type,!0),t;default:return""}}function _e(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case R:return"Fragment";case O:return"Portal";case H:return"Profiler";case I:return"StrictMode";case he:return"Suspense";case se:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case J:return(t.displayName||"Context")+".Consumer";case z:return(t._context.displayName||"Context")+".Provider";case Y:var s=t.render;return t=t.displayName,t||(t=s.displayName||s.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case pe:return s=t.displayName||null,s!==null?s:_e(t.type)||"Memo";case ce:s=t._payload,t=t._init;try{return _e(t(s))}catch{}}return null}function be(t){var s=t.type;switch(t.tag){case 24:return"Cache";case 9:return(s.displayName||"Context")+".Consumer";case 10:return(s._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=s.render,t=t.displayName||t.name||"",s.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return s;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return _e(s);case 8:return s===I?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof s=="function")return s.displayName||s.name||null;if(typeof s=="string")return s}return null}function Ce(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Pe(t){var s=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(s==="checkbox"||s==="radio")}function pt(t){var s=Pe(t)?"checked":"value",a=Object.getOwnPropertyDescriptor(t.constructor.prototype,s),f=""+t[s];if(!t.hasOwnProperty(s)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var h=a.get,g=a.set;return Object.defineProperty(t,s,{configurable:!0,get:function(){return h.call(this)},set:function(_){f=""+_,g.call(this,_)}}),Object.defineProperty(t,s,{enumerable:a.enumerable}),{getValue:function(){return f},setValue:function(_){f=""+_},stopTracking:function(){t._valueTracker=null,delete t[s]}}}}function wt(t){t._valueTracker||(t._valueTracker=pt(t))}function Ot(t){if(!t)return!1;var s=t._valueTracker;if(!s)return!0;var a=s.getValue(),f="";return t&&(f=Pe(t)?t.checked?"true":"false":t.value),t=f,t!==a?(s.setValue(t),!0):!1}function Le(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function et(t,s){var a=s.checked;return T({},s,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??t._wrapperState.initialChecked})}function Gt(t,s){var a=s.defaultValue==null?"":s.defaultValue,f=s.checked!=null?s.checked:s.defaultChecked;a=Ce(s.value!=null?s.value:a),t._wrapperState={initialChecked:f,initialValue:a,controlled:s.type==="checkbox"||s.type==="radio"?s.checked!=null:s.value!=null}}function tn(t,s){s=s.checked,s!=null&&N(t,"checked",s,!1)}function W(t,s){tn(t,s);var a=Ce(s.value),f=s.type;if(a!=null)f==="number"?(a===0&&t.value===""||t.value!=a)&&(t.value=""+a):t.value!==""+a&&(t.value=""+a);else if(f==="submit"||f==="reset"){t.removeAttribute("value");return}s.hasOwnProperty("value")?Xn(t,s.type,a):s.hasOwnProperty("defaultValue")&&Xn(t,s.type,Ce(s.defaultValue)),s.checked==null&&s.defaultChecked!=null&&(t.defaultChecked=!!s.defaultChecked)}function nn(t,s,a){if(s.hasOwnProperty("value")||s.hasOwnProperty("defaultValue")){var f=s.type;if(!(f!=="submit"&&f!=="reset"||s.value!==void 0&&s.value!==null))return;s=""+t._wrapperState.initialValue,a||s===t.value||(t.value=s),t.defaultValue=s}a=t.name,a!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,a!==""&&(t.name=a)}function Xn(t,s,a){(s!=="number"||Le(t.ownerDocument)!==t)&&(a==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+a&&(t.defaultValue=""+a))}var Pn=Array.isArray;function $e(t,s,a,f){if(t=t.options,s){s={};for(var h=0;h<a.length;h++)s["$"+a[h]]=!0;for(a=0;a<t.length;a++)h=s.hasOwnProperty("$"+t[a].value),t[a].selected!==h&&(t[a].selected=h),h&&f&&(t[a].defaultSelected=!0)}else{for(a=""+Ce(a),s=null,h=0;h<t.length;h++){if(t[h].value===a){t[h].selected=!0,f&&(t[h].defaultSelected=!0);return}s!==null||t[h].disabled||(s=t[h])}s!==null&&(s.selected=!0)}}function Kn(t,s){if(s.dangerouslySetInnerHTML!=null)throw Error(n(91));return T({},s,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Ni(t,s){var a=s.value;if(a==null){if(a=s.children,s=s.defaultValue,a!=null){if(s!=null)throw Error(n(92));if(Pn(a)){if(1<a.length)throw Error(n(93));a=a[0]}s=a}s==null&&(s=""),a=s}t._wrapperState={initialValue:Ce(a)}}function Gi(t,s){var a=Ce(s.value),f=Ce(s.defaultValue);a!=null&&(a=""+a,a!==t.value&&(t.value=a),s.defaultValue==null&&t.defaultValue!==a&&(t.defaultValue=a)),f!=null&&(t.defaultValue=""+f)}function _t(t){var s=t.textContent;s===t._wrapperState.initialValue&&s!==""&&s!==null&&(t.value=s)}function Fi(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function tt(t,s){return t==null||t==="http://www.w3.org/1999/xhtml"?Fi(s):t==="http://www.w3.org/2000/svg"&&s==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var rn,pn=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(s,a,f,h){MSApp.execUnsafeLocalFunction(function(){return t(s,a,f,h)})}:t})(function(t,s){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=s;else{for(rn=rn||document.createElement("div"),rn.innerHTML="<svg>"+s.valueOf().toString()+"</svg>",s=rn.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;s.firstChild;)t.appendChild(s.firstChild)}});function mn(t,s){if(s){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=s;return}}t.textContent=s}var Mi={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},mt=["Webkit","ms","Moz","O"];Object.keys(Mi).forEach(function(t){mt.forEach(function(s){s=s+t.charAt(0).toUpperCase()+t.substring(1),Mi[s]=Mi[t]})});function ws(t,s,a){return s==null||typeof s=="boolean"||s===""?"":a||typeof s!="number"||s===0||Mi.hasOwnProperty(t)&&Mi[t]?(""+s).trim():s+"px"}function di(t,s){t=t.style;for(var a in s)if(s.hasOwnProperty(a)){var f=a.indexOf("--")===0,h=ws(a,s[a],f);a==="float"&&(a="cssFloat"),f?t.setProperty(a,h):t[a]=h}}var Dr=T({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function qi(t,s){if(s){if(Dr[t]&&(s.children!=null||s.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(s.dangerouslySetInnerHTML!=null){if(s.children!=null)throw Error(n(60));if(typeof s.dangerouslySetInnerHTML!="object"||!("__html"in s.dangerouslySetInnerHTML))throw Error(n(61))}if(s.style!=null&&typeof s.style!="object")throw Error(n(62))}}function hi(t,s){if(t.indexOf("-")===-1)return typeof s.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Di=null;function je(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ri=null,It=null,Vt=null;function jn(t){if(t=La(t)){if(typeof Ri!="function")throw Error(n(280));var s=t.stateNode;s&&(s=mu(s),Ri(t.stateNode,t.type,s))}}function Qi(t){It?Vt?Vt.push(t):Vt=[t]:It=t}function pr(){if(It){var t=It,s=Vt;if(Vt=It=null,jn(t),s)for(t=0;t<s.length;t++)jn(s[t])}}function pi(t,s){return t(s)}function Rr(){}var Te=!1;function ge(t,s,a){if(Te)return t(s,a);Te=!0;try{return pi(t,s,a)}finally{Te=!1,(It!==null||Vt!==null)&&(Rr(),pr())}}function Oe(t,s){var a=t.stateNode;if(a===null)return null;var f=mu(a);if(f===null)return null;a=f[s];e:switch(s){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(f=!f.disabled)||(t=t.type,f=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!f;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(n(231,s,typeof a));return a}var ee=!1;if(c)try{var Se={};Object.defineProperty(Se,"passive",{get:function(){ee=!0}}),window.addEventListener("test",Se,Se),window.removeEventListener("test",Se,Se)}catch{ee=!1}function me(t,s,a,f,h,g,_,E,F){var B=Array.prototype.slice.call(arguments,3);try{s.apply(a,B)}catch(K){this.onError(K)}}var ke=!1,lt=null,Fe=!1,nt=null,Bt={onError:function(t){ke=!0,lt=t}};function st(t,s,a,f,h,g,_,E,F){ke=!1,lt=null,me.apply(Bt,arguments)}function Qe(t,s,a,f,h,g,_,E,F){if(st.apply(this,arguments),ke){if(ke){var B=lt;ke=!1,lt=null}else throw Error(n(198));Fe||(Fe=!0,nt=B)}}function Ie(t){var s=t,a=t;if(t.alternate)for(;s.return;)s=s.return;else{t=s;do s=t,(s.flags&4098)!==0&&(a=s.return),t=s.return;while(t)}return s.tag===3?a:null}function Nn(t){if(t.tag===13){var s=t.memoizedState;if(s===null&&(t=t.alternate,t!==null&&(s=t.memoizedState)),s!==null)return s.dehydrated}return null}function Ze(t){if(Ie(t)!==t)throw Error(n(188))}function gn(t){var s=t.alternate;if(!s){if(s=Ie(t),s===null)throw Error(n(188));return s!==t?null:t}for(var a=t,f=s;;){var h=a.return;if(h===null)break;var g=h.alternate;if(g===null){if(f=h.return,f!==null){a=f;continue}break}if(h.child===g.child){for(g=h.child;g;){if(g===a)return Ze(h),t;if(g===f)return Ze(h),s;g=g.sibling}throw Error(n(188))}if(a.return!==f.return)a=h,f=g;else{for(var _=!1,E=h.child;E;){if(E===a){_=!0,a=h,f=g;break}if(E===f){_=!0,f=h,a=g;break}E=E.sibling}if(!_){for(E=g.child;E;){if(E===a){_=!0,a=g,f=h;break}if(E===f){_=!0,f=g,a=h;break}E=E.sibling}if(!_)throw Error(n(189))}}if(a.alternate!==f)throw Error(n(190))}if(a.tag!==3)throw Error(n(188));return a.stateNode.current===a?t:s}function Gn(t){return t=gn(t),t!==null?Tt(t):null}function Tt(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var s=Tt(t);if(s!==null)return s;t=t.sibling}return null}var Ct=e.unstable_scheduleCallback,Mt=e.unstable_cancelCallback,mr=e.unstable_shouldYield,ao=e.unstable_requestPaint,Ae=e.unstable_now,bt=e.unstable_getCurrentPriorityLevel,Fn=e.unstable_ImmediatePriority,lo=e.unstable_UserBlockingPriority,_s=e.unstable_NormalPriority,bs=e.unstable_LowPriority,qn=e.unstable_IdlePriority,Zi=null,xn=null;function Ji(t){if(xn&&typeof xn.onCommitFiberRoot=="function")try{xn.onCommitFiberRoot(Zi,t,void 0,(t.current.flags&128)===128)}catch{}}var Li=Math.clz32?Math.clz32:t2,J_=Math.log,e2=Math.LN2;function t2(t){return t>>>=0,t===0?32:31-(J_(t)/e2|0)|0}var Ql=64,Zl=4194304;function xa(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Jl(t,s){var a=t.pendingLanes;if(a===0)return 0;var f=0,h=t.suspendedLanes,g=t.pingedLanes,_=a&268435455;if(_!==0){var E=_&~h;E!==0?f=xa(E):(g&=_,g!==0&&(f=xa(g)))}else _=a&~h,_!==0?f=xa(_):g!==0&&(f=xa(g));if(f===0)return 0;if(s!==0&&s!==f&&(s&h)===0&&(h=f&-f,g=s&-s,h>=g||h===16&&(g&4194240)!==0))return s;if((f&4)!==0&&(f|=a&16),s=t.entangledLanes,s!==0)for(t=t.entanglements,s&=f;0<s;)a=31-Li(s),h=1<<a,f|=t[a],s&=~h;return f}function n2(t,s){switch(t){case 1:case 2:case 4:return s+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function i2(t,s){for(var a=t.suspendedLanes,f=t.pingedLanes,h=t.expirationTimes,g=t.pendingLanes;0<g;){var _=31-Li(g),E=1<<_,F=h[_];F===-1?((E&a)===0||(E&f)!==0)&&(h[_]=n2(E,s)):F<=s&&(t.expiredLanes|=E),g&=~E}}function _f(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Hm(){var t=Ql;return Ql<<=1,(Ql&4194240)===0&&(Ql=64),t}function bf(t){for(var s=[],a=0;31>a;a++)s.push(t);return s}function ya(t,s,a){t.pendingLanes|=s,s!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,s=31-Li(s),t[s]=a}function r2(t,s){var a=t.pendingLanes&~s;t.pendingLanes=s,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=s,t.mutableReadLanes&=s,t.entangledLanes&=s,s=t.entanglements;var f=t.eventTimes;for(t=t.expirationTimes;0<a;){var h=31-Li(a),g=1<<h;s[h]=0,f[h]=-1,t[h]=-1,a&=~g}}function Sf(t,s){var a=t.entangledLanes|=s;for(t=t.entanglements;a;){var f=31-Li(a),h=1<<f;h&s|t[f]&s&&(t[f]|=s),a&=~h}}var Ye=0;function Wm(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Um,kf,$m,Ym,Xm,Ef=!1,eu=[],Lr=null,Ar=null,zr=null,va=new Map,wa=new Map,Or=[],s2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Km(t,s){switch(t){case"focusin":case"focusout":Lr=null;break;case"dragenter":case"dragleave":Ar=null;break;case"mouseover":case"mouseout":zr=null;break;case"pointerover":case"pointerout":va.delete(s.pointerId);break;case"gotpointercapture":case"lostpointercapture":wa.delete(s.pointerId)}}function _a(t,s,a,f,h,g){return t===null||t.nativeEvent!==g?(t={blockedOn:s,domEventName:a,eventSystemFlags:f,nativeEvent:g,targetContainers:[h]},s!==null&&(s=La(s),s!==null&&kf(s)),t):(t.eventSystemFlags|=f,s=t.targetContainers,h!==null&&s.indexOf(h)===-1&&s.push(h),t)}function o2(t,s,a,f,h){switch(s){case"focusin":return Lr=_a(Lr,t,s,a,f,h),!0;case"dragenter":return Ar=_a(Ar,t,s,a,f,h),!0;case"mouseover":return zr=_a(zr,t,s,a,f,h),!0;case"pointerover":var g=h.pointerId;return va.set(g,_a(va.get(g)||null,t,s,a,f,h)),!0;case"gotpointercapture":return g=h.pointerId,wa.set(g,_a(wa.get(g)||null,t,s,a,f,h)),!0}return!1}function Gm(t){var s=Ss(t.target);if(s!==null){var a=Ie(s);if(a!==null){if(s=a.tag,s===13){if(s=Nn(a),s!==null){t.blockedOn=s,Xm(t.priority,function(){$m(a)});return}}else if(s===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function tu(t){if(t.blockedOn!==null)return!1;for(var s=t.targetContainers;0<s.length;){var a=Cf(t.domEventName,t.eventSystemFlags,s[0],t.nativeEvent);if(a===null){a=t.nativeEvent;var f=new a.constructor(a.type,a);Di=f,a.target.dispatchEvent(f),Di=null}else return s=La(a),s!==null&&kf(s),t.blockedOn=a,!1;s.shift()}return!0}function qm(t,s,a){tu(t)&&a.delete(s)}function a2(){Ef=!1,Lr!==null&&tu(Lr)&&(Lr=null),Ar!==null&&tu(Ar)&&(Ar=null),zr!==null&&tu(zr)&&(zr=null),va.forEach(qm),wa.forEach(qm)}function ba(t,s){t.blockedOn===s&&(t.blockedOn=null,Ef||(Ef=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,a2)))}function Sa(t){function s(h){return ba(h,t)}if(0<eu.length){ba(eu[0],t);for(var a=1;a<eu.length;a++){var f=eu[a];f.blockedOn===t&&(f.blockedOn=null)}}for(Lr!==null&&ba(Lr,t),Ar!==null&&ba(Ar,t),zr!==null&&ba(zr,t),va.forEach(s),wa.forEach(s),a=0;a<Or.length;a++)f=Or[a],f.blockedOn===t&&(f.blockedOn=null);for(;0<Or.length&&(a=Or[0],a.blockedOn===null);)Gm(a),a.blockedOn===null&&Or.shift()}var uo=P.ReactCurrentBatchConfig,nu=!0;function l2(t,s,a,f){var h=Ye,g=uo.transition;uo.transition=null;try{Ye=1,Tf(t,s,a,f)}finally{Ye=h,uo.transition=g}}function u2(t,s,a,f){var h=Ye,g=uo.transition;uo.transition=null;try{Ye=4,Tf(t,s,a,f)}finally{Ye=h,uo.transition=g}}function Tf(t,s,a,f){if(nu){var h=Cf(t,s,a,f);if(h===null)Uf(t,s,f,iu,a),Km(t,f);else if(o2(h,t,s,a,f))f.stopPropagation();else if(Km(t,f),s&4&&-1<s2.indexOf(t)){for(;h!==null;){var g=La(h);if(g!==null&&Um(g),g=Cf(t,s,a,f),g===null&&Uf(t,s,f,iu,a),g===h)break;h=g}h!==null&&f.stopPropagation()}else Uf(t,s,f,null,a)}}var iu=null;function Cf(t,s,a,f){if(iu=null,t=je(f),t=Ss(t),t!==null)if(s=Ie(t),s===null)t=null;else if(a=s.tag,a===13){if(t=Nn(s),t!==null)return t;t=null}else if(a===3){if(s.stateNode.current.memoizedState.isDehydrated)return s.tag===3?s.stateNode.containerInfo:null;t=null}else s!==t&&(t=null);return iu=t,null}function Qm(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(bt()){case Fn:return 1;case lo:return 4;case _s:case bs:return 16;case qn:return 536870912;default:return 16}default:return 16}}var Ir=null,Pf=null,ru=null;function Zm(){if(ru)return ru;var t,s=Pf,a=s.length,f,h="value"in Ir?Ir.value:Ir.textContent,g=h.length;for(t=0;t<a&&s[t]===h[t];t++);var _=a-t;for(f=1;f<=_&&s[a-f]===h[g-f];f++);return ru=h.slice(t,1<f?1-f:void 0)}function su(t){var s=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&s===13&&(t=13)):t=s,t===10&&(t=13),32<=t||t===13?t:0}function ou(){return!0}function Jm(){return!1}function Qn(t){function s(a,f,h,g,_){this._reactName=a,this._targetInst=h,this.type=f,this.nativeEvent=g,this.target=_,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(g):g[E]);return this.isDefaultPrevented=(g.defaultPrevented!=null?g.defaultPrevented:g.returnValue===!1)?ou:Jm,this.isPropagationStopped=Jm,this}return T(s.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=ou)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=ou)},persist:function(){},isPersistent:ou}),s}var co={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},jf=Qn(co),ka=T({},co,{view:0,detail:0}),c2=Qn(ka),Nf,Ff,Ea,au=T({},ka,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Df,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ea&&(Ea&&t.type==="mousemove"?(Nf=t.screenX-Ea.screenX,Ff=t.screenY-Ea.screenY):Ff=Nf=0,Ea=t),Nf)},movementY:function(t){return"movementY"in t?t.movementY:Ff}}),eg=Qn(au),f2=T({},au,{dataTransfer:0}),d2=Qn(f2),h2=T({},ka,{relatedTarget:0}),Mf=Qn(h2),p2=T({},co,{animationName:0,elapsedTime:0,pseudoElement:0}),m2=Qn(p2),g2=T({},co,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),x2=Qn(g2),y2=T({},co,{data:0}),tg=Qn(y2),v2={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},w2={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_2={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function b2(t){var s=this.nativeEvent;return s.getModifierState?s.getModifierState(t):(t=_2[t])?!!s[t]:!1}function Df(){return b2}var S2=T({},ka,{key:function(t){if(t.key){var s=v2[t.key]||t.key;if(s!=="Unidentified")return s}return t.type==="keypress"?(t=su(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?w2[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Df,charCode:function(t){return t.type==="keypress"?su(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?su(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),k2=Qn(S2),E2=T({},au,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ng=Qn(E2),T2=T({},ka,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Df}),C2=Qn(T2),P2=T({},co,{propertyName:0,elapsedTime:0,pseudoElement:0}),j2=Qn(P2),N2=T({},au,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),F2=Qn(N2),M2=[9,13,27,32],Rf=c&&"CompositionEvent"in window,Ta=null;c&&"documentMode"in document&&(Ta=document.documentMode);var D2=c&&"TextEvent"in window&&!Ta,ig=c&&(!Rf||Ta&&8<Ta&&11>=Ta),rg=" ",sg=!1;function og(t,s){switch(t){case"keyup":return M2.indexOf(s.keyCode)!==-1;case"keydown":return s.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ag(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var fo=!1;function R2(t,s){switch(t){case"compositionend":return ag(s);case"keypress":return s.which!==32?null:(sg=!0,rg);case"textInput":return t=s.data,t===rg&&sg?null:t;default:return null}}function L2(t,s){if(fo)return t==="compositionend"||!Rf&&og(t,s)?(t=Zm(),ru=Pf=Ir=null,fo=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(s.ctrlKey||s.altKey||s.metaKey)||s.ctrlKey&&s.altKey){if(s.char&&1<s.char.length)return s.char;if(s.which)return String.fromCharCode(s.which)}return null;case"compositionend":return ig&&s.locale!=="ko"?null:s.data;default:return null}}var A2={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function lg(t){var s=t&&t.nodeName&&t.nodeName.toLowerCase();return s==="input"?!!A2[t.type]:s==="textarea"}function ug(t,s,a,f){Qi(f),s=du(s,"onChange"),0<s.length&&(a=new jf("onChange","change",null,a,f),t.push({event:a,listeners:s}))}var Ca=null,Pa=null;function z2(t){Cg(t,0)}function lu(t){var s=xo(t);if(Ot(s))return t}function O2(t,s){if(t==="change")return s}var cg=!1;if(c){var Lf;if(c){var Af="oninput"in document;if(!Af){var fg=document.createElement("div");fg.setAttribute("oninput","return;"),Af=typeof fg.oninput=="function"}Lf=Af}else Lf=!1;cg=Lf&&(!document.documentMode||9<document.documentMode)}function dg(){Ca&&(Ca.detachEvent("onpropertychange",hg),Pa=Ca=null)}function hg(t){if(t.propertyName==="value"&&lu(Pa)){var s=[];ug(s,Pa,t,je(t)),ge(z2,s)}}function I2(t,s,a){t==="focusin"?(dg(),Ca=s,Pa=a,Ca.attachEvent("onpropertychange",hg)):t==="focusout"&&dg()}function V2(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return lu(Pa)}function B2(t,s){if(t==="click")return lu(s)}function H2(t,s){if(t==="input"||t==="change")return lu(s)}function W2(t,s){return t===s&&(t!==0||1/t===1/s)||t!==t&&s!==s}var Ai=typeof Object.is=="function"?Object.is:W2;function ja(t,s){if(Ai(t,s))return!0;if(typeof t!="object"||t===null||typeof s!="object"||s===null)return!1;var a=Object.keys(t),f=Object.keys(s);if(a.length!==f.length)return!1;for(f=0;f<a.length;f++){var h=a[f];if(!d.call(s,h)||!Ai(t[h],s[h]))return!1}return!0}function pg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function mg(t,s){var a=pg(t);t=0;for(var f;a;){if(a.nodeType===3){if(f=t+a.textContent.length,t<=s&&f>=s)return{node:a,offset:s-t};t=f}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=pg(a)}}function gg(t,s){return t&&s?t===s?!0:t&&t.nodeType===3?!1:s&&s.nodeType===3?gg(t,s.parentNode):"contains"in t?t.contains(s):t.compareDocumentPosition?!!(t.compareDocumentPosition(s)&16):!1:!1}function xg(){for(var t=window,s=Le();s instanceof t.HTMLIFrameElement;){try{var a=typeof s.contentWindow.location.href=="string"}catch{a=!1}if(a)t=s.contentWindow;else break;s=Le(t.document)}return s}function zf(t){var s=t&&t.nodeName&&t.nodeName.toLowerCase();return s&&(s==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||s==="textarea"||t.contentEditable==="true")}function U2(t){var s=xg(),a=t.focusedElem,f=t.selectionRange;if(s!==a&&a&&a.ownerDocument&&gg(a.ownerDocument.documentElement,a)){if(f!==null&&zf(a)){if(s=f.start,t=f.end,t===void 0&&(t=s),"selectionStart"in a)a.selectionStart=s,a.selectionEnd=Math.min(t,a.value.length);else if(t=(s=a.ownerDocument||document)&&s.defaultView||window,t.getSelection){t=t.getSelection();var h=a.textContent.length,g=Math.min(f.start,h);f=f.end===void 0?g:Math.min(f.end,h),!t.extend&&g>f&&(h=f,f=g,g=h),h=mg(a,g);var _=mg(a,f);h&&_&&(t.rangeCount!==1||t.anchorNode!==h.node||t.anchorOffset!==h.offset||t.focusNode!==_.node||t.focusOffset!==_.offset)&&(s=s.createRange(),s.setStart(h.node,h.offset),t.removeAllRanges(),g>f?(t.addRange(s),t.extend(_.node,_.offset)):(s.setEnd(_.node,_.offset),t.addRange(s)))}}for(s=[],t=a;t=t.parentNode;)t.nodeType===1&&s.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<s.length;a++)t=s[a],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var $2=c&&"documentMode"in document&&11>=document.documentMode,ho=null,Of=null,Na=null,If=!1;function yg(t,s,a){var f=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;If||ho==null||ho!==Le(f)||(f=ho,"selectionStart"in f&&zf(f)?f={start:f.selectionStart,end:f.selectionEnd}:(f=(f.ownerDocument&&f.ownerDocument.defaultView||window).getSelection(),f={anchorNode:f.anchorNode,anchorOffset:f.anchorOffset,focusNode:f.focusNode,focusOffset:f.focusOffset}),Na&&ja(Na,f)||(Na=f,f=du(Of,"onSelect"),0<f.length&&(s=new jf("onSelect","select",null,s,a),t.push({event:s,listeners:f}),s.target=ho)))}function uu(t,s){var a={};return a[t.toLowerCase()]=s.toLowerCase(),a["Webkit"+t]="webkit"+s,a["Moz"+t]="moz"+s,a}var po={animationend:uu("Animation","AnimationEnd"),animationiteration:uu("Animation","AnimationIteration"),animationstart:uu("Animation","AnimationStart"),transitionend:uu("Transition","TransitionEnd")},Vf={},vg={};c&&(vg=document.createElement("div").style,"AnimationEvent"in window||(delete po.animationend.animation,delete po.animationiteration.animation,delete po.animationstart.animation),"TransitionEvent"in window||delete po.transitionend.transition);function cu(t){if(Vf[t])return Vf[t];if(!po[t])return t;var s=po[t],a;for(a in s)if(s.hasOwnProperty(a)&&a in vg)return Vf[t]=s[a];return t}var wg=cu("animationend"),_g=cu("animationiteration"),bg=cu("animationstart"),Sg=cu("transitionend"),kg=new Map,Eg="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Vr(t,s){kg.set(t,s),l(s,[t])}for(var Bf=0;Bf<Eg.length;Bf++){var Hf=Eg[Bf],Y2=Hf.toLowerCase(),X2=Hf[0].toUpperCase()+Hf.slice(1);Vr(Y2,"on"+X2)}Vr(wg,"onAnimationEnd"),Vr(_g,"onAnimationIteration"),Vr(bg,"onAnimationStart"),Vr("dblclick","onDoubleClick"),Vr("focusin","onFocus"),Vr("focusout","onBlur"),Vr(Sg,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Fa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),K2=new Set("cancel close invalid load scroll toggle".split(" ").concat(Fa));function Tg(t,s,a){var f=t.type||"unknown-event";t.currentTarget=a,Qe(f,s,void 0,t),t.currentTarget=null}function Cg(t,s){s=(s&4)!==0;for(var a=0;a<t.length;a++){var f=t[a],h=f.event;f=f.listeners;e:{var g=void 0;if(s)for(var _=f.length-1;0<=_;_--){var E=f[_],F=E.instance,B=E.currentTarget;if(E=E.listener,F!==g&&h.isPropagationStopped())break e;Tg(h,E,B),g=F}else for(_=0;_<f.length;_++){if(E=f[_],F=E.instance,B=E.currentTarget,E=E.listener,F!==g&&h.isPropagationStopped())break e;Tg(h,E,B),g=F}}}if(Fe)throw t=nt,Fe=!1,nt=null,t}function it(t,s){var a=s[qf];a===void 0&&(a=s[qf]=new Set);var f=t+"__bubble";a.has(f)||(Pg(s,t,2,!1),a.add(f))}function Wf(t,s,a){var f=0;s&&(f|=4),Pg(a,t,f,s)}var fu="_reactListening"+Math.random().toString(36).slice(2);function Ma(t){if(!t[fu]){t[fu]=!0,r.forEach(function(a){a!=="selectionchange"&&(K2.has(a)||Wf(a,!1,t),Wf(a,!0,t))});var s=t.nodeType===9?t:t.ownerDocument;s===null||s[fu]||(s[fu]=!0,Wf("selectionchange",!1,s))}}function Pg(t,s,a,f){switch(Qm(s)){case 1:var h=l2;break;case 4:h=u2;break;default:h=Tf}a=h.bind(null,s,a,t),h=void 0,!ee||s!=="touchstart"&&s!=="touchmove"&&s!=="wheel"||(h=!0),f?h!==void 0?t.addEventListener(s,a,{capture:!0,passive:h}):t.addEventListener(s,a,!0):h!==void 0?t.addEventListener(s,a,{passive:h}):t.addEventListener(s,a,!1)}function Uf(t,s,a,f,h){var g=f;if((s&1)===0&&(s&2)===0&&f!==null)e:for(;;){if(f===null)return;var _=f.tag;if(_===3||_===4){var E=f.stateNode.containerInfo;if(E===h||E.nodeType===8&&E.parentNode===h)break;if(_===4)for(_=f.return;_!==null;){var F=_.tag;if((F===3||F===4)&&(F=_.stateNode.containerInfo,F===h||F.nodeType===8&&F.parentNode===h))return;_=_.return}for(;E!==null;){if(_=Ss(E),_===null)return;if(F=_.tag,F===5||F===6){f=g=_;continue e}E=E.parentNode}}f=f.return}ge(function(){var B=g,K=je(a),q=[];e:{var X=kg.get(t);if(X!==void 0){var ie=jf,ae=t;switch(t){case"keypress":if(su(a)===0)break e;case"keydown":case"keyup":ie=k2;break;case"focusin":ae="focus",ie=Mf;break;case"focusout":ae="blur",ie=Mf;break;case"beforeblur":case"afterblur":ie=Mf;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ie=eg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ie=d2;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ie=C2;break;case wg:case _g:case bg:ie=m2;break;case Sg:ie=j2;break;case"scroll":ie=c2;break;case"wheel":ie=F2;break;case"copy":case"cut":case"paste":ie=x2;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ie=ng}var ue=(s&4)!==0,St=!ue&&t==="scroll",A=ue?X!==null?X+"Capture":null:X;ue=[];for(var D=B,V;D!==null;){V=D;var Z=V.stateNode;if(V.tag===5&&Z!==null&&(V=Z,A!==null&&(Z=Oe(D,A),Z!=null&&ue.push(Da(D,Z,V)))),St)break;D=D.return}0<ue.length&&(X=new ie(X,ae,null,a,K),q.push({event:X,listeners:ue}))}}if((s&7)===0){e:{if(X=t==="mouseover"||t==="pointerover",ie=t==="mouseout"||t==="pointerout",X&&a!==Di&&(ae=a.relatedTarget||a.fromElement)&&(Ss(ae)||ae[gr]))break e;if((ie||X)&&(X=K.window===K?K:(X=K.ownerDocument)?X.defaultView||X.parentWindow:window,ie?(ae=a.relatedTarget||a.toElement,ie=B,ae=ae?Ss(ae):null,ae!==null&&(St=Ie(ae),ae!==St||ae.tag!==5&&ae.tag!==6)&&(ae=null)):(ie=null,ae=B),ie!==ae)){if(ue=eg,Z="onMouseLeave",A="onMouseEnter",D="mouse",(t==="pointerout"||t==="pointerover")&&(ue=ng,Z="onPointerLeave",A="onPointerEnter",D="pointer"),St=ie==null?X:xo(ie),V=ae==null?X:xo(ae),X=new ue(Z,D+"leave",ie,a,K),X.target=St,X.relatedTarget=V,Z=null,Ss(K)===B&&(ue=new ue(A,D+"enter",ae,a,K),ue.target=V,ue.relatedTarget=St,Z=ue),St=Z,ie&&ae)t:{for(ue=ie,A=ae,D=0,V=ue;V;V=mo(V))D++;for(V=0,Z=A;Z;Z=mo(Z))V++;for(;0<D-V;)ue=mo(ue),D--;for(;0<V-D;)A=mo(A),V--;for(;D--;){if(ue===A||A!==null&&ue===A.alternate)break t;ue=mo(ue),A=mo(A)}ue=null}else ue=null;ie!==null&&jg(q,X,ie,ue,!1),ae!==null&&St!==null&&jg(q,St,ae,ue,!0)}}e:{if(X=B?xo(B):window,ie=X.nodeName&&X.nodeName.toLowerCase(),ie==="select"||ie==="input"&&X.type==="file")var de=O2;else if(lg(X))if(cg)de=H2;else{de=V2;var xe=I2}else(ie=X.nodeName)&&ie.toLowerCase()==="input"&&(X.type==="checkbox"||X.type==="radio")&&(de=B2);if(de&&(de=de(t,B))){ug(q,de,a,K);break e}xe&&xe(t,X,B),t==="focusout"&&(xe=X._wrapperState)&&xe.controlled&&X.type==="number"&&Xn(X,"number",X.value)}switch(xe=B?xo(B):window,t){case"focusin":(lg(xe)||xe.contentEditable==="true")&&(ho=xe,Of=B,Na=null);break;case"focusout":Na=Of=ho=null;break;case"mousedown":If=!0;break;case"contextmenu":case"mouseup":case"dragend":If=!1,yg(q,a,K);break;case"selectionchange":if($2)break;case"keydown":case"keyup":yg(q,a,K)}var ye;if(Rf)e:{switch(t){case"compositionstart":var Ee="onCompositionStart";break e;case"compositionend":Ee="onCompositionEnd";break e;case"compositionupdate":Ee="onCompositionUpdate";break e}Ee=void 0}else fo?og(t,a)&&(Ee="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(Ee="onCompositionStart");Ee&&(ig&&a.locale!=="ko"&&(fo||Ee!=="onCompositionStart"?Ee==="onCompositionEnd"&&fo&&(ye=Zm()):(Ir=K,Pf="value"in Ir?Ir.value:Ir.textContent,fo=!0)),xe=du(B,Ee),0<xe.length&&(Ee=new tg(Ee,t,null,a,K),q.push({event:Ee,listeners:xe}),ye?Ee.data=ye:(ye=ag(a),ye!==null&&(Ee.data=ye)))),(ye=D2?R2(t,a):L2(t,a))&&(B=du(B,"onBeforeInput"),0<B.length&&(K=new tg("onBeforeInput","beforeinput",null,a,K),q.push({event:K,listeners:B}),K.data=ye))}Cg(q,s)})}function Da(t,s,a){return{instance:t,listener:s,currentTarget:a}}function du(t,s){for(var a=s+"Capture",f=[];t!==null;){var h=t,g=h.stateNode;h.tag===5&&g!==null&&(h=g,g=Oe(t,a),g!=null&&f.unshift(Da(t,g,h)),g=Oe(t,s),g!=null&&f.push(Da(t,g,h))),t=t.return}return f}function mo(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function jg(t,s,a,f,h){for(var g=s._reactName,_=[];a!==null&&a!==f;){var E=a,F=E.alternate,B=E.stateNode;if(F!==null&&F===f)break;E.tag===5&&B!==null&&(E=B,h?(F=Oe(a,g),F!=null&&_.unshift(Da(a,F,E))):h||(F=Oe(a,g),F!=null&&_.push(Da(a,F,E)))),a=a.return}_.length!==0&&t.push({event:s,listeners:_})}var G2=/\r\n?/g,q2=/\u0000|\uFFFD/g;function Ng(t){return(typeof t=="string"?t:""+t).replace(G2,`
`).replace(q2,"")}function hu(t,s,a){if(s=Ng(s),Ng(t)!==s&&a)throw Error(n(425))}function pu(){}var $f=null,Yf=null;function Xf(t,s){return t==="textarea"||t==="noscript"||typeof s.children=="string"||typeof s.children=="number"||typeof s.dangerouslySetInnerHTML=="object"&&s.dangerouslySetInnerHTML!==null&&s.dangerouslySetInnerHTML.__html!=null}var Kf=typeof setTimeout=="function"?setTimeout:void 0,Q2=typeof clearTimeout=="function"?clearTimeout:void 0,Fg=typeof Promise=="function"?Promise:void 0,Z2=typeof queueMicrotask=="function"?queueMicrotask:typeof Fg<"u"?function(t){return Fg.resolve(null).then(t).catch(J2)}:Kf;function J2(t){setTimeout(function(){throw t})}function Gf(t,s){var a=s,f=0;do{var h=a.nextSibling;if(t.removeChild(a),h&&h.nodeType===8)if(a=h.data,a==="/$"){if(f===0){t.removeChild(h),Sa(s);return}f--}else a!=="$"&&a!=="$?"&&a!=="$!"||f++;a=h}while(a);Sa(s)}function Br(t){for(;t!=null;t=t.nextSibling){var s=t.nodeType;if(s===1||s===3)break;if(s===8){if(s=t.data,s==="$"||s==="$!"||s==="$?")break;if(s==="/$")return null}}return t}function Mg(t){t=t.previousSibling;for(var s=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"){if(s===0)return t;s--}else a==="/$"&&s++}t=t.previousSibling}return null}var go=Math.random().toString(36).slice(2),er="__reactFiber$"+go,Ra="__reactProps$"+go,gr="__reactContainer$"+go,qf="__reactEvents$"+go,eb="__reactListeners$"+go,tb="__reactHandles$"+go;function Ss(t){var s=t[er];if(s)return s;for(var a=t.parentNode;a;){if(s=a[gr]||a[er]){if(a=s.alternate,s.child!==null||a!==null&&a.child!==null)for(t=Mg(t);t!==null;){if(a=t[er])return a;t=Mg(t)}return s}t=a,a=t.parentNode}return null}function La(t){return t=t[er]||t[gr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function xo(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function mu(t){return t[Ra]||null}var Qf=[],yo=-1;function Hr(t){return{current:t}}function rt(t){0>yo||(t.current=Qf[yo],Qf[yo]=null,yo--)}function Je(t,s){yo++,Qf[yo]=t.current,t.current=s}var Wr={},sn=Hr(Wr),Mn=Hr(!1),ks=Wr;function vo(t,s){var a=t.type.contextTypes;if(!a)return Wr;var f=t.stateNode;if(f&&f.__reactInternalMemoizedUnmaskedChildContext===s)return f.__reactInternalMemoizedMaskedChildContext;var h={},g;for(g in a)h[g]=s[g];return f&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=s,t.__reactInternalMemoizedMaskedChildContext=h),h}function Dn(t){return t=t.childContextTypes,t!=null}function gu(){rt(Mn),rt(sn)}function Dg(t,s,a){if(sn.current!==Wr)throw Error(n(168));Je(sn,s),Je(Mn,a)}function Rg(t,s,a){var f=t.stateNode;if(s=s.childContextTypes,typeof f.getChildContext!="function")return a;f=f.getChildContext();for(var h in f)if(!(h in s))throw Error(n(108,be(t)||"Unknown",h));return T({},a,f)}function xu(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Wr,ks=sn.current,Je(sn,t),Je(Mn,Mn.current),!0}function Lg(t,s,a){var f=t.stateNode;if(!f)throw Error(n(169));a?(t=Rg(t,s,ks),f.__reactInternalMemoizedMergedChildContext=t,rt(Mn),rt(sn),Je(sn,t)):rt(Mn),Je(Mn,a)}var xr=null,yu=!1,Zf=!1;function Ag(t){xr===null?xr=[t]:xr.push(t)}function nb(t){yu=!0,Ag(t)}function Ur(){if(!Zf&&xr!==null){Zf=!0;var t=0,s=Ye;try{var a=xr;for(Ye=1;t<a.length;t++){var f=a[t];do f=f(!0);while(f!==null)}xr=null,yu=!1}catch(h){throw xr!==null&&(xr=xr.slice(t+1)),Ct(Fn,Ur),h}finally{Ye=s,Zf=!1}}return null}var wo=[],_o=0,vu=null,wu=0,mi=[],gi=0,Es=null,yr=1,vr="";function Ts(t,s){wo[_o++]=wu,wo[_o++]=vu,vu=t,wu=s}function zg(t,s,a){mi[gi++]=yr,mi[gi++]=vr,mi[gi++]=Es,Es=t;var f=yr;t=vr;var h=32-Li(f)-1;f&=~(1<<h),a+=1;var g=32-Li(s)+h;if(30<g){var _=h-h%5;g=(f&(1<<_)-1).toString(32),f>>=_,h-=_,yr=1<<32-Li(s)+h|a<<h|f,vr=g+t}else yr=1<<g|a<<h|f,vr=t}function Jf(t){t.return!==null&&(Ts(t,1),zg(t,1,0))}function ed(t){for(;t===vu;)vu=wo[--_o],wo[_o]=null,wu=wo[--_o],wo[_o]=null;for(;t===Es;)Es=mi[--gi],mi[gi]=null,vr=mi[--gi],mi[gi]=null,yr=mi[--gi],mi[gi]=null}var Zn=null,Jn=null,ot=!1,zi=null;function Og(t,s){var a=wi(5,null,null,0);a.elementType="DELETED",a.stateNode=s,a.return=t,s=t.deletions,s===null?(t.deletions=[a],t.flags|=16):s.push(a)}function Ig(t,s){switch(t.tag){case 5:var a=t.type;return s=s.nodeType!==1||a.toLowerCase()!==s.nodeName.toLowerCase()?null:s,s!==null?(t.stateNode=s,Zn=t,Jn=Br(s.firstChild),!0):!1;case 6:return s=t.pendingProps===""||s.nodeType!==3?null:s,s!==null?(t.stateNode=s,Zn=t,Jn=null,!0):!1;case 13:return s=s.nodeType!==8?null:s,s!==null?(a=Es!==null?{id:yr,overflow:vr}:null,t.memoizedState={dehydrated:s,treeContext:a,retryLane:1073741824},a=wi(18,null,null,0),a.stateNode=s,a.return=t,t.child=a,Zn=t,Jn=null,!0):!1;default:return!1}}function td(t){return(t.mode&1)!==0&&(t.flags&128)===0}function nd(t){if(ot){var s=Jn;if(s){var a=s;if(!Ig(t,s)){if(td(t))throw Error(n(418));s=Br(a.nextSibling);var f=Zn;s&&Ig(t,s)?Og(f,a):(t.flags=t.flags&-4097|2,ot=!1,Zn=t)}}else{if(td(t))throw Error(n(418));t.flags=t.flags&-4097|2,ot=!1,Zn=t}}}function Vg(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Zn=t}function _u(t){if(t!==Zn)return!1;if(!ot)return Vg(t),ot=!0,!1;var s;if((s=t.tag!==3)&&!(s=t.tag!==5)&&(s=t.type,s=s!=="head"&&s!=="body"&&!Xf(t.type,t.memoizedProps)),s&&(s=Jn)){if(td(t))throw Bg(),Error(n(418));for(;s;)Og(t,s),s=Br(s.nextSibling)}if(Vg(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,s=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"){if(s===0){Jn=Br(t.nextSibling);break e}s--}else a!=="$"&&a!=="$!"&&a!=="$?"||s++}t=t.nextSibling}Jn=null}}else Jn=Zn?Br(t.stateNode.nextSibling):null;return!0}function Bg(){for(var t=Jn;t;)t=Br(t.nextSibling)}function bo(){Jn=Zn=null,ot=!1}function id(t){zi===null?zi=[t]:zi.push(t)}var ib=P.ReactCurrentBatchConfig;function Aa(t,s,a){if(t=a.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(n(309));var f=a.stateNode}if(!f)throw Error(n(147,t));var h=f,g=""+t;return s!==null&&s.ref!==null&&typeof s.ref=="function"&&s.ref._stringRef===g?s.ref:(s=function(_){var E=h.refs;_===null?delete E[g]:E[g]=_},s._stringRef=g,s)}if(typeof t!="string")throw Error(n(284));if(!a._owner)throw Error(n(290,t))}return t}function bu(t,s){throw t=Object.prototype.toString.call(s),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":t))}function Hg(t){var s=t._init;return s(t._payload)}function Wg(t){function s(A,D){if(t){var V=A.deletions;V===null?(A.deletions=[D],A.flags|=16):V.push(D)}}function a(A,D){if(!t)return null;for(;D!==null;)s(A,D),D=D.sibling;return null}function f(A,D){for(A=new Map;D!==null;)D.key!==null?A.set(D.key,D):A.set(D.index,D),D=D.sibling;return A}function h(A,D){return A=Zr(A,D),A.index=0,A.sibling=null,A}function g(A,D,V){return A.index=V,t?(V=A.alternate,V!==null?(V=V.index,V<D?(A.flags|=2,D):V):(A.flags|=2,D)):(A.flags|=1048576,D)}function _(A){return t&&A.alternate===null&&(A.flags|=2),A}function E(A,D,V,Z){return D===null||D.tag!==6?(D=Kd(V,A.mode,Z),D.return=A,D):(D=h(D,V),D.return=A,D)}function F(A,D,V,Z){var de=V.type;return de===R?K(A,D,V.props.children,Z,V.key):D!==null&&(D.elementType===de||typeof de=="object"&&de!==null&&de.$$typeof===ce&&Hg(de)===D.type)?(Z=h(D,V.props),Z.ref=Aa(A,D,V),Z.return=A,Z):(Z=Yu(V.type,V.key,V.props,null,A.mode,Z),Z.ref=Aa(A,D,V),Z.return=A,Z)}function B(A,D,V,Z){return D===null||D.tag!==4||D.stateNode.containerInfo!==V.containerInfo||D.stateNode.implementation!==V.implementation?(D=Gd(V,A.mode,Z),D.return=A,D):(D=h(D,V.children||[]),D.return=A,D)}function K(A,D,V,Z,de){return D===null||D.tag!==7?(D=Rs(V,A.mode,Z,de),D.return=A,D):(D=h(D,V),D.return=A,D)}function q(A,D,V){if(typeof D=="string"&&D!==""||typeof D=="number")return D=Kd(""+D,A.mode,V),D.return=A,D;if(typeof D=="object"&&D!==null){switch(D.$$typeof){case L:return V=Yu(D.type,D.key,D.props,null,A.mode,V),V.ref=Aa(A,null,D),V.return=A,V;case O:return D=Gd(D,A.mode,V),D.return=A,D;case ce:var Z=D._init;return q(A,Z(D._payload),V)}if(Pn(D)||Q(D))return D=Rs(D,A.mode,V,null),D.return=A,D;bu(A,D)}return null}function X(A,D,V,Z){var de=D!==null?D.key:null;if(typeof V=="string"&&V!==""||typeof V=="number")return de!==null?null:E(A,D,""+V,Z);if(typeof V=="object"&&V!==null){switch(V.$$typeof){case L:return V.key===de?F(A,D,V,Z):null;case O:return V.key===de?B(A,D,V,Z):null;case ce:return de=V._init,X(A,D,de(V._payload),Z)}if(Pn(V)||Q(V))return de!==null?null:K(A,D,V,Z,null);bu(A,V)}return null}function ie(A,D,V,Z,de){if(typeof Z=="string"&&Z!==""||typeof Z=="number")return A=A.get(V)||null,E(D,A,""+Z,de);if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case L:return A=A.get(Z.key===null?V:Z.key)||null,F(D,A,Z,de);case O:return A=A.get(Z.key===null?V:Z.key)||null,B(D,A,Z,de);case ce:var xe=Z._init;return ie(A,D,V,xe(Z._payload),de)}if(Pn(Z)||Q(Z))return A=A.get(V)||null,K(D,A,Z,de,null);bu(D,Z)}return null}function ae(A,D,V,Z){for(var de=null,xe=null,ye=D,Ee=D=0,Ut=null;ye!==null&&Ee<V.length;Ee++){ye.index>Ee?(Ut=ye,ye=null):Ut=ye.sibling;var We=X(A,ye,V[Ee],Z);if(We===null){ye===null&&(ye=Ut);break}t&&ye&&We.alternate===null&&s(A,ye),D=g(We,D,Ee),xe===null?de=We:xe.sibling=We,xe=We,ye=Ut}if(Ee===V.length)return a(A,ye),ot&&Ts(A,Ee),de;if(ye===null){for(;Ee<V.length;Ee++)ye=q(A,V[Ee],Z),ye!==null&&(D=g(ye,D,Ee),xe===null?de=ye:xe.sibling=ye,xe=ye);return ot&&Ts(A,Ee),de}for(ye=f(A,ye);Ee<V.length;Ee++)Ut=ie(ye,A,Ee,V[Ee],Z),Ut!==null&&(t&&Ut.alternate!==null&&ye.delete(Ut.key===null?Ee:Ut.key),D=g(Ut,D,Ee),xe===null?de=Ut:xe.sibling=Ut,xe=Ut);return t&&ye.forEach(function(Jr){return s(A,Jr)}),ot&&Ts(A,Ee),de}function ue(A,D,V,Z){var de=Q(V);if(typeof de!="function")throw Error(n(150));if(V=de.call(V),V==null)throw Error(n(151));for(var xe=de=null,ye=D,Ee=D=0,Ut=null,We=V.next();ye!==null&&!We.done;Ee++,We=V.next()){ye.index>Ee?(Ut=ye,ye=null):Ut=ye.sibling;var Jr=X(A,ye,We.value,Z);if(Jr===null){ye===null&&(ye=Ut);break}t&&ye&&Jr.alternate===null&&s(A,ye),D=g(Jr,D,Ee),xe===null?de=Jr:xe.sibling=Jr,xe=Jr,ye=Ut}if(We.done)return a(A,ye),ot&&Ts(A,Ee),de;if(ye===null){for(;!We.done;Ee++,We=V.next())We=q(A,We.value,Z),We!==null&&(D=g(We,D,Ee),xe===null?de=We:xe.sibling=We,xe=We);return ot&&Ts(A,Ee),de}for(ye=f(A,ye);!We.done;Ee++,We=V.next())We=ie(ye,A,Ee,We.value,Z),We!==null&&(t&&We.alternate!==null&&ye.delete(We.key===null?Ee:We.key),D=g(We,D,Ee),xe===null?de=We:xe.sibling=We,xe=We);return t&&ye.forEach(function(Ab){return s(A,Ab)}),ot&&Ts(A,Ee),de}function St(A,D,V,Z){if(typeof V=="object"&&V!==null&&V.type===R&&V.key===null&&(V=V.props.children),typeof V=="object"&&V!==null){switch(V.$$typeof){case L:e:{for(var de=V.key,xe=D;xe!==null;){if(xe.key===de){if(de=V.type,de===R){if(xe.tag===7){a(A,xe.sibling),D=h(xe,V.props.children),D.return=A,A=D;break e}}else if(xe.elementType===de||typeof de=="object"&&de!==null&&de.$$typeof===ce&&Hg(de)===xe.type){a(A,xe.sibling),D=h(xe,V.props),D.ref=Aa(A,xe,V),D.return=A,A=D;break e}a(A,xe);break}else s(A,xe);xe=xe.sibling}V.type===R?(D=Rs(V.props.children,A.mode,Z,V.key),D.return=A,A=D):(Z=Yu(V.type,V.key,V.props,null,A.mode,Z),Z.ref=Aa(A,D,V),Z.return=A,A=Z)}return _(A);case O:e:{for(xe=V.key;D!==null;){if(D.key===xe)if(D.tag===4&&D.stateNode.containerInfo===V.containerInfo&&D.stateNode.implementation===V.implementation){a(A,D.sibling),D=h(D,V.children||[]),D.return=A,A=D;break e}else{a(A,D);break}else s(A,D);D=D.sibling}D=Gd(V,A.mode,Z),D.return=A,A=D}return _(A);case ce:return xe=V._init,St(A,D,xe(V._payload),Z)}if(Pn(V))return ae(A,D,V,Z);if(Q(V))return ue(A,D,V,Z);bu(A,V)}return typeof V=="string"&&V!==""||typeof V=="number"?(V=""+V,D!==null&&D.tag===6?(a(A,D.sibling),D=h(D,V),D.return=A,A=D):(a(A,D),D=Kd(V,A.mode,Z),D.return=A,A=D),_(A)):a(A,D)}return St}var So=Wg(!0),Ug=Wg(!1),Su=Hr(null),ku=null,ko=null,rd=null;function sd(){rd=ko=ku=null}function od(t){var s=Su.current;rt(Su),t._currentValue=s}function ad(t,s,a){for(;t!==null;){var f=t.alternate;if((t.childLanes&s)!==s?(t.childLanes|=s,f!==null&&(f.childLanes|=s)):f!==null&&(f.childLanes&s)!==s&&(f.childLanes|=s),t===a)break;t=t.return}}function Eo(t,s){ku=t,rd=ko=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&s)!==0&&(Rn=!0),t.firstContext=null)}function xi(t){var s=t._currentValue;if(rd!==t)if(t={context:t,memoizedValue:s,next:null},ko===null){if(ku===null)throw Error(n(308));ko=t,ku.dependencies={lanes:0,firstContext:t}}else ko=ko.next=t;return s}var Cs=null;function ld(t){Cs===null?Cs=[t]:Cs.push(t)}function $g(t,s,a,f){var h=s.interleaved;return h===null?(a.next=a,ld(s)):(a.next=h.next,h.next=a),s.interleaved=a,wr(t,f)}function wr(t,s){t.lanes|=s;var a=t.alternate;for(a!==null&&(a.lanes|=s),a=t,t=t.return;t!==null;)t.childLanes|=s,a=t.alternate,a!==null&&(a.childLanes|=s),a=t,t=t.return;return a.tag===3?a.stateNode:null}var $r=!1;function ud(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Yg(t,s){t=t.updateQueue,s.updateQueue===t&&(s.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function _r(t,s){return{eventTime:t,lane:s,tag:0,payload:null,callback:null,next:null}}function Yr(t,s,a){var f=t.updateQueue;if(f===null)return null;if(f=f.shared,(Be&2)!==0){var h=f.pending;return h===null?s.next=s:(s.next=h.next,h.next=s),f.pending=s,wr(t,a)}return h=f.interleaved,h===null?(s.next=s,ld(f)):(s.next=h.next,h.next=s),f.interleaved=s,wr(t,a)}function Eu(t,s,a){if(s=s.updateQueue,s!==null&&(s=s.shared,(a&4194240)!==0)){var f=s.lanes;f&=t.pendingLanes,a|=f,s.lanes=a,Sf(t,a)}}function Xg(t,s){var a=t.updateQueue,f=t.alternate;if(f!==null&&(f=f.updateQueue,a===f)){var h=null,g=null;if(a=a.firstBaseUpdate,a!==null){do{var _={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};g===null?h=g=_:g=g.next=_,a=a.next}while(a!==null);g===null?h=g=s:g=g.next=s}else h=g=s;a={baseState:f.baseState,firstBaseUpdate:h,lastBaseUpdate:g,shared:f.shared,effects:f.effects},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=s:t.next=s,a.lastBaseUpdate=s}function Tu(t,s,a,f){var h=t.updateQueue;$r=!1;var g=h.firstBaseUpdate,_=h.lastBaseUpdate,E=h.shared.pending;if(E!==null){h.shared.pending=null;var F=E,B=F.next;F.next=null,_===null?g=B:_.next=B,_=F;var K=t.alternate;K!==null&&(K=K.updateQueue,E=K.lastBaseUpdate,E!==_&&(E===null?K.firstBaseUpdate=B:E.next=B,K.lastBaseUpdate=F))}if(g!==null){var q=h.baseState;_=0,K=B=F=null,E=g;do{var X=E.lane,ie=E.eventTime;if((f&X)===X){K!==null&&(K=K.next={eventTime:ie,lane:0,tag:E.tag,payload:E.payload,callback:E.callback,next:null});e:{var ae=t,ue=E;switch(X=s,ie=a,ue.tag){case 1:if(ae=ue.payload,typeof ae=="function"){q=ae.call(ie,q,X);break e}q=ae;break e;case 3:ae.flags=ae.flags&-65537|128;case 0:if(ae=ue.payload,X=typeof ae=="function"?ae.call(ie,q,X):ae,X==null)break e;q=T({},q,X);break e;case 2:$r=!0}}E.callback!==null&&E.lane!==0&&(t.flags|=64,X=h.effects,X===null?h.effects=[E]:X.push(E))}else ie={eventTime:ie,lane:X,tag:E.tag,payload:E.payload,callback:E.callback,next:null},K===null?(B=K=ie,F=q):K=K.next=ie,_|=X;if(E=E.next,E===null){if(E=h.shared.pending,E===null)break;X=E,E=X.next,X.next=null,h.lastBaseUpdate=X,h.shared.pending=null}}while(!0);if(K===null&&(F=q),h.baseState=F,h.firstBaseUpdate=B,h.lastBaseUpdate=K,s=h.shared.interleaved,s!==null){h=s;do _|=h.lane,h=h.next;while(h!==s)}else g===null&&(h.shared.lanes=0);Ns|=_,t.lanes=_,t.memoizedState=q}}function Kg(t,s,a){if(t=s.effects,s.effects=null,t!==null)for(s=0;s<t.length;s++){var f=t[s],h=f.callback;if(h!==null){if(f.callback=null,f=a,typeof h!="function")throw Error(n(191,h));h.call(f)}}}var za={},tr=Hr(za),Oa=Hr(za),Ia=Hr(za);function Ps(t){if(t===za)throw Error(n(174));return t}function cd(t,s){switch(Je(Ia,s),Je(Oa,t),Je(tr,za),t=s.nodeType,t){case 9:case 11:s=(s=s.documentElement)?s.namespaceURI:tt(null,"");break;default:t=t===8?s.parentNode:s,s=t.namespaceURI||null,t=t.tagName,s=tt(s,t)}rt(tr),Je(tr,s)}function To(){rt(tr),rt(Oa),rt(Ia)}function Gg(t){Ps(Ia.current);var s=Ps(tr.current),a=tt(s,t.type);s!==a&&(Je(Oa,t),Je(tr,a))}function fd(t){Oa.current===t&&(rt(tr),rt(Oa))}var ut=Hr(0);function Cu(t){for(var s=t;s!==null;){if(s.tag===13){var a=s.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!==void 0){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}var dd=[];function hd(){for(var t=0;t<dd.length;t++)dd[t]._workInProgressVersionPrimary=null;dd.length=0}var Pu=P.ReactCurrentDispatcher,pd=P.ReactCurrentBatchConfig,js=0,ct=null,Dt=null,Ht=null,ju=!1,Va=!1,Ba=0,rb=0;function on(){throw Error(n(321))}function md(t,s){if(s===null)return!1;for(var a=0;a<s.length&&a<t.length;a++)if(!Ai(t[a],s[a]))return!1;return!0}function gd(t,s,a,f,h,g){if(js=g,ct=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,Pu.current=t===null||t.memoizedState===null?lb:ub,t=a(f,h),Va){g=0;do{if(Va=!1,Ba=0,25<=g)throw Error(n(301));g+=1,Ht=Dt=null,s.updateQueue=null,Pu.current=cb,t=a(f,h)}while(Va)}if(Pu.current=Mu,s=Dt!==null&&Dt.next!==null,js=0,Ht=Dt=ct=null,ju=!1,s)throw Error(n(300));return t}function xd(){var t=Ba!==0;return Ba=0,t}function nr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ht===null?ct.memoizedState=Ht=t:Ht=Ht.next=t,Ht}function yi(){if(Dt===null){var t=ct.alternate;t=t!==null?t.memoizedState:null}else t=Dt.next;var s=Ht===null?ct.memoizedState:Ht.next;if(s!==null)Ht=s,Dt=t;else{if(t===null)throw Error(n(310));Dt=t,t={memoizedState:Dt.memoizedState,baseState:Dt.baseState,baseQueue:Dt.baseQueue,queue:Dt.queue,next:null},Ht===null?ct.memoizedState=Ht=t:Ht=Ht.next=t}return Ht}function Ha(t,s){return typeof s=="function"?s(t):s}function yd(t){var s=yi(),a=s.queue;if(a===null)throw Error(n(311));a.lastRenderedReducer=t;var f=Dt,h=f.baseQueue,g=a.pending;if(g!==null){if(h!==null){var _=h.next;h.next=g.next,g.next=_}f.baseQueue=h=g,a.pending=null}if(h!==null){g=h.next,f=f.baseState;var E=_=null,F=null,B=g;do{var K=B.lane;if((js&K)===K)F!==null&&(F=F.next={lane:0,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null}),f=B.hasEagerState?B.eagerState:t(f,B.action);else{var q={lane:K,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null};F===null?(E=F=q,_=f):F=F.next=q,ct.lanes|=K,Ns|=K}B=B.next}while(B!==null&&B!==g);F===null?_=f:F.next=E,Ai(f,s.memoizedState)||(Rn=!0),s.memoizedState=f,s.baseState=_,s.baseQueue=F,a.lastRenderedState=f}if(t=a.interleaved,t!==null){h=t;do g=h.lane,ct.lanes|=g,Ns|=g,h=h.next;while(h!==t)}else h===null&&(a.lanes=0);return[s.memoizedState,a.dispatch]}function vd(t){var s=yi(),a=s.queue;if(a===null)throw Error(n(311));a.lastRenderedReducer=t;var f=a.dispatch,h=a.pending,g=s.memoizedState;if(h!==null){a.pending=null;var _=h=h.next;do g=t(g,_.action),_=_.next;while(_!==h);Ai(g,s.memoizedState)||(Rn=!0),s.memoizedState=g,s.baseQueue===null&&(s.baseState=g),a.lastRenderedState=g}return[g,f]}function qg(){}function Qg(t,s){var a=ct,f=yi(),h=s(),g=!Ai(f.memoizedState,h);if(g&&(f.memoizedState=h,Rn=!0),f=f.queue,wd(e0.bind(null,a,f,t),[t]),f.getSnapshot!==s||g||Ht!==null&&Ht.memoizedState.tag&1){if(a.flags|=2048,Wa(9,Jg.bind(null,a,f,h,s),void 0,null),Wt===null)throw Error(n(349));(js&30)!==0||Zg(a,s,h)}return h}function Zg(t,s,a){t.flags|=16384,t={getSnapshot:s,value:a},s=ct.updateQueue,s===null?(s={lastEffect:null,stores:null},ct.updateQueue=s,s.stores=[t]):(a=s.stores,a===null?s.stores=[t]:a.push(t))}function Jg(t,s,a,f){s.value=a,s.getSnapshot=f,t0(s)&&n0(t)}function e0(t,s,a){return a(function(){t0(s)&&n0(t)})}function t0(t){var s=t.getSnapshot;t=t.value;try{var a=s();return!Ai(t,a)}catch{return!0}}function n0(t){var s=wr(t,1);s!==null&&Bi(s,t,1,-1)}function i0(t){var s=nr();return typeof t=="function"&&(t=t()),s.memoizedState=s.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ha,lastRenderedState:t},s.queue=t,t=t.dispatch=ab.bind(null,ct,t),[s.memoizedState,t]}function Wa(t,s,a,f){return t={tag:t,create:s,destroy:a,deps:f,next:null},s=ct.updateQueue,s===null?(s={lastEffect:null,stores:null},ct.updateQueue=s,s.lastEffect=t.next=t):(a=s.lastEffect,a===null?s.lastEffect=t.next=t:(f=a.next,a.next=t,t.next=f,s.lastEffect=t)),t}function r0(){return yi().memoizedState}function Nu(t,s,a,f){var h=nr();ct.flags|=t,h.memoizedState=Wa(1|s,a,void 0,f===void 0?null:f)}function Fu(t,s,a,f){var h=yi();f=f===void 0?null:f;var g=void 0;if(Dt!==null){var _=Dt.memoizedState;if(g=_.destroy,f!==null&&md(f,_.deps)){h.memoizedState=Wa(s,a,g,f);return}}ct.flags|=t,h.memoizedState=Wa(1|s,a,g,f)}function s0(t,s){return Nu(8390656,8,t,s)}function wd(t,s){return Fu(2048,8,t,s)}function o0(t,s){return Fu(4,2,t,s)}function a0(t,s){return Fu(4,4,t,s)}function l0(t,s){if(typeof s=="function")return t=t(),s(t),function(){s(null)};if(s!=null)return t=t(),s.current=t,function(){s.current=null}}function u0(t,s,a){return a=a!=null?a.concat([t]):null,Fu(4,4,l0.bind(null,s,t),a)}function _d(){}function c0(t,s){var a=yi();s=s===void 0?null:s;var f=a.memoizedState;return f!==null&&s!==null&&md(s,f[1])?f[0]:(a.memoizedState=[t,s],t)}function f0(t,s){var a=yi();s=s===void 0?null:s;var f=a.memoizedState;return f!==null&&s!==null&&md(s,f[1])?f[0]:(t=t(),a.memoizedState=[t,s],t)}function d0(t,s,a){return(js&21)===0?(t.baseState&&(t.baseState=!1,Rn=!0),t.memoizedState=a):(Ai(a,s)||(a=Hm(),ct.lanes|=a,Ns|=a,t.baseState=!0),s)}function sb(t,s){var a=Ye;Ye=a!==0&&4>a?a:4,t(!0);var f=pd.transition;pd.transition={};try{t(!1),s()}finally{Ye=a,pd.transition=f}}function h0(){return yi().memoizedState}function ob(t,s,a){var f=qr(t);if(a={lane:f,action:a,hasEagerState:!1,eagerState:null,next:null},p0(t))m0(s,a);else if(a=$g(t,s,a,f),a!==null){var h=vn();Bi(a,t,f,h),g0(a,s,f)}}function ab(t,s,a){var f=qr(t),h={lane:f,action:a,hasEagerState:!1,eagerState:null,next:null};if(p0(t))m0(s,h);else{var g=t.alternate;if(t.lanes===0&&(g===null||g.lanes===0)&&(g=s.lastRenderedReducer,g!==null))try{var _=s.lastRenderedState,E=g(_,a);if(h.hasEagerState=!0,h.eagerState=E,Ai(E,_)){var F=s.interleaved;F===null?(h.next=h,ld(s)):(h.next=F.next,F.next=h),s.interleaved=h;return}}catch{}finally{}a=$g(t,s,h,f),a!==null&&(h=vn(),Bi(a,t,f,h),g0(a,s,f))}}function p0(t){var s=t.alternate;return t===ct||s!==null&&s===ct}function m0(t,s){Va=ju=!0;var a=t.pending;a===null?s.next=s:(s.next=a.next,a.next=s),t.pending=s}function g0(t,s,a){if((a&4194240)!==0){var f=s.lanes;f&=t.pendingLanes,a|=f,s.lanes=a,Sf(t,a)}}var Mu={readContext:xi,useCallback:on,useContext:on,useEffect:on,useImperativeHandle:on,useInsertionEffect:on,useLayoutEffect:on,useMemo:on,useReducer:on,useRef:on,useState:on,useDebugValue:on,useDeferredValue:on,useTransition:on,useMutableSource:on,useSyncExternalStore:on,useId:on,unstable_isNewReconciler:!1},lb={readContext:xi,useCallback:function(t,s){return nr().memoizedState=[t,s===void 0?null:s],t},useContext:xi,useEffect:s0,useImperativeHandle:function(t,s,a){return a=a!=null?a.concat([t]):null,Nu(4194308,4,l0.bind(null,s,t),a)},useLayoutEffect:function(t,s){return Nu(4194308,4,t,s)},useInsertionEffect:function(t,s){return Nu(4,2,t,s)},useMemo:function(t,s){var a=nr();return s=s===void 0?null:s,t=t(),a.memoizedState=[t,s],t},useReducer:function(t,s,a){var f=nr();return s=a!==void 0?a(s):s,f.memoizedState=f.baseState=s,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:s},f.queue=t,t=t.dispatch=ob.bind(null,ct,t),[f.memoizedState,t]},useRef:function(t){var s=nr();return t={current:t},s.memoizedState=t},useState:i0,useDebugValue:_d,useDeferredValue:function(t){return nr().memoizedState=t},useTransition:function(){var t=i0(!1),s=t[0];return t=sb.bind(null,t[1]),nr().memoizedState=t,[s,t]},useMutableSource:function(){},useSyncExternalStore:function(t,s,a){var f=ct,h=nr();if(ot){if(a===void 0)throw Error(n(407));a=a()}else{if(a=s(),Wt===null)throw Error(n(349));(js&30)!==0||Zg(f,s,a)}h.memoizedState=a;var g={value:a,getSnapshot:s};return h.queue=g,s0(e0.bind(null,f,g,t),[t]),f.flags|=2048,Wa(9,Jg.bind(null,f,g,a,s),void 0,null),a},useId:function(){var t=nr(),s=Wt.identifierPrefix;if(ot){var a=vr,f=yr;a=(f&~(1<<32-Li(f)-1)).toString(32)+a,s=":"+s+"R"+a,a=Ba++,0<a&&(s+="H"+a.toString(32)),s+=":"}else a=rb++,s=":"+s+"r"+a.toString(32)+":";return t.memoizedState=s},unstable_isNewReconciler:!1},ub={readContext:xi,useCallback:c0,useContext:xi,useEffect:wd,useImperativeHandle:u0,useInsertionEffect:o0,useLayoutEffect:a0,useMemo:f0,useReducer:yd,useRef:r0,useState:function(){return yd(Ha)},useDebugValue:_d,useDeferredValue:function(t){var s=yi();return d0(s,Dt.memoizedState,t)},useTransition:function(){var t=yd(Ha)[0],s=yi().memoizedState;return[t,s]},useMutableSource:qg,useSyncExternalStore:Qg,useId:h0,unstable_isNewReconciler:!1},cb={readContext:xi,useCallback:c0,useContext:xi,useEffect:wd,useImperativeHandle:u0,useInsertionEffect:o0,useLayoutEffect:a0,useMemo:f0,useReducer:vd,useRef:r0,useState:function(){return vd(Ha)},useDebugValue:_d,useDeferredValue:function(t){var s=yi();return Dt===null?s.memoizedState=t:d0(s,Dt.memoizedState,t)},useTransition:function(){var t=vd(Ha)[0],s=yi().memoizedState;return[t,s]},useMutableSource:qg,useSyncExternalStore:Qg,useId:h0,unstable_isNewReconciler:!1};function Oi(t,s){if(t&&t.defaultProps){s=T({},s),t=t.defaultProps;for(var a in t)s[a]===void 0&&(s[a]=t[a]);return s}return s}function bd(t,s,a,f){s=t.memoizedState,a=a(f,s),a=a==null?s:T({},s,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Du={isMounted:function(t){return(t=t._reactInternals)?Ie(t)===t:!1},enqueueSetState:function(t,s,a){t=t._reactInternals;var f=vn(),h=qr(t),g=_r(f,h);g.payload=s,a!=null&&(g.callback=a),s=Yr(t,g,h),s!==null&&(Bi(s,t,h,f),Eu(s,t,h))},enqueueReplaceState:function(t,s,a){t=t._reactInternals;var f=vn(),h=qr(t),g=_r(f,h);g.tag=1,g.payload=s,a!=null&&(g.callback=a),s=Yr(t,g,h),s!==null&&(Bi(s,t,h,f),Eu(s,t,h))},enqueueForceUpdate:function(t,s){t=t._reactInternals;var a=vn(),f=qr(t),h=_r(a,f);h.tag=2,s!=null&&(h.callback=s),s=Yr(t,h,f),s!==null&&(Bi(s,t,f,a),Eu(s,t,f))}};function x0(t,s,a,f,h,g,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(f,g,_):s.prototype&&s.prototype.isPureReactComponent?!ja(a,f)||!ja(h,g):!0}function y0(t,s,a){var f=!1,h=Wr,g=s.contextType;return typeof g=="object"&&g!==null?g=xi(g):(h=Dn(s)?ks:sn.current,f=s.contextTypes,g=(f=f!=null)?vo(t,h):Wr),s=new s(a,g),t.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Du,t.stateNode=s,s._reactInternals=t,f&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=h,t.__reactInternalMemoizedMaskedChildContext=g),s}function v0(t,s,a,f){t=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(a,f),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(a,f),s.state!==t&&Du.enqueueReplaceState(s,s.state,null)}function Sd(t,s,a,f){var h=t.stateNode;h.props=a,h.state=t.memoizedState,h.refs={},ud(t);var g=s.contextType;typeof g=="object"&&g!==null?h.context=xi(g):(g=Dn(s)?ks:sn.current,h.context=vo(t,g)),h.state=t.memoizedState,g=s.getDerivedStateFromProps,typeof g=="function"&&(bd(t,s,g,a),h.state=t.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(s=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),s!==h.state&&Du.enqueueReplaceState(h,h.state,null),Tu(t,a,h,f),h.state=t.memoizedState),typeof h.componentDidMount=="function"&&(t.flags|=4194308)}function Co(t,s){try{var a="",f=s;do a+=we(f),f=f.return;while(f);var h=a}catch(g){h=`
Error generating stack: `+g.message+`
`+g.stack}return{value:t,source:s,stack:h,digest:null}}function kd(t,s,a){return{value:t,source:null,stack:a??null,digest:s??null}}function Ed(t,s){try{console.error(s.value)}catch(a){setTimeout(function(){throw a})}}var fb=typeof WeakMap=="function"?WeakMap:Map;function w0(t,s,a){a=_r(-1,a),a.tag=3,a.payload={element:null};var f=s.value;return a.callback=function(){Vu||(Vu=!0,Vd=f),Ed(t,s)},a}function _0(t,s,a){a=_r(-1,a),a.tag=3;var f=t.type.getDerivedStateFromError;if(typeof f=="function"){var h=s.value;a.payload=function(){return f(h)},a.callback=function(){Ed(t,s)}}var g=t.stateNode;return g!==null&&typeof g.componentDidCatch=="function"&&(a.callback=function(){Ed(t,s),typeof f!="function"&&(Kr===null?Kr=new Set([this]):Kr.add(this));var _=s.stack;this.componentDidCatch(s.value,{componentStack:_!==null?_:""})}),a}function b0(t,s,a){var f=t.pingCache;if(f===null){f=t.pingCache=new fb;var h=new Set;f.set(s,h)}else h=f.get(s),h===void 0&&(h=new Set,f.set(s,h));h.has(a)||(h.add(a),t=Eb.bind(null,t,s,a),s.then(t,t))}function S0(t){do{var s;if((s=t.tag===13)&&(s=t.memoizedState,s=s!==null?s.dehydrated!==null:!0),s)return t;t=t.return}while(t!==null);return null}function k0(t,s,a,f,h){return(t.mode&1)===0?(t===s?t.flags|=65536:(t.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(s=_r(-1,1),s.tag=2,Yr(a,s,1))),a.lanes|=1),t):(t.flags|=65536,t.lanes=h,t)}var db=P.ReactCurrentOwner,Rn=!1;function yn(t,s,a,f){s.child=t===null?Ug(s,null,a,f):So(s,t.child,a,f)}function E0(t,s,a,f,h){a=a.render;var g=s.ref;return Eo(s,h),f=gd(t,s,a,f,g,h),a=xd(),t!==null&&!Rn?(s.updateQueue=t.updateQueue,s.flags&=-2053,t.lanes&=~h,br(t,s,h)):(ot&&a&&Jf(s),s.flags|=1,yn(t,s,f,h),s.child)}function T0(t,s,a,f,h){if(t===null){var g=a.type;return typeof g=="function"&&!Xd(g)&&g.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(s.tag=15,s.type=g,C0(t,s,g,f,h)):(t=Yu(a.type,null,f,s,s.mode,h),t.ref=s.ref,t.return=s,s.child=t)}if(g=t.child,(t.lanes&h)===0){var _=g.memoizedProps;if(a=a.compare,a=a!==null?a:ja,a(_,f)&&t.ref===s.ref)return br(t,s,h)}return s.flags|=1,t=Zr(g,f),t.ref=s.ref,t.return=s,s.child=t}function C0(t,s,a,f,h){if(t!==null){var g=t.memoizedProps;if(ja(g,f)&&t.ref===s.ref)if(Rn=!1,s.pendingProps=f=g,(t.lanes&h)!==0)(t.flags&131072)!==0&&(Rn=!0);else return s.lanes=t.lanes,br(t,s,h)}return Td(t,s,a,f,h)}function P0(t,s,a){var f=s.pendingProps,h=f.children,g=t!==null?t.memoizedState:null;if(f.mode==="hidden")if((s.mode&1)===0)s.memoizedState={baseLanes:0,cachePool:null,transitions:null},Je(jo,ei),ei|=a;else{if((a&1073741824)===0)return t=g!==null?g.baseLanes|a:a,s.lanes=s.childLanes=1073741824,s.memoizedState={baseLanes:t,cachePool:null,transitions:null},s.updateQueue=null,Je(jo,ei),ei|=t,null;s.memoizedState={baseLanes:0,cachePool:null,transitions:null},f=g!==null?g.baseLanes:a,Je(jo,ei),ei|=f}else g!==null?(f=g.baseLanes|a,s.memoizedState=null):f=a,Je(jo,ei),ei|=f;return yn(t,s,h,a),s.child}function j0(t,s){var a=s.ref;(t===null&&a!==null||t!==null&&t.ref!==a)&&(s.flags|=512,s.flags|=2097152)}function Td(t,s,a,f,h){var g=Dn(a)?ks:sn.current;return g=vo(s,g),Eo(s,h),a=gd(t,s,a,f,g,h),f=xd(),t!==null&&!Rn?(s.updateQueue=t.updateQueue,s.flags&=-2053,t.lanes&=~h,br(t,s,h)):(ot&&f&&Jf(s),s.flags|=1,yn(t,s,a,h),s.child)}function N0(t,s,a,f,h){if(Dn(a)){var g=!0;xu(s)}else g=!1;if(Eo(s,h),s.stateNode===null)Lu(t,s),y0(s,a,f),Sd(s,a,f,h),f=!0;else if(t===null){var _=s.stateNode,E=s.memoizedProps;_.props=E;var F=_.context,B=a.contextType;typeof B=="object"&&B!==null?B=xi(B):(B=Dn(a)?ks:sn.current,B=vo(s,B));var K=a.getDerivedStateFromProps,q=typeof K=="function"||typeof _.getSnapshotBeforeUpdate=="function";q||typeof _.UNSAFE_componentWillReceiveProps!="function"&&typeof _.componentWillReceiveProps!="function"||(E!==f||F!==B)&&v0(s,_,f,B),$r=!1;var X=s.memoizedState;_.state=X,Tu(s,f,_,h),F=s.memoizedState,E!==f||X!==F||Mn.current||$r?(typeof K=="function"&&(bd(s,a,K,f),F=s.memoizedState),(E=$r||x0(s,a,E,f,X,F,B))?(q||typeof _.UNSAFE_componentWillMount!="function"&&typeof _.componentWillMount!="function"||(typeof _.componentWillMount=="function"&&_.componentWillMount(),typeof _.UNSAFE_componentWillMount=="function"&&_.UNSAFE_componentWillMount()),typeof _.componentDidMount=="function"&&(s.flags|=4194308)):(typeof _.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=f,s.memoizedState=F),_.props=f,_.state=F,_.context=B,f=E):(typeof _.componentDidMount=="function"&&(s.flags|=4194308),f=!1)}else{_=s.stateNode,Yg(t,s),E=s.memoizedProps,B=s.type===s.elementType?E:Oi(s.type,E),_.props=B,q=s.pendingProps,X=_.context,F=a.contextType,typeof F=="object"&&F!==null?F=xi(F):(F=Dn(a)?ks:sn.current,F=vo(s,F));var ie=a.getDerivedStateFromProps;(K=typeof ie=="function"||typeof _.getSnapshotBeforeUpdate=="function")||typeof _.UNSAFE_componentWillReceiveProps!="function"&&typeof _.componentWillReceiveProps!="function"||(E!==q||X!==F)&&v0(s,_,f,F),$r=!1,X=s.memoizedState,_.state=X,Tu(s,f,_,h);var ae=s.memoizedState;E!==q||X!==ae||Mn.current||$r?(typeof ie=="function"&&(bd(s,a,ie,f),ae=s.memoizedState),(B=$r||x0(s,a,B,f,X,ae,F)||!1)?(K||typeof _.UNSAFE_componentWillUpdate!="function"&&typeof _.componentWillUpdate!="function"||(typeof _.componentWillUpdate=="function"&&_.componentWillUpdate(f,ae,F),typeof _.UNSAFE_componentWillUpdate=="function"&&_.UNSAFE_componentWillUpdate(f,ae,F)),typeof _.componentDidUpdate=="function"&&(s.flags|=4),typeof _.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof _.componentDidUpdate!="function"||E===t.memoizedProps&&X===t.memoizedState||(s.flags|=4),typeof _.getSnapshotBeforeUpdate!="function"||E===t.memoizedProps&&X===t.memoizedState||(s.flags|=1024),s.memoizedProps=f,s.memoizedState=ae),_.props=f,_.state=ae,_.context=F,f=B):(typeof _.componentDidUpdate!="function"||E===t.memoizedProps&&X===t.memoizedState||(s.flags|=4),typeof _.getSnapshotBeforeUpdate!="function"||E===t.memoizedProps&&X===t.memoizedState||(s.flags|=1024),f=!1)}return Cd(t,s,a,f,g,h)}function Cd(t,s,a,f,h,g){j0(t,s);var _=(s.flags&128)!==0;if(!f&&!_)return h&&Lg(s,a,!1),br(t,s,g);f=s.stateNode,db.current=s;var E=_&&typeof a.getDerivedStateFromError!="function"?null:f.render();return s.flags|=1,t!==null&&_?(s.child=So(s,t.child,null,g),s.child=So(s,null,E,g)):yn(t,s,E,g),s.memoizedState=f.state,h&&Lg(s,a,!0),s.child}function F0(t){var s=t.stateNode;s.pendingContext?Dg(t,s.pendingContext,s.pendingContext!==s.context):s.context&&Dg(t,s.context,!1),cd(t,s.containerInfo)}function M0(t,s,a,f,h){return bo(),id(h),s.flags|=256,yn(t,s,a,f),s.child}var Pd={dehydrated:null,treeContext:null,retryLane:0};function jd(t){return{baseLanes:t,cachePool:null,transitions:null}}function D0(t,s,a){var f=s.pendingProps,h=ut.current,g=!1,_=(s.flags&128)!==0,E;if((E=_)||(E=t!==null&&t.memoizedState===null?!1:(h&2)!==0),E?(g=!0,s.flags&=-129):(t===null||t.memoizedState!==null)&&(h|=1),Je(ut,h&1),t===null)return nd(s),t=s.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((s.mode&1)===0?s.lanes=1:t.data==="$!"?s.lanes=8:s.lanes=1073741824,null):(_=f.children,t=f.fallback,g?(f=s.mode,g=s.child,_={mode:"hidden",children:_},(f&1)===0&&g!==null?(g.childLanes=0,g.pendingProps=_):g=Xu(_,f,0,null),t=Rs(t,f,a,null),g.return=s,t.return=s,g.sibling=t,s.child=g,s.child.memoizedState=jd(a),s.memoizedState=Pd,t):Nd(s,_));if(h=t.memoizedState,h!==null&&(E=h.dehydrated,E!==null))return hb(t,s,_,f,E,h,a);if(g){g=f.fallback,_=s.mode,h=t.child,E=h.sibling;var F={mode:"hidden",children:f.children};return(_&1)===0&&s.child!==h?(f=s.child,f.childLanes=0,f.pendingProps=F,s.deletions=null):(f=Zr(h,F),f.subtreeFlags=h.subtreeFlags&14680064),E!==null?g=Zr(E,g):(g=Rs(g,_,a,null),g.flags|=2),g.return=s,f.return=s,f.sibling=g,s.child=f,f=g,g=s.child,_=t.child.memoizedState,_=_===null?jd(a):{baseLanes:_.baseLanes|a,cachePool:null,transitions:_.transitions},g.memoizedState=_,g.childLanes=t.childLanes&~a,s.memoizedState=Pd,f}return g=t.child,t=g.sibling,f=Zr(g,{mode:"visible",children:f.children}),(s.mode&1)===0&&(f.lanes=a),f.return=s,f.sibling=null,t!==null&&(a=s.deletions,a===null?(s.deletions=[t],s.flags|=16):a.push(t)),s.child=f,s.memoizedState=null,f}function Nd(t,s){return s=Xu({mode:"visible",children:s},t.mode,0,null),s.return=t,t.child=s}function Ru(t,s,a,f){return f!==null&&id(f),So(s,t.child,null,a),t=Nd(s,s.pendingProps.children),t.flags|=2,s.memoizedState=null,t}function hb(t,s,a,f,h,g,_){if(a)return s.flags&256?(s.flags&=-257,f=kd(Error(n(422))),Ru(t,s,_,f)):s.memoizedState!==null?(s.child=t.child,s.flags|=128,null):(g=f.fallback,h=s.mode,f=Xu({mode:"visible",children:f.children},h,0,null),g=Rs(g,h,_,null),g.flags|=2,f.return=s,g.return=s,f.sibling=g,s.child=f,(s.mode&1)!==0&&So(s,t.child,null,_),s.child.memoizedState=jd(_),s.memoizedState=Pd,g);if((s.mode&1)===0)return Ru(t,s,_,null);if(h.data==="$!"){if(f=h.nextSibling&&h.nextSibling.dataset,f)var E=f.dgst;return f=E,g=Error(n(419)),f=kd(g,f,void 0),Ru(t,s,_,f)}if(E=(_&t.childLanes)!==0,Rn||E){if(f=Wt,f!==null){switch(_&-_){case 4:h=2;break;case 16:h=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:h=32;break;case 536870912:h=268435456;break;default:h=0}h=(h&(f.suspendedLanes|_))!==0?0:h,h!==0&&h!==g.retryLane&&(g.retryLane=h,wr(t,h),Bi(f,t,h,-1))}return Yd(),f=kd(Error(n(421))),Ru(t,s,_,f)}return h.data==="$?"?(s.flags|=128,s.child=t.child,s=Tb.bind(null,t),h._reactRetry=s,null):(t=g.treeContext,Jn=Br(h.nextSibling),Zn=s,ot=!0,zi=null,t!==null&&(mi[gi++]=yr,mi[gi++]=vr,mi[gi++]=Es,yr=t.id,vr=t.overflow,Es=s),s=Nd(s,f.children),s.flags|=4096,s)}function R0(t,s,a){t.lanes|=s;var f=t.alternate;f!==null&&(f.lanes|=s),ad(t.return,s,a)}function Fd(t,s,a,f,h){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:f,tail:a,tailMode:h}:(g.isBackwards=s,g.rendering=null,g.renderingStartTime=0,g.last=f,g.tail=a,g.tailMode=h)}function L0(t,s,a){var f=s.pendingProps,h=f.revealOrder,g=f.tail;if(yn(t,s,f.children,a),f=ut.current,(f&2)!==0)f=f&1|2,s.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=s.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&R0(t,a,s);else if(t.tag===19)R0(t,a,s);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===s)break e;for(;t.sibling===null;){if(t.return===null||t.return===s)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}f&=1}if(Je(ut,f),(s.mode&1)===0)s.memoizedState=null;else switch(h){case"forwards":for(a=s.child,h=null;a!==null;)t=a.alternate,t!==null&&Cu(t)===null&&(h=a),a=a.sibling;a=h,a===null?(h=s.child,s.child=null):(h=a.sibling,a.sibling=null),Fd(s,!1,h,a,g);break;case"backwards":for(a=null,h=s.child,s.child=null;h!==null;){if(t=h.alternate,t!==null&&Cu(t)===null){s.child=h;break}t=h.sibling,h.sibling=a,a=h,h=t}Fd(s,!0,a,null,g);break;case"together":Fd(s,!1,null,null,void 0);break;default:s.memoizedState=null}return s.child}function Lu(t,s){(s.mode&1)===0&&t!==null&&(t.alternate=null,s.alternate=null,s.flags|=2)}function br(t,s,a){if(t!==null&&(s.dependencies=t.dependencies),Ns|=s.lanes,(a&s.childLanes)===0)return null;if(t!==null&&s.child!==t.child)throw Error(n(153));if(s.child!==null){for(t=s.child,a=Zr(t,t.pendingProps),s.child=a,a.return=s;t.sibling!==null;)t=t.sibling,a=a.sibling=Zr(t,t.pendingProps),a.return=s;a.sibling=null}return s.child}function pb(t,s,a){switch(s.tag){case 3:F0(s),bo();break;case 5:Gg(s);break;case 1:Dn(s.type)&&xu(s);break;case 4:cd(s,s.stateNode.containerInfo);break;case 10:var f=s.type._context,h=s.memoizedProps.value;Je(Su,f._currentValue),f._currentValue=h;break;case 13:if(f=s.memoizedState,f!==null)return f.dehydrated!==null?(Je(ut,ut.current&1),s.flags|=128,null):(a&s.child.childLanes)!==0?D0(t,s,a):(Je(ut,ut.current&1),t=br(t,s,a),t!==null?t.sibling:null);Je(ut,ut.current&1);break;case 19:if(f=(a&s.childLanes)!==0,(t.flags&128)!==0){if(f)return L0(t,s,a);s.flags|=128}if(h=s.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),Je(ut,ut.current),f)break;return null;case 22:case 23:return s.lanes=0,P0(t,s,a)}return br(t,s,a)}var A0,Md,z0,O0;A0=function(t,s){for(var a=s.child;a!==null;){if(a.tag===5||a.tag===6)t.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===s)break;for(;a.sibling===null;){if(a.return===null||a.return===s)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Md=function(){},z0=function(t,s,a,f){var h=t.memoizedProps;if(h!==f){t=s.stateNode,Ps(tr.current);var g=null;switch(a){case"input":h=et(t,h),f=et(t,f),g=[];break;case"select":h=T({},h,{value:void 0}),f=T({},f,{value:void 0}),g=[];break;case"textarea":h=Kn(t,h),f=Kn(t,f),g=[];break;default:typeof h.onClick!="function"&&typeof f.onClick=="function"&&(t.onclick=pu)}qi(a,f);var _;a=null;for(B in h)if(!f.hasOwnProperty(B)&&h.hasOwnProperty(B)&&h[B]!=null)if(B==="style"){var E=h[B];for(_ in E)E.hasOwnProperty(_)&&(a||(a={}),a[_]="")}else B!=="dangerouslySetInnerHTML"&&B!=="children"&&B!=="suppressContentEditableWarning"&&B!=="suppressHydrationWarning"&&B!=="autoFocus"&&(o.hasOwnProperty(B)?g||(g=[]):(g=g||[]).push(B,null));for(B in f){var F=f[B];if(E=h!=null?h[B]:void 0,f.hasOwnProperty(B)&&F!==E&&(F!=null||E!=null))if(B==="style")if(E){for(_ in E)!E.hasOwnProperty(_)||F&&F.hasOwnProperty(_)||(a||(a={}),a[_]="");for(_ in F)F.hasOwnProperty(_)&&E[_]!==F[_]&&(a||(a={}),a[_]=F[_])}else a||(g||(g=[]),g.push(B,a)),a=F;else B==="dangerouslySetInnerHTML"?(F=F?F.__html:void 0,E=E?E.__html:void 0,F!=null&&E!==F&&(g=g||[]).push(B,F)):B==="children"?typeof F!="string"&&typeof F!="number"||(g=g||[]).push(B,""+F):B!=="suppressContentEditableWarning"&&B!=="suppressHydrationWarning"&&(o.hasOwnProperty(B)?(F!=null&&B==="onScroll"&&it("scroll",t),g||E===F||(g=[])):(g=g||[]).push(B,F))}a&&(g=g||[]).push("style",a);var B=g;(s.updateQueue=B)&&(s.flags|=4)}},O0=function(t,s,a,f){a!==f&&(s.flags|=4)};function Ua(t,s){if(!ot)switch(t.tailMode){case"hidden":s=t.tail;for(var a=null;s!==null;)s.alternate!==null&&(a=s),s=s.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var f=null;a!==null;)a.alternate!==null&&(f=a),a=a.sibling;f===null?s||t.tail===null?t.tail=null:t.tail.sibling=null:f.sibling=null}}function an(t){var s=t.alternate!==null&&t.alternate.child===t.child,a=0,f=0;if(s)for(var h=t.child;h!==null;)a|=h.lanes|h.childLanes,f|=h.subtreeFlags&14680064,f|=h.flags&14680064,h.return=t,h=h.sibling;else for(h=t.child;h!==null;)a|=h.lanes|h.childLanes,f|=h.subtreeFlags,f|=h.flags,h.return=t,h=h.sibling;return t.subtreeFlags|=f,t.childLanes=a,s}function mb(t,s,a){var f=s.pendingProps;switch(ed(s),s.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return an(s),null;case 1:return Dn(s.type)&&gu(),an(s),null;case 3:return f=s.stateNode,To(),rt(Mn),rt(sn),hd(),f.pendingContext&&(f.context=f.pendingContext,f.pendingContext=null),(t===null||t.child===null)&&(_u(s)?s.flags|=4:t===null||t.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,zi!==null&&(Wd(zi),zi=null))),Md(t,s),an(s),null;case 5:fd(s);var h=Ps(Ia.current);if(a=s.type,t!==null&&s.stateNode!=null)z0(t,s,a,f,h),t.ref!==s.ref&&(s.flags|=512,s.flags|=2097152);else{if(!f){if(s.stateNode===null)throw Error(n(166));return an(s),null}if(t=Ps(tr.current),_u(s)){f=s.stateNode,a=s.type;var g=s.memoizedProps;switch(f[er]=s,f[Ra]=g,t=(s.mode&1)!==0,a){case"dialog":it("cancel",f),it("close",f);break;case"iframe":case"object":case"embed":it("load",f);break;case"video":case"audio":for(h=0;h<Fa.length;h++)it(Fa[h],f);break;case"source":it("error",f);break;case"img":case"image":case"link":it("error",f),it("load",f);break;case"details":it("toggle",f);break;case"input":Gt(f,g),it("invalid",f);break;case"select":f._wrapperState={wasMultiple:!!g.multiple},it("invalid",f);break;case"textarea":Ni(f,g),it("invalid",f)}qi(a,g),h=null;for(var _ in g)if(g.hasOwnProperty(_)){var E=g[_];_==="children"?typeof E=="string"?f.textContent!==E&&(g.suppressHydrationWarning!==!0&&hu(f.textContent,E,t),h=["children",E]):typeof E=="number"&&f.textContent!==""+E&&(g.suppressHydrationWarning!==!0&&hu(f.textContent,E,t),h=["children",""+E]):o.hasOwnProperty(_)&&E!=null&&_==="onScroll"&&it("scroll",f)}switch(a){case"input":wt(f),nn(f,g,!0);break;case"textarea":wt(f),_t(f);break;case"select":case"option":break;default:typeof g.onClick=="function"&&(f.onclick=pu)}f=h,s.updateQueue=f,f!==null&&(s.flags|=4)}else{_=h.nodeType===9?h:h.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Fi(a)),t==="http://www.w3.org/1999/xhtml"?a==="script"?(t=_.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof f.is=="string"?t=_.createElement(a,{is:f.is}):(t=_.createElement(a),a==="select"&&(_=t,f.multiple?_.multiple=!0:f.size&&(_.size=f.size))):t=_.createElementNS(t,a),t[er]=s,t[Ra]=f,A0(t,s,!1,!1),s.stateNode=t;e:{switch(_=hi(a,f),a){case"dialog":it("cancel",t),it("close",t),h=f;break;case"iframe":case"object":case"embed":it("load",t),h=f;break;case"video":case"audio":for(h=0;h<Fa.length;h++)it(Fa[h],t);h=f;break;case"source":it("error",t),h=f;break;case"img":case"image":case"link":it("error",t),it("load",t),h=f;break;case"details":it("toggle",t),h=f;break;case"input":Gt(t,f),h=et(t,f),it("invalid",t);break;case"option":h=f;break;case"select":t._wrapperState={wasMultiple:!!f.multiple},h=T({},f,{value:void 0}),it("invalid",t);break;case"textarea":Ni(t,f),h=Kn(t,f),it("invalid",t);break;default:h=f}qi(a,h),E=h;for(g in E)if(E.hasOwnProperty(g)){var F=E[g];g==="style"?di(t,F):g==="dangerouslySetInnerHTML"?(F=F?F.__html:void 0,F!=null&&pn(t,F)):g==="children"?typeof F=="string"?(a!=="textarea"||F!=="")&&mn(t,F):typeof F=="number"&&mn(t,""+F):g!=="suppressContentEditableWarning"&&g!=="suppressHydrationWarning"&&g!=="autoFocus"&&(o.hasOwnProperty(g)?F!=null&&g==="onScroll"&&it("scroll",t):F!=null&&N(t,g,F,_))}switch(a){case"input":wt(t),nn(t,f,!1);break;case"textarea":wt(t),_t(t);break;case"option":f.value!=null&&t.setAttribute("value",""+Ce(f.value));break;case"select":t.multiple=!!f.multiple,g=f.value,g!=null?$e(t,!!f.multiple,g,!1):f.defaultValue!=null&&$e(t,!!f.multiple,f.defaultValue,!0);break;default:typeof h.onClick=="function"&&(t.onclick=pu)}switch(a){case"button":case"input":case"select":case"textarea":f=!!f.autoFocus;break e;case"img":f=!0;break e;default:f=!1}}f&&(s.flags|=4)}s.ref!==null&&(s.flags|=512,s.flags|=2097152)}return an(s),null;case 6:if(t&&s.stateNode!=null)O0(t,s,t.memoizedProps,f);else{if(typeof f!="string"&&s.stateNode===null)throw Error(n(166));if(a=Ps(Ia.current),Ps(tr.current),_u(s)){if(f=s.stateNode,a=s.memoizedProps,f[er]=s,(g=f.nodeValue!==a)&&(t=Zn,t!==null))switch(t.tag){case 3:hu(f.nodeValue,a,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&hu(f.nodeValue,a,(t.mode&1)!==0)}g&&(s.flags|=4)}else f=(a.nodeType===9?a:a.ownerDocument).createTextNode(f),f[er]=s,s.stateNode=f}return an(s),null;case 13:if(rt(ut),f=s.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(ot&&Jn!==null&&(s.mode&1)!==0&&(s.flags&128)===0)Bg(),bo(),s.flags|=98560,g=!1;else if(g=_u(s),f!==null&&f.dehydrated!==null){if(t===null){if(!g)throw Error(n(318));if(g=s.memoizedState,g=g!==null?g.dehydrated:null,!g)throw Error(n(317));g[er]=s}else bo(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;an(s),g=!1}else zi!==null&&(Wd(zi),zi=null),g=!0;if(!g)return s.flags&65536?s:null}return(s.flags&128)!==0?(s.lanes=a,s):(f=f!==null,f!==(t!==null&&t.memoizedState!==null)&&f&&(s.child.flags|=8192,(s.mode&1)!==0&&(t===null||(ut.current&1)!==0?Rt===0&&(Rt=3):Yd())),s.updateQueue!==null&&(s.flags|=4),an(s),null);case 4:return To(),Md(t,s),t===null&&Ma(s.stateNode.containerInfo),an(s),null;case 10:return od(s.type._context),an(s),null;case 17:return Dn(s.type)&&gu(),an(s),null;case 19:if(rt(ut),g=s.memoizedState,g===null)return an(s),null;if(f=(s.flags&128)!==0,_=g.rendering,_===null)if(f)Ua(g,!1);else{if(Rt!==0||t!==null&&(t.flags&128)!==0)for(t=s.child;t!==null;){if(_=Cu(t),_!==null){for(s.flags|=128,Ua(g,!1),f=_.updateQueue,f!==null&&(s.updateQueue=f,s.flags|=4),s.subtreeFlags=0,f=a,a=s.child;a!==null;)g=a,t=f,g.flags&=14680066,_=g.alternate,_===null?(g.childLanes=0,g.lanes=t,g.child=null,g.subtreeFlags=0,g.memoizedProps=null,g.memoizedState=null,g.updateQueue=null,g.dependencies=null,g.stateNode=null):(g.childLanes=_.childLanes,g.lanes=_.lanes,g.child=_.child,g.subtreeFlags=0,g.deletions=null,g.memoizedProps=_.memoizedProps,g.memoizedState=_.memoizedState,g.updateQueue=_.updateQueue,g.type=_.type,t=_.dependencies,g.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),a=a.sibling;return Je(ut,ut.current&1|2),s.child}t=t.sibling}g.tail!==null&&Ae()>No&&(s.flags|=128,f=!0,Ua(g,!1),s.lanes=4194304)}else{if(!f)if(t=Cu(_),t!==null){if(s.flags|=128,f=!0,a=t.updateQueue,a!==null&&(s.updateQueue=a,s.flags|=4),Ua(g,!0),g.tail===null&&g.tailMode==="hidden"&&!_.alternate&&!ot)return an(s),null}else 2*Ae()-g.renderingStartTime>No&&a!==1073741824&&(s.flags|=128,f=!0,Ua(g,!1),s.lanes=4194304);g.isBackwards?(_.sibling=s.child,s.child=_):(a=g.last,a!==null?a.sibling=_:s.child=_,g.last=_)}return g.tail!==null?(s=g.tail,g.rendering=s,g.tail=s.sibling,g.renderingStartTime=Ae(),s.sibling=null,a=ut.current,Je(ut,f?a&1|2:a&1),s):(an(s),null);case 22:case 23:return $d(),f=s.memoizedState!==null,t!==null&&t.memoizedState!==null!==f&&(s.flags|=8192),f&&(s.mode&1)!==0?(ei&1073741824)!==0&&(an(s),s.subtreeFlags&6&&(s.flags|=8192)):an(s),null;case 24:return null;case 25:return null}throw Error(n(156,s.tag))}function gb(t,s){switch(ed(s),s.tag){case 1:return Dn(s.type)&&gu(),t=s.flags,t&65536?(s.flags=t&-65537|128,s):null;case 3:return To(),rt(Mn),rt(sn),hd(),t=s.flags,(t&65536)!==0&&(t&128)===0?(s.flags=t&-65537|128,s):null;case 5:return fd(s),null;case 13:if(rt(ut),t=s.memoizedState,t!==null&&t.dehydrated!==null){if(s.alternate===null)throw Error(n(340));bo()}return t=s.flags,t&65536?(s.flags=t&-65537|128,s):null;case 19:return rt(ut),null;case 4:return To(),null;case 10:return od(s.type._context),null;case 22:case 23:return $d(),null;case 24:return null;default:return null}}var Au=!1,ln=!1,xb=typeof WeakSet=="function"?WeakSet:Set,re=null;function Po(t,s){var a=t.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(f){gt(t,s,f)}else a.current=null}function Dd(t,s,a){try{a()}catch(f){gt(t,s,f)}}var I0=!1;function yb(t,s){if($f=nu,t=xg(),zf(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var f=a.getSelection&&a.getSelection();if(f&&f.rangeCount!==0){a=f.anchorNode;var h=f.anchorOffset,g=f.focusNode;f=f.focusOffset;try{a.nodeType,g.nodeType}catch{a=null;break e}var _=0,E=-1,F=-1,B=0,K=0,q=t,X=null;t:for(;;){for(var ie;q!==a||h!==0&&q.nodeType!==3||(E=_+h),q!==g||f!==0&&q.nodeType!==3||(F=_+f),q.nodeType===3&&(_+=q.nodeValue.length),(ie=q.firstChild)!==null;)X=q,q=ie;for(;;){if(q===t)break t;if(X===a&&++B===h&&(E=_),X===g&&++K===f&&(F=_),(ie=q.nextSibling)!==null)break;q=X,X=q.parentNode}q=ie}a=E===-1||F===-1?null:{start:E,end:F}}else a=null}a=a||{start:0,end:0}}else a=null;for(Yf={focusedElem:t,selectionRange:a},nu=!1,re=s;re!==null;)if(s=re,t=s.child,(s.subtreeFlags&1028)!==0&&t!==null)t.return=s,re=t;else for(;re!==null;){s=re;try{var ae=s.alternate;if((s.flags&1024)!==0)switch(s.tag){case 0:case 11:case 15:break;case 1:if(ae!==null){var ue=ae.memoizedProps,St=ae.memoizedState,A=s.stateNode,D=A.getSnapshotBeforeUpdate(s.elementType===s.type?ue:Oi(s.type,ue),St);A.__reactInternalSnapshotBeforeUpdate=D}break;case 3:var V=s.stateNode.containerInfo;V.nodeType===1?V.textContent="":V.nodeType===9&&V.documentElement&&V.removeChild(V.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(Z){gt(s,s.return,Z)}if(t=s.sibling,t!==null){t.return=s.return,re=t;break}re=s.return}return ae=I0,I0=!1,ae}function $a(t,s,a){var f=s.updateQueue;if(f=f!==null?f.lastEffect:null,f!==null){var h=f=f.next;do{if((h.tag&t)===t){var g=h.destroy;h.destroy=void 0,g!==void 0&&Dd(s,a,g)}h=h.next}while(h!==f)}}function zu(t,s){if(s=s.updateQueue,s=s!==null?s.lastEffect:null,s!==null){var a=s=s.next;do{if((a.tag&t)===t){var f=a.create;a.destroy=f()}a=a.next}while(a!==s)}}function Rd(t){var s=t.ref;if(s!==null){var a=t.stateNode;switch(t.tag){case 5:t=a;break;default:t=a}typeof s=="function"?s(t):s.current=t}}function V0(t){var s=t.alternate;s!==null&&(t.alternate=null,V0(s)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(s=t.stateNode,s!==null&&(delete s[er],delete s[Ra],delete s[qf],delete s[eb],delete s[tb])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function B0(t){return t.tag===5||t.tag===3||t.tag===4}function H0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||B0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Ld(t,s,a){var f=t.tag;if(f===5||f===6)t=t.stateNode,s?a.nodeType===8?a.parentNode.insertBefore(t,s):a.insertBefore(t,s):(a.nodeType===8?(s=a.parentNode,s.insertBefore(t,a)):(s=a,s.appendChild(t)),a=a._reactRootContainer,a!=null||s.onclick!==null||(s.onclick=pu));else if(f!==4&&(t=t.child,t!==null))for(Ld(t,s,a),t=t.sibling;t!==null;)Ld(t,s,a),t=t.sibling}function Ad(t,s,a){var f=t.tag;if(f===5||f===6)t=t.stateNode,s?a.insertBefore(t,s):a.appendChild(t);else if(f!==4&&(t=t.child,t!==null))for(Ad(t,s,a),t=t.sibling;t!==null;)Ad(t,s,a),t=t.sibling}var qt=null,Ii=!1;function Xr(t,s,a){for(a=a.child;a!==null;)W0(t,s,a),a=a.sibling}function W0(t,s,a){if(xn&&typeof xn.onCommitFiberUnmount=="function")try{xn.onCommitFiberUnmount(Zi,a)}catch{}switch(a.tag){case 5:ln||Po(a,s);case 6:var f=qt,h=Ii;qt=null,Xr(t,s,a),qt=f,Ii=h,qt!==null&&(Ii?(t=qt,a=a.stateNode,t.nodeType===8?t.parentNode.removeChild(a):t.removeChild(a)):qt.removeChild(a.stateNode));break;case 18:qt!==null&&(Ii?(t=qt,a=a.stateNode,t.nodeType===8?Gf(t.parentNode,a):t.nodeType===1&&Gf(t,a),Sa(t)):Gf(qt,a.stateNode));break;case 4:f=qt,h=Ii,qt=a.stateNode.containerInfo,Ii=!0,Xr(t,s,a),qt=f,Ii=h;break;case 0:case 11:case 14:case 15:if(!ln&&(f=a.updateQueue,f!==null&&(f=f.lastEffect,f!==null))){h=f=f.next;do{var g=h,_=g.destroy;g=g.tag,_!==void 0&&((g&2)!==0||(g&4)!==0)&&Dd(a,s,_),h=h.next}while(h!==f)}Xr(t,s,a);break;case 1:if(!ln&&(Po(a,s),f=a.stateNode,typeof f.componentWillUnmount=="function"))try{f.props=a.memoizedProps,f.state=a.memoizedState,f.componentWillUnmount()}catch(E){gt(a,s,E)}Xr(t,s,a);break;case 21:Xr(t,s,a);break;case 22:a.mode&1?(ln=(f=ln)||a.memoizedState!==null,Xr(t,s,a),ln=f):Xr(t,s,a);break;default:Xr(t,s,a)}}function U0(t){var s=t.updateQueue;if(s!==null){t.updateQueue=null;var a=t.stateNode;a===null&&(a=t.stateNode=new xb),s.forEach(function(f){var h=Cb.bind(null,t,f);a.has(f)||(a.add(f),f.then(h,h))})}}function Vi(t,s){var a=s.deletions;if(a!==null)for(var f=0;f<a.length;f++){var h=a[f];try{var g=t,_=s,E=_;e:for(;E!==null;){switch(E.tag){case 5:qt=E.stateNode,Ii=!1;break e;case 3:qt=E.stateNode.containerInfo,Ii=!0;break e;case 4:qt=E.stateNode.containerInfo,Ii=!0;break e}E=E.return}if(qt===null)throw Error(n(160));W0(g,_,h),qt=null,Ii=!1;var F=h.alternate;F!==null&&(F.return=null),h.return=null}catch(B){gt(h,s,B)}}if(s.subtreeFlags&12854)for(s=s.child;s!==null;)$0(s,t),s=s.sibling}function $0(t,s){var a=t.alternate,f=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Vi(s,t),ir(t),f&4){try{$a(3,t,t.return),zu(3,t)}catch(ue){gt(t,t.return,ue)}try{$a(5,t,t.return)}catch(ue){gt(t,t.return,ue)}}break;case 1:Vi(s,t),ir(t),f&512&&a!==null&&Po(a,a.return);break;case 5:if(Vi(s,t),ir(t),f&512&&a!==null&&Po(a,a.return),t.flags&32){var h=t.stateNode;try{mn(h,"")}catch(ue){gt(t,t.return,ue)}}if(f&4&&(h=t.stateNode,h!=null)){var g=t.memoizedProps,_=a!==null?a.memoizedProps:g,E=t.type,F=t.updateQueue;if(t.updateQueue=null,F!==null)try{E==="input"&&g.type==="radio"&&g.name!=null&&tn(h,g),hi(E,_);var B=hi(E,g);for(_=0;_<F.length;_+=2){var K=F[_],q=F[_+1];K==="style"?di(h,q):K==="dangerouslySetInnerHTML"?pn(h,q):K==="children"?mn(h,q):N(h,K,q,B)}switch(E){case"input":W(h,g);break;case"textarea":Gi(h,g);break;case"select":var X=h._wrapperState.wasMultiple;h._wrapperState.wasMultiple=!!g.multiple;var ie=g.value;ie!=null?$e(h,!!g.multiple,ie,!1):X!==!!g.multiple&&(g.defaultValue!=null?$e(h,!!g.multiple,g.defaultValue,!0):$e(h,!!g.multiple,g.multiple?[]:"",!1))}h[Ra]=g}catch(ue){gt(t,t.return,ue)}}break;case 6:if(Vi(s,t),ir(t),f&4){if(t.stateNode===null)throw Error(n(162));h=t.stateNode,g=t.memoizedProps;try{h.nodeValue=g}catch(ue){gt(t,t.return,ue)}}break;case 3:if(Vi(s,t),ir(t),f&4&&a!==null&&a.memoizedState.isDehydrated)try{Sa(s.containerInfo)}catch(ue){gt(t,t.return,ue)}break;case 4:Vi(s,t),ir(t);break;case 13:Vi(s,t),ir(t),h=t.child,h.flags&8192&&(g=h.memoizedState!==null,h.stateNode.isHidden=g,!g||h.alternate!==null&&h.alternate.memoizedState!==null||(Id=Ae())),f&4&&U0(t);break;case 22:if(K=a!==null&&a.memoizedState!==null,t.mode&1?(ln=(B=ln)||K,Vi(s,t),ln=B):Vi(s,t),ir(t),f&8192){if(B=t.memoizedState!==null,(t.stateNode.isHidden=B)&&!K&&(t.mode&1)!==0)for(re=t,K=t.child;K!==null;){for(q=re=K;re!==null;){switch(X=re,ie=X.child,X.tag){case 0:case 11:case 14:case 15:$a(4,X,X.return);break;case 1:Po(X,X.return);var ae=X.stateNode;if(typeof ae.componentWillUnmount=="function"){f=X,a=X.return;try{s=f,ae.props=s.memoizedProps,ae.state=s.memoizedState,ae.componentWillUnmount()}catch(ue){gt(f,a,ue)}}break;case 5:Po(X,X.return);break;case 22:if(X.memoizedState!==null){K0(q);continue}}ie!==null?(ie.return=X,re=ie):K0(q)}K=K.sibling}e:for(K=null,q=t;;){if(q.tag===5){if(K===null){K=q;try{h=q.stateNode,B?(g=h.style,typeof g.setProperty=="function"?g.setProperty("display","none","important"):g.display="none"):(E=q.stateNode,F=q.memoizedProps.style,_=F!=null&&F.hasOwnProperty("display")?F.display:null,E.style.display=ws("display",_))}catch(ue){gt(t,t.return,ue)}}}else if(q.tag===6){if(K===null)try{q.stateNode.nodeValue=B?"":q.memoizedProps}catch(ue){gt(t,t.return,ue)}}else if((q.tag!==22&&q.tag!==23||q.memoizedState===null||q===t)&&q.child!==null){q.child.return=q,q=q.child;continue}if(q===t)break e;for(;q.sibling===null;){if(q.return===null||q.return===t)break e;K===q&&(K=null),q=q.return}K===q&&(K=null),q.sibling.return=q.return,q=q.sibling}}break;case 19:Vi(s,t),ir(t),f&4&&U0(t);break;case 21:break;default:Vi(s,t),ir(t)}}function ir(t){var s=t.flags;if(s&2){try{e:{for(var a=t.return;a!==null;){if(B0(a)){var f=a;break e}a=a.return}throw Error(n(160))}switch(f.tag){case 5:var h=f.stateNode;f.flags&32&&(mn(h,""),f.flags&=-33);var g=H0(t);Ad(t,g,h);break;case 3:case 4:var _=f.stateNode.containerInfo,E=H0(t);Ld(t,E,_);break;default:throw Error(n(161))}}catch(F){gt(t,t.return,F)}t.flags&=-3}s&4096&&(t.flags&=-4097)}function vb(t,s,a){re=t,Y0(t)}function Y0(t,s,a){for(var f=(t.mode&1)!==0;re!==null;){var h=re,g=h.child;if(h.tag===22&&f){var _=h.memoizedState!==null||Au;if(!_){var E=h.alternate,F=E!==null&&E.memoizedState!==null||ln;E=Au;var B=ln;if(Au=_,(ln=F)&&!B)for(re=h;re!==null;)_=re,F=_.child,_.tag===22&&_.memoizedState!==null?G0(h):F!==null?(F.return=_,re=F):G0(h);for(;g!==null;)re=g,Y0(g),g=g.sibling;re=h,Au=E,ln=B}X0(t)}else(h.subtreeFlags&8772)!==0&&g!==null?(g.return=h,re=g):X0(t)}}function X0(t){for(;re!==null;){var s=re;if((s.flags&8772)!==0){var a=s.alternate;try{if((s.flags&8772)!==0)switch(s.tag){case 0:case 11:case 15:ln||zu(5,s);break;case 1:var f=s.stateNode;if(s.flags&4&&!ln)if(a===null)f.componentDidMount();else{var h=s.elementType===s.type?a.memoizedProps:Oi(s.type,a.memoizedProps);f.componentDidUpdate(h,a.memoizedState,f.__reactInternalSnapshotBeforeUpdate)}var g=s.updateQueue;g!==null&&Kg(s,g,f);break;case 3:var _=s.updateQueue;if(_!==null){if(a=null,s.child!==null)switch(s.child.tag){case 5:a=s.child.stateNode;break;case 1:a=s.child.stateNode}Kg(s,_,a)}break;case 5:var E=s.stateNode;if(a===null&&s.flags&4){a=E;var F=s.memoizedProps;switch(s.type){case"button":case"input":case"select":case"textarea":F.autoFocus&&a.focus();break;case"img":F.src&&(a.src=F.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(s.memoizedState===null){var B=s.alternate;if(B!==null){var K=B.memoizedState;if(K!==null){var q=K.dehydrated;q!==null&&Sa(q)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}ln||s.flags&512&&Rd(s)}catch(X){gt(s,s.return,X)}}if(s===t){re=null;break}if(a=s.sibling,a!==null){a.return=s.return,re=a;break}re=s.return}}function K0(t){for(;re!==null;){var s=re;if(s===t){re=null;break}var a=s.sibling;if(a!==null){a.return=s.return,re=a;break}re=s.return}}function G0(t){for(;re!==null;){var s=re;try{switch(s.tag){case 0:case 11:case 15:var a=s.return;try{zu(4,s)}catch(F){gt(s,a,F)}break;case 1:var f=s.stateNode;if(typeof f.componentDidMount=="function"){var h=s.return;try{f.componentDidMount()}catch(F){gt(s,h,F)}}var g=s.return;try{Rd(s)}catch(F){gt(s,g,F)}break;case 5:var _=s.return;try{Rd(s)}catch(F){gt(s,_,F)}}}catch(F){gt(s,s.return,F)}if(s===t){re=null;break}var E=s.sibling;if(E!==null){E.return=s.return,re=E;break}re=s.return}}var wb=Math.ceil,Ou=P.ReactCurrentDispatcher,zd=P.ReactCurrentOwner,vi=P.ReactCurrentBatchConfig,Be=0,Wt=null,Pt=null,Qt=0,ei=0,jo=Hr(0),Rt=0,Ya=null,Ns=0,Iu=0,Od=0,Xa=null,Ln=null,Id=0,No=1/0,Sr=null,Vu=!1,Vd=null,Kr=null,Bu=!1,Gr=null,Hu=0,Ka=0,Bd=null,Wu=-1,Uu=0;function vn(){return(Be&6)!==0?Ae():Wu!==-1?Wu:Wu=Ae()}function qr(t){return(t.mode&1)===0?1:(Be&2)!==0&&Qt!==0?Qt&-Qt:ib.transition!==null?(Uu===0&&(Uu=Hm()),Uu):(t=Ye,t!==0||(t=window.event,t=t===void 0?16:Qm(t.type)),t)}function Bi(t,s,a,f){if(50<Ka)throw Ka=0,Bd=null,Error(n(185));ya(t,a,f),((Be&2)===0||t!==Wt)&&(t===Wt&&((Be&2)===0&&(Iu|=a),Rt===4&&Qr(t,Qt)),An(t,f),a===1&&Be===0&&(s.mode&1)===0&&(No=Ae()+500,yu&&Ur()))}function An(t,s){var a=t.callbackNode;i2(t,s);var f=Jl(t,t===Wt?Qt:0);if(f===0)a!==null&&Mt(a),t.callbackNode=null,t.callbackPriority=0;else if(s=f&-f,t.callbackPriority!==s){if(a!=null&&Mt(a),s===1)t.tag===0?nb(Q0.bind(null,t)):Ag(Q0.bind(null,t)),Z2(function(){(Be&6)===0&&Ur()}),a=null;else{switch(Wm(f)){case 1:a=Fn;break;case 4:a=lo;break;case 16:a=_s;break;case 536870912:a=qn;break;default:a=_s}a=sx(a,q0.bind(null,t))}t.callbackPriority=s,t.callbackNode=a}}function q0(t,s){if(Wu=-1,Uu=0,(Be&6)!==0)throw Error(n(327));var a=t.callbackNode;if(Fo()&&t.callbackNode!==a)return null;var f=Jl(t,t===Wt?Qt:0);if(f===0)return null;if((f&30)!==0||(f&t.expiredLanes)!==0||s)s=$u(t,f);else{s=f;var h=Be;Be|=2;var g=J0();(Wt!==t||Qt!==s)&&(Sr=null,No=Ae()+500,Ms(t,s));do try{Sb();break}catch(E){Z0(t,E)}while(!0);sd(),Ou.current=g,Be=h,Pt!==null?s=0:(Wt=null,Qt=0,s=Rt)}if(s!==0){if(s===2&&(h=_f(t),h!==0&&(f=h,s=Hd(t,h))),s===1)throw a=Ya,Ms(t,0),Qr(t,f),An(t,Ae()),a;if(s===6)Qr(t,f);else{if(h=t.current.alternate,(f&30)===0&&!_b(h)&&(s=$u(t,f),s===2&&(g=_f(t),g!==0&&(f=g,s=Hd(t,g))),s===1))throw a=Ya,Ms(t,0),Qr(t,f),An(t,Ae()),a;switch(t.finishedWork=h,t.finishedLanes=f,s){case 0:case 1:throw Error(n(345));case 2:Ds(t,Ln,Sr);break;case 3:if(Qr(t,f),(f&130023424)===f&&(s=Id+500-Ae(),10<s)){if(Jl(t,0)!==0)break;if(h=t.suspendedLanes,(h&f)!==f){vn(),t.pingedLanes|=t.suspendedLanes&h;break}t.timeoutHandle=Kf(Ds.bind(null,t,Ln,Sr),s);break}Ds(t,Ln,Sr);break;case 4:if(Qr(t,f),(f&4194240)===f)break;for(s=t.eventTimes,h=-1;0<f;){var _=31-Li(f);g=1<<_,_=s[_],_>h&&(h=_),f&=~g}if(f=h,f=Ae()-f,f=(120>f?120:480>f?480:1080>f?1080:1920>f?1920:3e3>f?3e3:4320>f?4320:1960*wb(f/1960))-f,10<f){t.timeoutHandle=Kf(Ds.bind(null,t,Ln,Sr),f);break}Ds(t,Ln,Sr);break;case 5:Ds(t,Ln,Sr);break;default:throw Error(n(329))}}}return An(t,Ae()),t.callbackNode===a?q0.bind(null,t):null}function Hd(t,s){var a=Xa;return t.current.memoizedState.isDehydrated&&(Ms(t,s).flags|=256),t=$u(t,s),t!==2&&(s=Ln,Ln=a,s!==null&&Wd(s)),t}function Wd(t){Ln===null?Ln=t:Ln.push.apply(Ln,t)}function _b(t){for(var s=t;;){if(s.flags&16384){var a=s.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var f=0;f<a.length;f++){var h=a[f],g=h.getSnapshot;h=h.value;try{if(!Ai(g(),h))return!1}catch{return!1}}}if(a=s.child,s.subtreeFlags&16384&&a!==null)a.return=s,s=a;else{if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function Qr(t,s){for(s&=~Od,s&=~Iu,t.suspendedLanes|=s,t.pingedLanes&=~s,t=t.expirationTimes;0<s;){var a=31-Li(s),f=1<<a;t[a]=-1,s&=~f}}function Q0(t){if((Be&6)!==0)throw Error(n(327));Fo();var s=Jl(t,0);if((s&1)===0)return An(t,Ae()),null;var a=$u(t,s);if(t.tag!==0&&a===2){var f=_f(t);f!==0&&(s=f,a=Hd(t,f))}if(a===1)throw a=Ya,Ms(t,0),Qr(t,s),An(t,Ae()),a;if(a===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=s,Ds(t,Ln,Sr),An(t,Ae()),null}function Ud(t,s){var a=Be;Be|=1;try{return t(s)}finally{Be=a,Be===0&&(No=Ae()+500,yu&&Ur())}}function Fs(t){Gr!==null&&Gr.tag===0&&(Be&6)===0&&Fo();var s=Be;Be|=1;var a=vi.transition,f=Ye;try{if(vi.transition=null,Ye=1,t)return t()}finally{Ye=f,vi.transition=a,Be=s,(Be&6)===0&&Ur()}}function $d(){ei=jo.current,rt(jo)}function Ms(t,s){t.finishedWork=null,t.finishedLanes=0;var a=t.timeoutHandle;if(a!==-1&&(t.timeoutHandle=-1,Q2(a)),Pt!==null)for(a=Pt.return;a!==null;){var f=a;switch(ed(f),f.tag){case 1:f=f.type.childContextTypes,f!=null&&gu();break;case 3:To(),rt(Mn),rt(sn),hd();break;case 5:fd(f);break;case 4:To();break;case 13:rt(ut);break;case 19:rt(ut);break;case 10:od(f.type._context);break;case 22:case 23:$d()}a=a.return}if(Wt=t,Pt=t=Zr(t.current,null),Qt=ei=s,Rt=0,Ya=null,Od=Iu=Ns=0,Ln=Xa=null,Cs!==null){for(s=0;s<Cs.length;s++)if(a=Cs[s],f=a.interleaved,f!==null){a.interleaved=null;var h=f.next,g=a.pending;if(g!==null){var _=g.next;g.next=h,f.next=_}a.pending=f}Cs=null}return t}function Z0(t,s){do{var a=Pt;try{if(sd(),Pu.current=Mu,ju){for(var f=ct.memoizedState;f!==null;){var h=f.queue;h!==null&&(h.pending=null),f=f.next}ju=!1}if(js=0,Ht=Dt=ct=null,Va=!1,Ba=0,zd.current=null,a===null||a.return===null){Rt=1,Ya=s,Pt=null;break}e:{var g=t,_=a.return,E=a,F=s;if(s=Qt,E.flags|=32768,F!==null&&typeof F=="object"&&typeof F.then=="function"){var B=F,K=E,q=K.tag;if((K.mode&1)===0&&(q===0||q===11||q===15)){var X=K.alternate;X?(K.updateQueue=X.updateQueue,K.memoizedState=X.memoizedState,K.lanes=X.lanes):(K.updateQueue=null,K.memoizedState=null)}var ie=S0(_);if(ie!==null){ie.flags&=-257,k0(ie,_,E,g,s),ie.mode&1&&b0(g,B,s),s=ie,F=B;var ae=s.updateQueue;if(ae===null){var ue=new Set;ue.add(F),s.updateQueue=ue}else ae.add(F);break e}else{if((s&1)===0){b0(g,B,s),Yd();break e}F=Error(n(426))}}else if(ot&&E.mode&1){var St=S0(_);if(St!==null){(St.flags&65536)===0&&(St.flags|=256),k0(St,_,E,g,s),id(Co(F,E));break e}}g=F=Co(F,E),Rt!==4&&(Rt=2),Xa===null?Xa=[g]:Xa.push(g),g=_;do{switch(g.tag){case 3:g.flags|=65536,s&=-s,g.lanes|=s;var A=w0(g,F,s);Xg(g,A);break e;case 1:E=F;var D=g.type,V=g.stateNode;if((g.flags&128)===0&&(typeof D.getDerivedStateFromError=="function"||V!==null&&typeof V.componentDidCatch=="function"&&(Kr===null||!Kr.has(V)))){g.flags|=65536,s&=-s,g.lanes|=s;var Z=_0(g,E,s);Xg(g,Z);break e}}g=g.return}while(g!==null)}tx(a)}catch(de){s=de,Pt===a&&a!==null&&(Pt=a=a.return);continue}break}while(!0)}function J0(){var t=Ou.current;return Ou.current=Mu,t===null?Mu:t}function Yd(){(Rt===0||Rt===3||Rt===2)&&(Rt=4),Wt===null||(Ns&268435455)===0&&(Iu&268435455)===0||Qr(Wt,Qt)}function $u(t,s){var a=Be;Be|=2;var f=J0();(Wt!==t||Qt!==s)&&(Sr=null,Ms(t,s));do try{bb();break}catch(h){Z0(t,h)}while(!0);if(sd(),Be=a,Ou.current=f,Pt!==null)throw Error(n(261));return Wt=null,Qt=0,Rt}function bb(){for(;Pt!==null;)ex(Pt)}function Sb(){for(;Pt!==null&&!mr();)ex(Pt)}function ex(t){var s=rx(t.alternate,t,ei);t.memoizedProps=t.pendingProps,s===null?tx(t):Pt=s,zd.current=null}function tx(t){var s=t;do{var a=s.alternate;if(t=s.return,(s.flags&32768)===0){if(a=mb(a,s,ei),a!==null){Pt=a;return}}else{if(a=gb(a,s),a!==null){a.flags&=32767,Pt=a;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Rt=6,Pt=null;return}}if(s=s.sibling,s!==null){Pt=s;return}Pt=s=t}while(s!==null);Rt===0&&(Rt=5)}function Ds(t,s,a){var f=Ye,h=vi.transition;try{vi.transition=null,Ye=1,kb(t,s,a,f)}finally{vi.transition=h,Ye=f}return null}function kb(t,s,a,f){do Fo();while(Gr!==null);if((Be&6)!==0)throw Error(n(327));a=t.finishedWork;var h=t.finishedLanes;if(a===null)return null;if(t.finishedWork=null,t.finishedLanes=0,a===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var g=a.lanes|a.childLanes;if(r2(t,g),t===Wt&&(Pt=Wt=null,Qt=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Bu||(Bu=!0,sx(_s,function(){return Fo(),null})),g=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||g){g=vi.transition,vi.transition=null;var _=Ye;Ye=1;var E=Be;Be|=4,zd.current=null,yb(t,a),$0(a,t),U2(Yf),nu=!!$f,Yf=$f=null,t.current=a,vb(a),ao(),Be=E,Ye=_,vi.transition=g}else t.current=a;if(Bu&&(Bu=!1,Gr=t,Hu=h),g=t.pendingLanes,g===0&&(Kr=null),Ji(a.stateNode),An(t,Ae()),s!==null)for(f=t.onRecoverableError,a=0;a<s.length;a++)h=s[a],f(h.value,{componentStack:h.stack,digest:h.digest});if(Vu)throw Vu=!1,t=Vd,Vd=null,t;return(Hu&1)!==0&&t.tag!==0&&Fo(),g=t.pendingLanes,(g&1)!==0?t===Bd?Ka++:(Ka=0,Bd=t):Ka=0,Ur(),null}function Fo(){if(Gr!==null){var t=Wm(Hu),s=vi.transition,a=Ye;try{if(vi.transition=null,Ye=16>t?16:t,Gr===null)var f=!1;else{if(t=Gr,Gr=null,Hu=0,(Be&6)!==0)throw Error(n(331));var h=Be;for(Be|=4,re=t.current;re!==null;){var g=re,_=g.child;if((re.flags&16)!==0){var E=g.deletions;if(E!==null){for(var F=0;F<E.length;F++){var B=E[F];for(re=B;re!==null;){var K=re;switch(K.tag){case 0:case 11:case 15:$a(8,K,g)}var q=K.child;if(q!==null)q.return=K,re=q;else for(;re!==null;){K=re;var X=K.sibling,ie=K.return;if(V0(K),K===B){re=null;break}if(X!==null){X.return=ie,re=X;break}re=ie}}}var ae=g.alternate;if(ae!==null){var ue=ae.child;if(ue!==null){ae.child=null;do{var St=ue.sibling;ue.sibling=null,ue=St}while(ue!==null)}}re=g}}if((g.subtreeFlags&2064)!==0&&_!==null)_.return=g,re=_;else e:for(;re!==null;){if(g=re,(g.flags&2048)!==0)switch(g.tag){case 0:case 11:case 15:$a(9,g,g.return)}var A=g.sibling;if(A!==null){A.return=g.return,re=A;break e}re=g.return}}var D=t.current;for(re=D;re!==null;){_=re;var V=_.child;if((_.subtreeFlags&2064)!==0&&V!==null)V.return=_,re=V;else e:for(_=D;re!==null;){if(E=re,(E.flags&2048)!==0)try{switch(E.tag){case 0:case 11:case 15:zu(9,E)}}catch(de){gt(E,E.return,de)}if(E===_){re=null;break e}var Z=E.sibling;if(Z!==null){Z.return=E.return,re=Z;break e}re=E.return}}if(Be=h,Ur(),xn&&typeof xn.onPostCommitFiberRoot=="function")try{xn.onPostCommitFiberRoot(Zi,t)}catch{}f=!0}return f}finally{Ye=a,vi.transition=s}}return!1}function nx(t,s,a){s=Co(a,s),s=w0(t,s,1),t=Yr(t,s,1),s=vn(),t!==null&&(ya(t,1,s),An(t,s))}function gt(t,s,a){if(t.tag===3)nx(t,t,a);else for(;s!==null;){if(s.tag===3){nx(s,t,a);break}else if(s.tag===1){var f=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof f.componentDidCatch=="function"&&(Kr===null||!Kr.has(f))){t=Co(a,t),t=_0(s,t,1),s=Yr(s,t,1),t=vn(),s!==null&&(ya(s,1,t),An(s,t));break}}s=s.return}}function Eb(t,s,a){var f=t.pingCache;f!==null&&f.delete(s),s=vn(),t.pingedLanes|=t.suspendedLanes&a,Wt===t&&(Qt&a)===a&&(Rt===4||Rt===3&&(Qt&130023424)===Qt&&500>Ae()-Id?Ms(t,0):Od|=a),An(t,s)}function ix(t,s){s===0&&((t.mode&1)===0?s=1:(s=Zl,Zl<<=1,(Zl&130023424)===0&&(Zl=4194304)));var a=vn();t=wr(t,s),t!==null&&(ya(t,s,a),An(t,a))}function Tb(t){var s=t.memoizedState,a=0;s!==null&&(a=s.retryLane),ix(t,a)}function Cb(t,s){var a=0;switch(t.tag){case 13:var f=t.stateNode,h=t.memoizedState;h!==null&&(a=h.retryLane);break;case 19:f=t.stateNode;break;default:throw Error(n(314))}f!==null&&f.delete(s),ix(t,a)}var rx;rx=function(t,s,a){if(t!==null)if(t.memoizedProps!==s.pendingProps||Mn.current)Rn=!0;else{if((t.lanes&a)===0&&(s.flags&128)===0)return Rn=!1,pb(t,s,a);Rn=(t.flags&131072)!==0}else Rn=!1,ot&&(s.flags&1048576)!==0&&zg(s,wu,s.index);switch(s.lanes=0,s.tag){case 2:var f=s.type;Lu(t,s),t=s.pendingProps;var h=vo(s,sn.current);Eo(s,a),h=gd(null,s,f,t,h,a);var g=xd();return s.flags|=1,typeof h=="object"&&h!==null&&typeof h.render=="function"&&h.$$typeof===void 0?(s.tag=1,s.memoizedState=null,s.updateQueue=null,Dn(f)?(g=!0,xu(s)):g=!1,s.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,ud(s),h.updater=Du,s.stateNode=h,h._reactInternals=s,Sd(s,f,t,a),s=Cd(null,s,f,!0,g,a)):(s.tag=0,ot&&g&&Jf(s),yn(null,s,h,a),s=s.child),s;case 16:f=s.elementType;e:{switch(Lu(t,s),t=s.pendingProps,h=f._init,f=h(f._payload),s.type=f,h=s.tag=jb(f),t=Oi(f,t),h){case 0:s=Td(null,s,f,t,a);break e;case 1:s=N0(null,s,f,t,a);break e;case 11:s=E0(null,s,f,t,a);break e;case 14:s=T0(null,s,f,Oi(f.type,t),a);break e}throw Error(n(306,f,""))}return s;case 0:return f=s.type,h=s.pendingProps,h=s.elementType===f?h:Oi(f,h),Td(t,s,f,h,a);case 1:return f=s.type,h=s.pendingProps,h=s.elementType===f?h:Oi(f,h),N0(t,s,f,h,a);case 3:e:{if(F0(s),t===null)throw Error(n(387));f=s.pendingProps,g=s.memoizedState,h=g.element,Yg(t,s),Tu(s,f,null,a);var _=s.memoizedState;if(f=_.element,g.isDehydrated)if(g={element:f,isDehydrated:!1,cache:_.cache,pendingSuspenseBoundaries:_.pendingSuspenseBoundaries,transitions:_.transitions},s.updateQueue.baseState=g,s.memoizedState=g,s.flags&256){h=Co(Error(n(423)),s),s=M0(t,s,f,a,h);break e}else if(f!==h){h=Co(Error(n(424)),s),s=M0(t,s,f,a,h);break e}else for(Jn=Br(s.stateNode.containerInfo.firstChild),Zn=s,ot=!0,zi=null,a=Ug(s,null,f,a),s.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(bo(),f===h){s=br(t,s,a);break e}yn(t,s,f,a)}s=s.child}return s;case 5:return Gg(s),t===null&&nd(s),f=s.type,h=s.pendingProps,g=t!==null?t.memoizedProps:null,_=h.children,Xf(f,h)?_=null:g!==null&&Xf(f,g)&&(s.flags|=32),j0(t,s),yn(t,s,_,a),s.child;case 6:return t===null&&nd(s),null;case 13:return D0(t,s,a);case 4:return cd(s,s.stateNode.containerInfo),f=s.pendingProps,t===null?s.child=So(s,null,f,a):yn(t,s,f,a),s.child;case 11:return f=s.type,h=s.pendingProps,h=s.elementType===f?h:Oi(f,h),E0(t,s,f,h,a);case 7:return yn(t,s,s.pendingProps,a),s.child;case 8:return yn(t,s,s.pendingProps.children,a),s.child;case 12:return yn(t,s,s.pendingProps.children,a),s.child;case 10:e:{if(f=s.type._context,h=s.pendingProps,g=s.memoizedProps,_=h.value,Je(Su,f._currentValue),f._currentValue=_,g!==null)if(Ai(g.value,_)){if(g.children===h.children&&!Mn.current){s=br(t,s,a);break e}}else for(g=s.child,g!==null&&(g.return=s);g!==null;){var E=g.dependencies;if(E!==null){_=g.child;for(var F=E.firstContext;F!==null;){if(F.context===f){if(g.tag===1){F=_r(-1,a&-a),F.tag=2;var B=g.updateQueue;if(B!==null){B=B.shared;var K=B.pending;K===null?F.next=F:(F.next=K.next,K.next=F),B.pending=F}}g.lanes|=a,F=g.alternate,F!==null&&(F.lanes|=a),ad(g.return,a,s),E.lanes|=a;break}F=F.next}}else if(g.tag===10)_=g.type===s.type?null:g.child;else if(g.tag===18){if(_=g.return,_===null)throw Error(n(341));_.lanes|=a,E=_.alternate,E!==null&&(E.lanes|=a),ad(_,a,s),_=g.sibling}else _=g.child;if(_!==null)_.return=g;else for(_=g;_!==null;){if(_===s){_=null;break}if(g=_.sibling,g!==null){g.return=_.return,_=g;break}_=_.return}g=_}yn(t,s,h.children,a),s=s.child}return s;case 9:return h=s.type,f=s.pendingProps.children,Eo(s,a),h=xi(h),f=f(h),s.flags|=1,yn(t,s,f,a),s.child;case 14:return f=s.type,h=Oi(f,s.pendingProps),h=Oi(f.type,h),T0(t,s,f,h,a);case 15:return C0(t,s,s.type,s.pendingProps,a);case 17:return f=s.type,h=s.pendingProps,h=s.elementType===f?h:Oi(f,h),Lu(t,s),s.tag=1,Dn(f)?(t=!0,xu(s)):t=!1,Eo(s,a),y0(s,f,h),Sd(s,f,h,a),Cd(null,s,f,!0,t,a);case 19:return L0(t,s,a);case 22:return P0(t,s,a)}throw Error(n(156,s.tag))};function sx(t,s){return Ct(t,s)}function Pb(t,s,a,f){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=f,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function wi(t,s,a,f){return new Pb(t,s,a,f)}function Xd(t){return t=t.prototype,!(!t||!t.isReactComponent)}function jb(t){if(typeof t=="function")return Xd(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Y)return 11;if(t===pe)return 14}return 2}function Zr(t,s){var a=t.alternate;return a===null?(a=wi(t.tag,s,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=s,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&14680064,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,s=t.dependencies,a.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a}function Yu(t,s,a,f,h,g){var _=2;if(f=t,typeof t=="function")Xd(t)&&(_=1);else if(typeof t=="string")_=5;else e:switch(t){case R:return Rs(a.children,h,g,s);case I:_=8,h|=8;break;case H:return t=wi(12,a,s,h|2),t.elementType=H,t.lanes=g,t;case he:return t=wi(13,a,s,h),t.elementType=he,t.lanes=g,t;case se:return t=wi(19,a,s,h),t.elementType=se,t.lanes=g,t;case te:return Xu(a,h,g,s);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case z:_=10;break e;case J:_=9;break e;case Y:_=11;break e;case pe:_=14;break e;case ce:_=16,f=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return s=wi(_,a,s,h),s.elementType=t,s.type=f,s.lanes=g,s}function Rs(t,s,a,f){return t=wi(7,t,f,s),t.lanes=a,t}function Xu(t,s,a,f){return t=wi(22,t,f,s),t.elementType=te,t.lanes=a,t.stateNode={isHidden:!1},t}function Kd(t,s,a){return t=wi(6,t,null,s),t.lanes=a,t}function Gd(t,s,a){return s=wi(4,t.children!==null?t.children:[],t.key,s),s.lanes=a,s.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},s}function Nb(t,s,a,f,h){this.tag=s,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=bf(0),this.expirationTimes=bf(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bf(0),this.identifierPrefix=f,this.onRecoverableError=h,this.mutableSourceEagerHydrationData=null}function qd(t,s,a,f,h,g,_,E,F){return t=new Nb(t,s,a,E,F),s===1?(s=1,g===!0&&(s|=8)):s=0,g=wi(3,null,null,s),t.current=g,g.stateNode=t,g.memoizedState={element:f,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},ud(g),t}function Fb(t,s,a){var f=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:O,key:f==null?null:""+f,children:t,containerInfo:s,implementation:a}}function ox(t){if(!t)return Wr;t=t._reactInternals;e:{if(Ie(t)!==t||t.tag!==1)throw Error(n(170));var s=t;do{switch(s.tag){case 3:s=s.stateNode.context;break e;case 1:if(Dn(s.type)){s=s.stateNode.__reactInternalMemoizedMergedChildContext;break e}}s=s.return}while(s!==null);throw Error(n(171))}if(t.tag===1){var a=t.type;if(Dn(a))return Rg(t,a,s)}return s}function ax(t,s,a,f,h,g,_,E,F){return t=qd(a,f,!0,t,h,g,_,E,F),t.context=ox(null),a=t.current,f=vn(),h=qr(a),g=_r(f,h),g.callback=s??null,Yr(a,g,h),t.current.lanes=h,ya(t,h,f),An(t,f),t}function Ku(t,s,a,f){var h=s.current,g=vn(),_=qr(h);return a=ox(a),s.context===null?s.context=a:s.pendingContext=a,s=_r(g,_),s.payload={element:t},f=f===void 0?null:f,f!==null&&(s.callback=f),t=Yr(h,s,_),t!==null&&(Bi(t,h,_,g),Eu(t,h,_)),_}function Gu(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function lx(t,s){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<s?a:s}}function Qd(t,s){lx(t,s),(t=t.alternate)&&lx(t,s)}function Mb(){return null}var ux=typeof reportError=="function"?reportError:function(t){console.error(t)};function Zd(t){this._internalRoot=t}qu.prototype.render=Zd.prototype.render=function(t){var s=this._internalRoot;if(s===null)throw Error(n(409));Ku(t,s,null,null)},qu.prototype.unmount=Zd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var s=t.containerInfo;Fs(function(){Ku(null,t,null,null)}),s[gr]=null}};function qu(t){this._internalRoot=t}qu.prototype.unstable_scheduleHydration=function(t){if(t){var s=Ym();t={blockedOn:null,target:t,priority:s};for(var a=0;a<Or.length&&s!==0&&s<Or[a].priority;a++);Or.splice(a,0,t),a===0&&Gm(t)}};function Jd(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Qu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function cx(){}function Db(t,s,a,f,h){if(h){if(typeof f=="function"){var g=f;f=function(){var B=Gu(_);g.call(B)}}var _=ax(s,f,t,0,null,!1,!1,"",cx);return t._reactRootContainer=_,t[gr]=_.current,Ma(t.nodeType===8?t.parentNode:t),Fs(),_}for(;h=t.lastChild;)t.removeChild(h);if(typeof f=="function"){var E=f;f=function(){var B=Gu(F);E.call(B)}}var F=qd(t,0,!1,null,null,!1,!1,"",cx);return t._reactRootContainer=F,t[gr]=F.current,Ma(t.nodeType===8?t.parentNode:t),Fs(function(){Ku(s,F,a,f)}),F}function Zu(t,s,a,f,h){var g=a._reactRootContainer;if(g){var _=g;if(typeof h=="function"){var E=h;h=function(){var F=Gu(_);E.call(F)}}Ku(s,_,t,h)}else _=Db(a,s,t,h,f);return Gu(_)}Um=function(t){switch(t.tag){case 3:var s=t.stateNode;if(s.current.memoizedState.isDehydrated){var a=xa(s.pendingLanes);a!==0&&(Sf(s,a|1),An(s,Ae()),(Be&6)===0&&(No=Ae()+500,Ur()))}break;case 13:Fs(function(){var f=wr(t,1);if(f!==null){var h=vn();Bi(f,t,1,h)}}),Qd(t,1)}},kf=function(t){if(t.tag===13){var s=wr(t,134217728);if(s!==null){var a=vn();Bi(s,t,134217728,a)}Qd(t,134217728)}},$m=function(t){if(t.tag===13){var s=qr(t),a=wr(t,s);if(a!==null){var f=vn();Bi(a,t,s,f)}Qd(t,s)}},Ym=function(){return Ye},Xm=function(t,s){var a=Ye;try{return Ye=t,s()}finally{Ye=a}},Ri=function(t,s,a){switch(s){case"input":if(W(t,a),s=a.name,a.type==="radio"&&s!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+s)+'][type="radio"]'),s=0;s<a.length;s++){var f=a[s];if(f!==t&&f.form===t.form){var h=mu(f);if(!h)throw Error(n(90));Ot(f),W(f,h)}}}break;case"textarea":Gi(t,a);break;case"select":s=a.value,s!=null&&$e(t,!!a.multiple,s,!1)}},pi=Ud,Rr=Fs;var Rb={usingClientEntryPoint:!1,Events:[La,xo,mu,Qi,pr,Ud]},Ga={findFiberByHostInstance:Ss,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Lb={bundleType:Ga.bundleType,version:Ga.version,rendererPackageName:Ga.rendererPackageName,rendererConfig:Ga.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:P.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Gn(t),t===null?null:t.stateNode},findFiberByHostInstance:Ga.findFiberByHostInstance||Mb,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ju=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ju.isDisabled&&Ju.supportsFiber)try{Zi=Ju.inject(Lb),xn=Ju}catch{}}return zn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Rb,zn.createPortal=function(t,s){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Jd(s))throw Error(n(200));return Fb(t,s,null,a)},zn.createRoot=function(t,s){if(!Jd(t))throw Error(n(299));var a=!1,f="",h=ux;return s!=null&&(s.unstable_strictMode===!0&&(a=!0),s.identifierPrefix!==void 0&&(f=s.identifierPrefix),s.onRecoverableError!==void 0&&(h=s.onRecoverableError)),s=qd(t,1,!1,null,null,a,!1,f,h),t[gr]=s.current,Ma(t.nodeType===8?t.parentNode:t),new Zd(s)},zn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var s=t._reactInternals;if(s===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=Gn(s),t=t===null?null:t.stateNode,t},zn.flushSync=function(t){return Fs(t)},zn.hydrate=function(t,s,a){if(!Qu(s))throw Error(n(200));return Zu(null,t,s,!0,a)},zn.hydrateRoot=function(t,s,a){if(!Jd(t))throw Error(n(405));var f=a!=null&&a.hydratedSources||null,h=!1,g="",_=ux;if(a!=null&&(a.unstable_strictMode===!0&&(h=!0),a.identifierPrefix!==void 0&&(g=a.identifierPrefix),a.onRecoverableError!==void 0&&(_=a.onRecoverableError)),s=ax(s,null,t,1,a??null,h,!1,g,_),t[gr]=s.current,Ma(t),f)for(t=0;t<f.length;t++)a=f[t],h=a._getVersion,h=h(a._source),s.mutableSourceEagerHydrationData==null?s.mutableSourceEagerHydrationData=[a,h]:s.mutableSourceEagerHydrationData.push(a,h);return new qu(s)},zn.render=function(t,s,a){if(!Qu(s))throw Error(n(200));return Zu(null,t,s,!1,a)},zn.unmountComponentAtNode=function(t){if(!Qu(t))throw Error(n(40));return t._reactRootContainer?(Fs(function(){Zu(null,null,t,!1,function(){t._reactRootContainer=null,t[gr]=null})}),!0):!1},zn.unstable_batchedUpdates=Ud,zn.unstable_renderSubtreeIntoContainer=function(t,s,a,f){if(!Qu(a))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return Zu(t,s,a,!1,f)},zn.version="18.3.1-next-f1338f8080-20240426",zn}var yx;function Yb(){if(yx)return nh.exports;yx=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(e){console.error(e)}}return i(),nh.exports=$b(),nh.exports}var vx;function Xb(){if(vx)return ec;vx=1;var i=Yb();return ec.createRoot=i.createRoot,ec.hydrateRoot=i.hydrateRoot,ec}var Kb=Xb();const Op=G.createContext({});function Nr(i){const e=G.useRef(null);return e.current===null&&(e.current=i()),e.current}const Gb=typeof window<"u",$l=Gb?G.useLayoutEffect:G.useEffect,uf=G.createContext(null);function Ip(i,e){i.indexOf(e)===-1&&i.push(e)}function Oc(i,e){const n=i.indexOf(e);n>-1&&i.splice(n,1)}const Ki=(i,e,n)=>n>e?e:n<i?i:n;let cf=()=>{};const hs={},Vv=i=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(i),Bv=i=>typeof i=="object"&&i!==null,Hv=i=>/^0[^.\s]+$/u.test(i);function Wv(i){let e;return()=>(e===void 0&&(e=i()),e)}const Bn=i=>i,Yl=(...i)=>i.reduce((e,n)=>r=>n(e(r))),ra=(i,e,n)=>{const r=e-i;return r?(n-i)/r:1};class Vp{constructor(){this.subscriptions=[]}add(e){return Ip(this.subscriptions,e),()=>Oc(this.subscriptions,e)}notify(e,n,r){const o=this.subscriptions.length;if(o)if(o===1)this.subscriptions[0](e,n,r);else for(let l=0;l<o;l++){const u=this.subscriptions[l];u&&u(e,n,r)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const li=i=>i*1e3,ki=i=>i/1e3,Bp=(i,e)=>e?i*(1e3/e):0,Uv=(i,e,n)=>(((1-3*n+3*e)*i+(3*n-6*e))*i+3*e)*i,qb=1e-7,Qb=12;function Zb(i,e,n,r,o){let l,u,c=0;do u=e+(n-e)/2,l=Uv(u,r,o)-i,l>0?n=u:e=u;while(Math.abs(l)>qb&&++c<Qb);return u}function Xl(i,e,n,r){if(i===e&&n===r)return Bn;const o=l=>Zb(l,0,1,i,n);return l=>l===0||l===1?l:Uv(o(l),e,r)}const $v=i=>e=>e<=.5?i(2*e)/2:(2-i(2*(1-e)))/2,Yv=i=>e=>1-i(1-e),Xv=Xl(.33,1.53,.69,.99),Hp=Yv(Xv),Kv=$v(Hp),Gv=i=>i>=1?1:(i*=2)<1?.5*Hp(i):.5*(2-Math.pow(2,-10*(i-1))),Wp=i=>1-Math.sin(Math.acos(i)),qv=Yv(Wp),Qv=$v(Wp),Jb=Xl(.42,0,1,1),eS=Xl(0,0,.58,1),Zv=Xl(.42,0,.58,1),tS=i=>Array.isArray(i)&&typeof i[0]!="number",Jv=i=>Array.isArray(i)&&typeof i[0]=="number",nS={linear:Bn,easeIn:Jb,easeInOut:Zv,easeOut:eS,circIn:Wp,circInOut:Qv,circOut:qv,backIn:Hp,backInOut:Kv,backOut:Xv,anticipate:Gv},iS=i=>typeof i=="string",wx=i=>{if(Jv(i)){cf(i.length===4);const[e,n,r,o]=i;return Xl(e,n,r,o)}else if(iS(i))return nS[i];return i},tc=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function rS(i){let e=new Set,n=new Set,r=!1,o=!1;const l=new WeakSet;let u={delta:0,timestamp:0,isProcessing:!1};function c(p){l.has(p)&&(d.schedule(p),i()),p(u)}const d={schedule:(p,m=!1,y=!1)=>{const w=y&&r?e:n;return m&&l.add(p),w.add(p),p},cancel:p=>{n.delete(p),l.delete(p)},process:p=>{if(u=p,r){o=!0;return}r=!0;const m=e;e=n,n=m,e.forEach(c),e.clear(),r=!1,o&&(o=!1,d.process(p))}};return d}const sS=40;function e1(i,e){let n=!1,r=!0;const o={delta:0,timestamp:0,isProcessing:!1},l=()=>n=!0,u=tc.reduce((N,P)=>(N[P]=rS(l),N),{}),{setup:c,read:d,resolveKeyframes:p,preUpdate:m,update:y,preRender:v,render:w,postRender:S}=u,b=()=>{const N=hs.useManualTiming,P=N?o.timestamp:performance.now();n=!1,N||(o.delta=r?1e3/60:Math.max(Math.min(P-o.timestamp,sS),1)),o.timestamp=P,o.isProcessing=!0,c.process(o),d.process(o),p.process(o),m.process(o),y.process(o),v.process(o),w.process(o),S.process(o),o.isProcessing=!1,n&&e&&(r=!1,i(b))},k=()=>{n=!0,r=!0,o.isProcessing||i(b)};return{schedule:tc.reduce((N,P)=>{const L=u[P];return N[P]=(O,R=!1,I=!1)=>(n||k(),L.schedule(O,R,I)),N},{}),cancel:N=>{for(let P=0;P<tc.length;P++)u[tc[P]].cancel(N)},state:o,steps:u}}const{schedule:He,cancel:ji,state:Xt,steps:sh}=e1(typeof requestAnimationFrame<"u"?requestAnimationFrame:Bn,!0);let bc;function oS(){bc=void 0}const Tn={now:()=>(bc===void 0&&Tn.set(Xt.isProcessing||hs.useManualTiming?Xt.timestamp:performance.now()),bc),set:i=>{bc=i,queueMicrotask(oS)}},t1=i=>e=>typeof e=="string"&&e.startsWith(i),n1=t1("--"),aS=t1("var(--"),Up=i=>aS(i)?lS.test(i.split("/*")[0].trim()):!1,lS=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function _x(i){return typeof i!="string"?!1:i.split("/*")[0].includes("var(--")}const pa={test:i=>typeof i=="number",parse:parseFloat,transform:i=>i},Fl={...pa,transform:i=>Ki(0,1,i)},nc={...pa,default:1},pl=i=>Math.round(i*1e5)/1e5,$p=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function uS(i){return i==null}const cS=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,Yp=(i,e)=>n=>!!(typeof n=="string"&&cS.test(n)&&n.startsWith(i)||e&&!uS(n)&&Object.prototype.hasOwnProperty.call(n,e)),i1=(i,e,n)=>r=>{if(typeof r!="string")return r;const[o,l,u,c]=r.match($p);return{[i]:parseFloat(o),[e]:parseFloat(l),[n]:parseFloat(u),alpha:c!==void 0?parseFloat(c):1}},fS=i=>Ki(0,255,i),oh={...pa,transform:i=>Math.round(fS(i))},Us={test:Yp("rgb","red"),parse:i1("red","green","blue"),transform:({red:i,green:e,blue:n,alpha:r=1})=>"rgba("+oh.transform(i)+", "+oh.transform(e)+", "+oh.transform(n)+", "+pl(Fl.transform(r))+")"};function dS(i){let e="",n="",r="",o="";return i.length>5?(e=i.substring(1,3),n=i.substring(3,5),r=i.substring(5,7),o=i.substring(7,9)):(e=i.substring(1,2),n=i.substring(2,3),r=i.substring(3,4),o=i.substring(4,5),e+=e,n+=n,r+=r,o+=o),{red:parseInt(e,16),green:parseInt(n,16),blue:parseInt(r,16),alpha:o?parseInt(o,16)/255:1}}const Hh={test:Yp("#"),parse:dS,transform:Us.transform},Kl=i=>({test:e=>typeof e=="string"&&e.endsWith(i)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${i}`}),kr=Kl("deg"),fr=Kl("%"),le=Kl("px"),hS=Kl("vh"),pS=Kl("vw"),bx={...fr,parse:i=>fr.parse(i)/100,transform:i=>fr.transform(i*100)},Uo={test:Yp("hsl","hue"),parse:i1("hue","saturation","lightness"),transform:({hue:i,saturation:e,lightness:n,alpha:r=1})=>"hsla("+Math.round(i)+", "+fr.transform(pl(e))+", "+fr.transform(pl(n))+", "+pl(Fl.transform(r))+")"},Nt={test:i=>Us.test(i)||Hh.test(i)||Uo.test(i),parse:i=>Us.test(i)?Us.parse(i):Uo.test(i)?Uo.parse(i):Hh.parse(i),transform:i=>typeof i=="string"?i:i.hasOwnProperty("red")?Us.transform(i):Uo.transform(i),getAnimatableNone:i=>{const e=Nt.parse(i);return e.alpha=0,Nt.transform(e)}},mS=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function gS(i){var e,n;return isNaN(i)&&typeof i=="string"&&(((e=i.match($p))==null?void 0:e.length)||0)+(((n=i.match(mS))==null?void 0:n.length)||0)>0}const r1="number",s1="color",xS="var",yS="var(",Sx="${}",vS=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function sa(i){const e=i.toString(),n=[],r={color:[],number:[],var:[]},o=[];let l=0;const c=e.replace(vS,d=>(Nt.test(d)?(r.color.push(l),o.push(s1),n.push(Nt.parse(d))):d.startsWith(yS)?(r.var.push(l),o.push(xS),n.push(d)):(r.number.push(l),o.push(r1),n.push(parseFloat(d))),++l,Sx)).split(Sx);return{values:n,split:c,indexes:r,types:o}}function wS(i){return sa(i).values}function o1({split:i,types:e}){const n=i.length;return r=>{let o="";for(let l=0;l<n;l++)if(o+=i[l],r[l]!==void 0){const u=e[l];u===r1?o+=pl(r[l]):u===s1?o+=Nt.transform(r[l]):o+=r[l]}return o}}function _S(i){return o1(sa(i))}const bS=i=>typeof i=="number"?0:Nt.test(i)?Nt.getAnimatableNone(i):i,SS=(i,e)=>typeof i=="number"?e!=null&&e.trim().endsWith("/")?i:0:bS(i);function kS(i){const e=sa(i);return o1(e)(e.values.map((r,o)=>SS(r,e.split[o])))}const Xi={test:gS,parse:wS,createTransformer:_S,getAnimatableNone:kS};function ah(i,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?i+(e-i)*6*n:n<1/2?e:n<2/3?i+(e-i)*(2/3-n)*6:i}function ES({hue:i,saturation:e,lightness:n,alpha:r}){i/=360,e/=100,n/=100;let o=0,l=0,u=0;if(!e)o=l=u=n;else{const c=n<.5?n*(1+e):n+e-n*e,d=2*n-c;o=ah(d,c,i+1/3),l=ah(d,c,i),u=ah(d,c,i-1/3)}return{red:Math.round(o*255),green:Math.round(l*255),blue:Math.round(u*255),alpha:r}}function Ic(i,e){return n=>n>0?e:i}const qe=(i,e,n)=>i+(e-i)*n,lh=(i,e,n)=>{const r=i*i,o=n*(e*e-r)+r;return o<0?0:Math.sqrt(o)},TS=[Hh,Us,Uo],CS=i=>TS.find(e=>e.test(i));function kx(i){const e=CS(i);if(!e)return!1;let n=e.parse(i);return e===Uo&&(n=ES(n)),n}const Ex=(i,e)=>{const n=kx(i),r=kx(e);if(!n||!r)return Ic(i,e);const o={...n};return l=>(o.red=lh(n.red,r.red,l),o.green=lh(n.green,r.green,l),o.blue=lh(n.blue,r.blue,l),o.alpha=qe(n.alpha,r.alpha,l),Us.transform(o))},Wh=new Set(["none","hidden"]);function PS(i,e){return Wh.has(i)?n=>n<=0?i:e:n=>n>=1?e:i}function jS(i,e){return n=>qe(i,e,n)}function Xp(i){return typeof i=="number"?jS:typeof i=="string"?Up(i)?Ic:Nt.test(i)?Ex:MS:Array.isArray(i)?a1:typeof i=="object"?Nt.test(i)?Ex:NS:Ic}function a1(i,e){const n=[...i],r=n.length,o=i.map((l,u)=>Xp(l)(l,e[u]));return l=>{for(let u=0;u<r;u++)n[u]=o[u](l);return n}}function NS(i,e){const n={...i,...e},r={};for(const o in n)i[o]!==void 0&&e[o]!==void 0&&(r[o]=Xp(i[o])(i[o],e[o]));return o=>{for(const l in r)n[l]=r[l](o);return n}}function FS(i,e){const n=[],r={color:0,var:0,number:0};for(let o=0;o<e.values.length;o++){const l=e.types[o],u=i.indexes[l][r[l]],c=i.values[u]??0;n[o]=c,r[l]++}return n}const MS=(i,e)=>{const n=Xi.createTransformer(e),r=sa(i),o=sa(e);return r.indexes.var.length===o.indexes.var.length&&r.indexes.color.length===o.indexes.color.length&&r.indexes.number.length>=o.indexes.number.length?Wh.has(i)&&!o.values.length||Wh.has(e)&&!r.values.length?PS(i,e):Yl(a1(FS(r,o),o.values),n):Ic(i,e)};function l1(i,e,n){return typeof i=="number"&&typeof e=="number"&&typeof n=="number"?qe(i,e,n):Xp(i)(i,e)}const DS=i=>{const e=({timestamp:n})=>i(n);return{start:(n=!0)=>He.update(e,n),stop:()=>ji(e),now:()=>Xt.isProcessing?Xt.timestamp:Tn.now()}},u1=(i,e,n=10)=>{let r="";const o=Math.max(Math.round(e/n),2);for(let l=0;l<o;l++)r+=Math.round(i(l/(o-1))*1e4)/1e4+", ";return`linear(${r.substring(0,r.length-2)})`},Vc=2e4;function Kp(i){let e=0;const n=50;let r=i.next(e);for(;!r.done&&e<Vc;)e+=n,r=i.next(e);return e>=Vc?1/0:e}function RS(i,e=100,n){const r=n({...i,keyframes:[0,e]}),o=Math.min(Kp(r),Vc);return{type:"keyframes",ease:l=>r.next(o*l).value/e,duration:ki(o)}}const xt={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function Uh(i,e){return i*Math.sqrt(1-e*e)}const LS=12;function AS(i,e,n){let r=n;for(let o=1;o<LS;o++)r=r-i(r)/e(r);return r}const uh=.001;function zS({duration:i=xt.duration,bounce:e=xt.bounce,velocity:n=xt.velocity,mass:r=xt.mass}){let o,l,u=1-e;u=Ki(xt.minDamping,xt.maxDamping,u),i=Ki(xt.minDuration,xt.maxDuration,ki(i)),u<1?(o=p=>{const m=p*u,y=m*i,v=m-n,w=Uh(p,u),S=Math.exp(-y);return uh-v/w*S},l=p=>{const y=p*u*i,v=y*n+n,w=Math.pow(u,2)*Math.pow(p,2)*i,S=Math.exp(-y),b=Uh(Math.pow(p,2),u);return(-o(p)+uh>0?-1:1)*((v-w)*S)/b}):(o=p=>{const m=Math.exp(-p*i),y=(p-n)*i+1;return-uh+m*y},l=p=>{const m=Math.exp(-p*i),y=(n-p)*(i*i);return m*y});const c=5/i,d=AS(o,l,c);if(i=li(i),isNaN(d))return{stiffness:xt.stiffness,damping:xt.damping,duration:i};{const p=Math.pow(d,2)*r;return{stiffness:p,damping:u*2*Math.sqrt(r*p),duration:i}}}const OS=["duration","bounce"],IS=["stiffness","damping","mass"];function Tx(i,e){return e.some(n=>i[n]!==void 0)}function VS(i){let e={velocity:xt.velocity,stiffness:xt.stiffness,damping:xt.damping,mass:xt.mass,isResolvedFromDuration:!1,...i};if(!Tx(i,IS)&&Tx(i,OS))if(e.velocity=0,i.visualDuration){const n=i.visualDuration,r=2*Math.PI/(n*1.2),o=r*r,l=2*Ki(.05,1,1-(i.bounce||0))*Math.sqrt(o);e={...e,mass:xt.mass,stiffness:o,damping:l}}else{const n=zS({...i,velocity:0});e={...e,...n,mass:xt.mass},e.isResolvedFromDuration=!0}return e}function Bc(i=xt.visualDuration,e=xt.bounce){const n=typeof i!="object"?{visualDuration:i,keyframes:[0,1],bounce:e}:i;let{restSpeed:r,restDelta:o}=n;const l=n.keyframes[0],u=n.keyframes[n.keyframes.length-1],c={done:!1,value:l},{stiffness:d,damping:p,mass:m,duration:y,velocity:v,isResolvedFromDuration:w}=VS({...n,velocity:-ki(n.velocity||0)}),S=v||0,b=p/(2*Math.sqrt(d*m)),k=u-l,C=ki(Math.sqrt(d/m)),j=Math.abs(k)<5;r||(r=j?xt.restSpeed.granular:xt.restSpeed.default),o||(o=j?xt.restDelta.granular:xt.restDelta.default);let N,P,L,O,R,I;if(b<1)L=Uh(C,b),O=(S+b*C*k)/L,N=z=>{const J=Math.exp(-b*C*z);return u-J*(O*Math.sin(L*z)+k*Math.cos(L*z))},R=b*C*O+k*L,I=b*C*k-O*L,P=z=>Math.exp(-b*C*z)*(R*Math.sin(L*z)+I*Math.cos(L*z));else if(b===1){N=J=>u-Math.exp(-C*J)*(k+(S+C*k)*J);const z=S+C*k;P=J=>Math.exp(-C*J)*(C*z*J-S)}else{const z=C*Math.sqrt(b*b-1);N=se=>{const pe=Math.exp(-b*C*se),ce=Math.min(z*se,300);return u-pe*((S+b*C*k)*Math.sinh(ce)+z*k*Math.cosh(ce))/z};const J=(S+b*C*k)/z,Y=b*C*J-k*z,he=b*C*k-J*z;P=se=>{const pe=Math.exp(-b*C*se),ce=Math.min(z*se,300);return pe*(Y*Math.sinh(ce)+he*Math.cosh(ce))}}const H={calculatedDuration:w&&y||null,velocity:z=>li(P(z)),next:z=>{if(!w&&b<1){const Y=Math.exp(-b*C*z),he=Math.sin(L*z),se=Math.cos(L*z),pe=u-Y*(O*he+k*se),ce=li(Y*(R*he+I*se));return c.done=Math.abs(ce)<=r&&Math.abs(u-pe)<=o,c.value=c.done?u:pe,c}const J=N(z);if(w)c.done=z>=y;else{const Y=li(P(z));c.done=Math.abs(Y)<=r&&Math.abs(u-J)<=o}return c.value=c.done?u:J,c},toString:()=>{const z=Math.min(Kp(H),Vc),J=u1(Y=>H.next(z*Y).value,z,30);return z+"ms "+J},toTransition:()=>{}};return H}Bc.applyToOptions=i=>{const e=RS(i,100,Bc);return i.ease=e.ease,i.duration=li(e.duration),i.type="keyframes",i};const BS=5;function c1(i,e,n){const r=Math.max(e-BS,0);return Bp(n-i(r),e-r)}function $h({keyframes:i,velocity:e=0,power:n=.8,timeConstant:r=325,bounceDamping:o=10,bounceStiffness:l=500,modifyTarget:u,min:c,max:d,restDelta:p=.5,restSpeed:m}){const y=i[0],v={done:!1,value:y},w=I=>c!==void 0&&I<c||d!==void 0&&I>d,S=I=>c===void 0?d:d===void 0||Math.abs(c-I)<Math.abs(d-I)?c:d;let b=n*e;const k=y+b,C=u===void 0?k:u(k);C!==k&&(b=C-y);const j=I=>-b*Math.exp(-I/r),N=I=>C+j(I),P=I=>{const H=j(I),z=N(I);v.done=Math.abs(H)<=p,v.value=v.done?C:z};let L,O;const R=I=>{w(v.value)&&(L=I,O=Bc({keyframes:[v.value,S(v.value)],velocity:c1(N,I,v.value),damping:o,stiffness:l,restDelta:p,restSpeed:m}))};return R(0),{calculatedDuration:null,next:I=>{let H=!1;return!O&&L===void 0&&(H=!0,P(I),R(I)),L!==void 0&&I>=L?O.next(I-L):(!H&&P(I),v)}}}function HS(i,e,n){const r=[],o=n||hs.mix||l1,l=i.length-1;for(let u=0;u<l;u++){let c=o(i[u],i[u+1]);if(e){const d=Array.isArray(e)?e[u]||Bn:e;c=Yl(d,c)}r.push(c)}return r}function Gp(i,e,{clamp:n=!0,ease:r,mixer:o}={}){const l=i.length;if(cf(l===e.length),l===1)return()=>e[0];if(l===2&&e[0]===e[1])return()=>e[1];const u=i[0]===i[1];i[0]>i[l-1]&&(i=[...i].reverse(),e=[...e].reverse());const c=HS(e,r,o),d=c.length,p=m=>{if(u&&m<i[0])return e[0];let y=0;if(d>1)for(;y<i.length-2&&!(m<i[y+1]);y++);const v=ra(i[y],i[y+1],m);return c[y](v)};return n?m=>p(Ki(i[0],i[l-1],m)):p}function WS(i,e){const n=i[i.length-1];for(let r=1;r<=e;r++){const o=ra(0,e,r);i.push(qe(n,1,o))}}function f1(i){const e=[0];return WS(e,i.length-1),e}function US(i,e){return i.map(n=>n*e)}function $S(i,e){return i.map(()=>e||Zv).splice(0,i.length-1)}function ml({duration:i=300,keyframes:e,times:n,ease:r="easeInOut"}){const o=tS(r)?r.map(wx):wx(r),l={done:!1,value:e[0]},u=US(n&&n.length===e.length?n:f1(e),i),c=Gp(u,e,{ease:Array.isArray(o)?o:$S(e,o)});return{calculatedDuration:i,next:d=>(l.value=c(d),l.done=d>=i,l)}}const YS=i=>i!==null;function ff(i,{repeat:e,repeatType:n="loop"},r,o=1){const l=i.filter(YS),c=o<0||e&&n!=="loop"&&e%2===1?0:l.length-1;return!c||r===void 0?l[c]:r}const XS={decay:$h,inertia:$h,tween:ml,keyframes:ml,spring:Bc};function d1(i){typeof i.type=="string"&&(i.type=XS[i.type])}class qp{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(e=>{this.resolve=e})}notifyFinished(){this.resolve()}then(e,n){return this.finished.then(e,n)}}const KS=i=>i/100;class Hc extends qp{constructor(e){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{var r,o;const{motionValue:n}=this.options;n&&n.updatedAt!==Tn.now()&&this.tick(Tn.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),(o=(r=this.options).onStop)==null||o.call(r))},this.options=e,this.initAnimation(),this.play(),e.autoplay===!1&&this.pause()}initAnimation(){const{options:e}=this;d1(e);const{type:n=ml,repeat:r=0,repeatDelay:o=0,repeatType:l,velocity:u=0}=e;let{keyframes:c}=e;const d=n||ml;d!==ml&&typeof c[0]!="number"&&(this.mixKeyframes=Yl(KS,l1(c[0],c[1])),c=[0,100]);const p=d({...e,keyframes:c});l==="mirror"&&(this.mirroredGenerator=d({...e,keyframes:[...c].reverse(),velocity:-u})),p.calculatedDuration===null&&(p.calculatedDuration=Kp(p));const{calculatedDuration:m}=p;this.calculatedDuration=m,this.resolvedDuration=m+o,this.totalDuration=this.resolvedDuration*(r+1)-o,this.generator=p}updateTime(e){const n=Math.round(e-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=n}tick(e,n=!1){const{generator:r,totalDuration:o,mixKeyframes:l,mirroredGenerator:u,resolvedDuration:c,calculatedDuration:d}=this;if(this.startTime===null)return r.next(0);const{delay:p=0,keyframes:m,repeat:y,repeatType:v,repeatDelay:w,type:S,onUpdate:b,finalKeyframe:k}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-o/this.speed,this.startTime)),n?this.currentTime=e:this.updateTime(e);const C=this.currentTime-p*(this.playbackSpeed>=0?1:-1),j=this.playbackSpeed>=0?C<0:C>o;this.currentTime=Math.max(C,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=o);let N=this.currentTime,P=r;if(y){const I=Math.min(this.currentTime,o)/c;let H=Math.floor(I),z=I%1;!z&&I>=1&&(z=1),z===1&&H--,H=Math.min(H,y+1),!!(H%2)&&(v==="reverse"?(z=1-z,w&&(z-=w/c)):v==="mirror"&&(P=u)),N=Ki(0,1,z)*c}let L;j?(this.delayState.value=m[0],L=this.delayState):L=P.next(N),l&&!j&&(L.value=l(L.value));let{done:O}=L;!j&&d!==null&&(O=this.playbackSpeed>=0?this.currentTime>=o:this.currentTime<=0);const R=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&O);return R&&S!==$h&&(L.value=ff(m,this.options,k,this.speed)),b&&b(L.value),R&&this.finish(),L}then(e,n){return this.finished.then(e,n)}get duration(){return ki(this.calculatedDuration)}get iterationDuration(){const{delay:e=0}=this.options||{};return this.duration+ki(e)}get time(){return ki(this.currentTime)}set time(e){e=li(e),this.currentTime=e,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=e,this.tick(e))}getGeneratorVelocity(){const e=this.currentTime;if(e<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(e);const n=this.generator.next(e).value;return c1(r=>this.generator.next(r).value,e,n)}get speed(){return this.playbackSpeed}set speed(e){const n=this.playbackSpeed!==e;n&&this.driver&&this.updateTime(Tn.now()),this.playbackSpeed=e,n&&this.driver&&(this.time=ki(this.currentTime))}play(){var o,l;if(this.isStopped)return;const{driver:e=DS,startTime:n}=this.options;this.driver||(this.driver=e(u=>this.tick(u))),(l=(o=this.options).onPlay)==null||l.call(o);const r=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=r):this.holdTime!==null?this.startTime=r-this.holdTime:this.startTime||(this.startTime=n??r),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(Tn.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){var e,n;this.notifyFinished(),this.teardown(),this.state="finished",(n=(e=this.options).onComplete)==null||n.call(e)}cancel(){var e,n;this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),(n=(e=this.options).onCancel)==null||n.call(e)}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}attachTimeline(e){var n;return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),(n=this.driver)==null||n.stop(),e.observe(this)}}function GS(i){for(let e=1;e<i.length;e++)i[e]??(i[e]=i[e-1])}const $s=i=>i*180/Math.PI,Yh=i=>{const e=$s(Math.atan2(i[1],i[0]));return Xh(e)},qS={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:i=>(Math.abs(i[0])+Math.abs(i[3]))/2,rotate:Yh,rotateZ:Yh,skewX:i=>$s(Math.atan(i[1])),skewY:i=>$s(Math.atan(i[2])),skew:i=>(Math.abs(i[1])+Math.abs(i[2]))/2},Xh=i=>(i=i%360,i<0&&(i+=360),i),Cx=Yh,Px=i=>Math.sqrt(i[0]*i[0]+i[1]*i[1]),jx=i=>Math.sqrt(i[4]*i[4]+i[5]*i[5]),QS={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:Px,scaleY:jx,scale:i=>(Px(i)+jx(i))/2,rotateX:i=>Xh($s(Math.atan2(i[6],i[5]))),rotateY:i=>Xh($s(Math.atan2(-i[2],i[0]))),rotateZ:Cx,rotate:Cx,skewX:i=>$s(Math.atan(i[4])),skewY:i=>$s(Math.atan(i[1])),skew:i=>(Math.abs(i[1])+Math.abs(i[4]))/2};function Kh(i){return i.includes("scale")?1:0}function Gh(i,e){if(!i||i==="none")return Kh(e);const n=i.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);let r,o;if(n)r=QS,o=n;else{const c=i.match(/^matrix\(([-\d.e\s,]+)\)$/u);r=qS,o=c}if(!o)return Kh(e);const l=r[e],u=o[1].split(",").map(JS);return typeof l=="function"?l(u):u[l]}const ZS=(i,e)=>{const{transform:n="none"}=getComputedStyle(i);return Gh(n,e)};function JS(i){return parseFloat(i.trim())}const ma=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],ga=new Set([...ma,"pathRotation"]),Nx=i=>i===pa||i===le,ek=new Set(["x","y","z"]),tk=ma.filter(i=>!ek.has(i));function nk(i){const e=[];return tk.forEach(n=>{const r=i.getValue(n);r!==void 0&&(e.push([n,r.get()]),r.set(n.startsWith("scale")?1:0))}),e}const is={width:({x:i},{paddingLeft:e="0",paddingRight:n="0",boxSizing:r})=>{const o=i.max-i.min;return r==="border-box"?o:o-parseFloat(e)-parseFloat(n)},height:({y:i},{paddingTop:e="0",paddingBottom:n="0",boxSizing:r})=>{const o=i.max-i.min;return r==="border-box"?o:o-parseFloat(e)-parseFloat(n)},top:(i,{top:e})=>parseFloat(e),left:(i,{left:e})=>parseFloat(e),bottom:({y:i},{top:e})=>parseFloat(e)+(i.max-i.min),right:({x:i},{left:e})=>parseFloat(e)+(i.max-i.min),x:(i,{transform:e})=>Gh(e,"x"),y:(i,{transform:e})=>Gh(e,"y")};is.translateX=is.x;is.translateY=is.y;const Ks=new Set;let qh=!1,Qh=!1,Zh=!1;function h1(){if(Qh){const i=Array.from(Ks).filter(r=>r.needsMeasurement),e=new Set(i.map(r=>r.element)),n=new Map;e.forEach(r=>{const o=nk(r);o.length&&(n.set(r,o),r.render())}),i.forEach(r=>r.measureInitialState()),e.forEach(r=>{r.render();const o=n.get(r);o&&o.forEach(([l,u])=>{var c;(c=r.getValue(l))==null||c.set(u)})}),i.forEach(r=>r.measureEndState()),i.forEach(r=>{r.suspendedScrollY!==void 0&&window.scrollTo(0,r.suspendedScrollY)})}Qh=!1,qh=!1,Ks.forEach(i=>i.complete(Zh)),Ks.clear()}function p1(){Ks.forEach(i=>{i.readKeyframes(),i.needsMeasurement&&(Qh=!0)})}function ik(){Zh=!0,p1(),h1(),Zh=!1}class Qp{constructor(e,n,r,o,l,u=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=n,this.name=r,this.motionValue=o,this.element=l,this.isAsync=u}scheduleResolve(){this.state="scheduled",this.isAsync?(Ks.add(this),qh||(qh=!0,He.read(p1),He.resolveKeyframes(h1))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:e,name:n,element:r,motionValue:o}=this;if(e[0]===null){const l=o==null?void 0:o.get(),u=e[e.length-1];if(l!==void 0)e[0]=l;else if(r&&n){const c=r.readValue(n,u);c!=null&&(e[0]=c)}e[0]===void 0&&(e[0]=u),o&&l===void 0&&o.set(e[0])}GS(e)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(e=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),Ks.delete(this)}cancel(){this.state==="scheduled"&&(Ks.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}const rk=i=>i.startsWith("--");function m1(i,e,n){rk(e)?i.style.setProperty(e,n):i.style[e]=n}const sk={};function Zp(i,e){const n=Wv(i);return()=>sk[e]??n()}const Jp=Zp(()=>window.ScrollTimeline!==void 0,"scrollTimeline"),g1=Zp(()=>window.ViewTimeline!==void 0,"viewTimeline"),x1=Zp(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),il=([i,e,n,r])=>`cubic-bezier(${i}, ${e}, ${n}, ${r})`,Fx={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:il([0,.65,.55,1]),circOut:il([.55,0,1,.45]),backIn:il([.31,.01,.66,-.59]),backOut:il([.33,1.53,.69,.99])};function y1(i,e){if(i)return typeof i=="function"?x1()?u1(i,e):"ease-out":Jv(i)?il(i):Array.isArray(i)?i.map(n=>y1(n,e)||Fx.easeOut):Fx[i]}function ok(i,e,n,{delay:r=0,duration:o=300,repeat:l=0,repeatType:u="loop",ease:c="easeOut",times:d}={},p=void 0){const m={[e]:n};d&&(m.offset=d);const y=y1(c,o);Array.isArray(y)&&(m.easing=y);const v={delay:r,duration:o,easing:Array.isArray(y)?"linear":y,fill:"both",iterations:l+1,direction:u==="reverse"?"alternate":"normal"};return p&&(v.pseudoElement=p),i.animate(m,v)}function v1(i){return typeof i=="function"&&"applyToOptions"in i}function ak({type:i,...e}){return v1(i)&&x1()?i.applyToOptions(e):(e.duration??(e.duration=300),e.ease??(e.ease="easeOut"),e)}class w1 extends qp{constructor(e){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!e)return;const{element:n,name:r,keyframes:o,pseudoElement:l,allowFlatten:u=!1,finalKeyframe:c,onComplete:d}=e;this.isPseudoElement=!!l,this.allowFlatten=u,this.options=e,cf(typeof e.type!="string");const p=ak(e);this.animation=ok(n,r,o,p,l),p.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!l){const m=ff(o,this.options,c,this.speed);this.updateMotionValue&&this.updateMotionValue(m),m1(n,r,m),this.animation.cancel()}d==null||d(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){var e,n;(n=(e=this.animation).finish)==null||n.call(e)}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;const{state:e}=this;e==="idle"||e==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){var n,r,o;const e=(n=this.options)==null?void 0:n.element;!this.isPseudoElement&&(e!=null&&e.isConnected)&&((o=(r=this.animation).commitStyles)==null||o.call(r))}get duration(){var n,r;const e=((r=(n=this.animation.effect)==null?void 0:n.getComputedTiming)==null?void 0:r.call(n).duration)||0;return ki(Number(e))}get iterationDuration(){const{delay:e=0}=this.options||{};return this.duration+ki(e)}get time(){return ki(Number(this.animation.currentTime)||0)}set time(e){const n=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=li(e),n&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(e){e<0&&(this.finishedTime=null),this.animation.playbackRate=e}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(e){this.manualStartTime=this.animation.startTime=e}attachTimeline({timeline:e,rangeStart:n,rangeEnd:r,observe:o}){var l;return this.allowFlatten&&((l=this.animation.effect)==null||l.updateTiming({easing:"linear"})),this.animation.onfinish=null,e&&Jp()?(this.animation.timeline=e,n&&(this.animation.rangeStart=n),r&&(this.animation.rangeEnd=r),Bn):o(this)}}const _1={anticipate:Gv,backInOut:Kv,circInOut:Qv};function lk(i){return i in _1}function uk(i){typeof i.ease=="string"&&lk(i.ease)&&(i.ease=_1[i.ease])}const ch=10;class ck extends w1{constructor(e){uk(e),d1(e),super(e),e.startTime!==void 0&&e.autoplay!==!1&&(this.startTime=e.startTime),this.options=e}updateMotionValue(e){const{motionValue:n,onUpdate:r,onComplete:o,element:l,...u}=this.options;if(!n)return;if(e!==void 0){n.set(e);return}const c=new Hc({...u,autoplay:!1}),d=Math.max(ch,Tn.now()-this.startTime),p=Ki(0,ch,d-ch),m=c.sample(d).value,{name:y}=this.options;l&&y&&m1(l,y,m),n.setWithVelocity(c.sample(Math.max(0,d-p)).value,m,p),c.stop()}}const Mx=(i,e)=>e==="zIndex"?!1:!!(typeof i=="number"||Array.isArray(i)||typeof i=="string"&&(Xi.test(i)||i==="0")&&!i.startsWith("url("));function fk(i){const e=i[0];if(i.length===1)return!0;for(let n=0;n<i.length;n++)if(i[n]!==e)return!0}function dk(i,e,n,r){const o=i[0];if(o===null)return!1;if(e==="display"||e==="visibility")return!0;const l=i[i.length-1],u=Mx(o,e),c=Mx(l,e);return!u||!c?!1:fk(i)||(n==="spring"||v1(n))&&r}function Jh(i){i.duration=0,i.type="keyframes"}const b1=new Set(["opacity","clipPath","filter","transform","backgroundColor"]),hk=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function pk(i){for(let e=0;e<i.length;e++)if(typeof i[e]=="string"&&hk.test(i[e]))return!0;return!1}const mk=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),gk=Wv(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function xk(i){var y;const{motionValue:e,name:n,repeatDelay:r,repeatType:o,damping:l,type:u,keyframes:c}=i,d=(y=e==null?void 0:e.owner)==null?void 0:y.current;if(!(d instanceof HTMLElement)&&!(d instanceof SVGElement))return!1;const{onUpdate:p,transformTemplate:m}=e.owner.getProps();return gk()&&n&&(b1.has(n)||mk.has(n)&&pk(c))&&(n!=="transform"||!m)&&!p&&!r&&o!=="mirror"&&l!==0&&u!=="inertia"}const yk=40;class vk extends qp{constructor({autoplay:e=!0,delay:n=0,type:r="keyframes",repeat:o=0,repeatDelay:l=0,repeatType:u="loop",keyframes:c,name:d,motionValue:p,element:m,...y}){var S;super(),this.stop=()=>{var b,k;this._animation&&(this._animation.stop(),(b=this.stopTimeline)==null||b.call(this)),(k=this.keyframeResolver)==null||k.cancel()},this.createdAt=Tn.now();const v={autoplay:e,delay:n,type:r,repeat:o,repeatDelay:l,repeatType:u,name:d,motionValue:p,element:m,...y},w=(m==null?void 0:m.KeyframeResolver)||Qp;this.keyframeResolver=new w(c,(b,k,C)=>this.onKeyframesResolved(b,k,v,!C),d,p,m),(S=this.keyframeResolver)==null||S.scheduleResolve()}onKeyframesResolved(e,n,r,o){var C,j;this.keyframeResolver=void 0;const{name:l,type:u,velocity:c,delay:d,isHandoff:p,onUpdate:m}=r;this.resolvedAt=Tn.now();let y=!0;dk(e,l,u,c)||(y=!1,(hs.instantAnimations||!d)&&(m==null||m(ff(e,r,n))),e[0]=e[e.length-1],Jh(r),r.repeat=0);const w={startTime:o?this.resolvedAt?this.resolvedAt-this.createdAt>yk?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:n,...r,keyframes:e},S=y&&!p&&xk(w),b=(j=(C=w.motionValue)==null?void 0:C.owner)==null?void 0:j.current;let k;if(S)try{k=new ck({...w,element:b})}catch{k=new Hc(w)}else k=new Hc(w);k.finished.then(()=>{this.notifyFinished()}).catch(Bn),this.pendingTimeline&&(this.stopTimeline=k.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=k}get finished(){return this._animation?this.animation.finished:this._finished}then(e,n){return this.finished.finally(e).then(()=>{})}get animation(){var e;return this._animation||((e=this.keyframeResolver)==null||e.resume(),ik()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(e){this.animation.time=e}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(e){this.animation.speed=e}get startTime(){return this.animation.startTime}attachTimeline(e){return this._animation?this.stopTimeline=this.animation.attachTimeline(e):this.pendingTimeline=e,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){var e;this._animation&&this.animation.cancel(),(e=this.keyframeResolver)==null||e.cancel()}}function S1(i,e,n,r=0,o=1){const l=Array.from(i).sort((p,m)=>p.sortNodePosition(m)).indexOf(e),u=i.size,c=(u-1)*r;return typeof n=="function"?n(l,u):o===1?l*r:c-l*r}const Dx=30,wk=i=>!isNaN(parseFloat(i)),gl={current:void 0};class _k{constructor(e,n={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=r=>{var l;const o=Tn.now();if(this.updatedAt!==o&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(r),this.current!==this.prev&&((l=this.events.change)==null||l.notify(this.current),this.dependents))for(const u of this.dependents)u.dirty()},this.hasAnimated=!1,this.setCurrent(e),this.owner=n.owner}setCurrent(e){this.current=e,this.updatedAt=Tn.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=wk(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,n){this.events[e]||(this.events[e]=new Vp);const r=this.events[e].add(n);return e==="change"?()=>{r(),He.read(()=>{this.events.change.getSize()||this.stop()})}:r}clearListeners(){for(const e in this.events)this.events[e].clear()}attach(e,n){this.passiveEffect=e,this.stopPassiveEffect=n}set(e){this.passiveEffect?this.passiveEffect(e,this.updateAndNotify):this.updateAndNotify(e)}setWithVelocity(e,n,r){this.set(n),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-r}jump(e,n=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,n&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){var e;(e=this.events.change)==null||e.notify(this.current)}addDependent(e){this.dependents||(this.dependents=new Set),this.dependents.add(e)}removeDependent(e){this.dependents&&this.dependents.delete(e)}get(){return gl.current&&gl.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){const e=Tn.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>Dx)return 0;const n=Math.min(this.updatedAt-this.prevUpdatedAt,Dx);return Bp(parseFloat(this.current)-parseFloat(this.prevFrameValue),n)}start(e){return this.stop(),new Promise(n=>{this.hasAnimated=!0,this.animation=e(n),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){var e,n;(e=this.dependents)==null||e.clear(),(n=this.events.destroy)==null||n.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function $i(i,e){return new _k(i,e)}function em(i,e){if(i!=null&&i.inherit&&e){const{inherit:n,...r}=i;return{...e,...r}}return i}function tm(i,e){const n=(i==null?void 0:i[e])??(i==null?void 0:i.default)??i;return n!==i?em(n,i):n}const bk={type:"spring",stiffness:500,damping:25,restSpeed:10},Sk=i=>({type:"spring",stiffness:550,damping:i===0?2*Math.sqrt(550):30,restSpeed:10}),kk={type:"keyframes",duration:.8},Ek={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},Tk=(i,{keyframes:e})=>e.length>2?kk:ga.has(i)?i.startsWith("scale")?Sk(e[1]):bk:Ek,Ck=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed"]);function Pk(i){for(const e in i)if(!Ck.has(e))return!0;return!1}const nm=(i,e,n,r={},o,l)=>u=>{const c=tm(r,i)||{},d=c.delay||r.delay||0;let{elapsed:p=0}=r;p=p-li(d);const m={keyframes:Array.isArray(n)?n:[null,n],ease:"easeOut",velocity:e.getVelocity(),...c,delay:-p,onUpdate:v=>{e.set(v),c.onUpdate&&c.onUpdate(v)},onComplete:()=>{u(),c.onComplete&&c.onComplete()},name:i,motionValue:e,element:l?void 0:o};Pk(c)||Object.assign(m,Tk(i,m)),m.duration&&(m.duration=li(m.duration)),m.repeatDelay&&(m.repeatDelay=li(m.repeatDelay)),m.from!==void 0&&(m.keyframes[0]=m.from);let y=!1;if((m.type===!1||m.duration===0&&!m.repeatDelay)&&(Jh(m),m.delay===0&&(y=!0)),(hs.instantAnimations||hs.skipAnimations||o!=null&&o.shouldSkipAnimations||c.skipAnimations)&&(y=!0,Jh(m),m.delay=0),m.allowFlatten=!c.type&&!c.ease,y&&!l&&e.get()!==void 0){const v=ff(m.keyframes,c);if(v!==void 0){He.update(()=>{m.onUpdate(v),m.onComplete()});return}}return c.isSync?new Hc(m):new vk(m)},jk=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function Nk(i){const e=jk.exec(i);if(!e)return[,];const[,n,r,o]=e;return[`--${n??r}`,o]}function k1(i,e,n=1){const[r,o]=Nk(i);if(!r)return;const l=window.getComputedStyle(e).getPropertyValue(r);if(l){const u=l.trim();return Vv(u)?parseFloat(u):u}return Up(o)?k1(o,e,n+1):o}function Rx(i){const e=[{},{}];return i==null||i.values.forEach((n,r)=>{e[0][r]=n.get(),e[1][r]=n.getVelocity()}),e}function im(i,e,n,r){if(typeof e=="function"){const[o,l]=Rx(r);e=e(n!==void 0?n:i.custom,o,l)}if(typeof e=="string"&&(e=i.variants&&i.variants[e]),typeof e=="function"){const[o,l]=Rx(r);e=e(n!==void 0?n:i.custom,o,l)}return e}function Gs(i,e,n){const r=i.getProps();return im(r,e,n!==void 0?n:r.custom,i)}const E1=new Set(["width","height","top","left","right","bottom",...ma]),ep=i=>Array.isArray(i);function Fk(i,e,n){i.hasValue(e)?i.getValue(e).set(n):i.addValue(e,$i(n))}function Mk(i){return ep(i)?i[i.length-1]||0:i}function Dk(i,e){const n=Gs(i,e);let{transitionEnd:r={},transition:o={},...l}=n||{};l={...l,...r};for(const u in l){const c=Mk(l[u]);Fk(i,u,c)}}const Zt=i=>!!(i&&i.getVelocity);function Rk(i){return!!(Zt(i)&&i.add)}function tp(i,e){const n=i.getValue("willChange");if(Rk(n))return n.add(e);if(!n&&hs.WillChange){const r=new hs.WillChange("auto");i.addValue("willChange",r),r.add(e)}}function rm(i){return i.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}const Lk="framerAppearId",T1="data-"+rm(Lk);function C1(i){return i.props[T1]}function Ak({protectedKeys:i,needsAnimating:e},n){const r=i.hasOwnProperty(n)&&e[n]!==!0;return e[n]=!1,r}function P1(i,e,{delay:n=0,transitionOverride:r,type:o}={}){let{transition:l,transitionEnd:u,...c}=e;const d=i.getDefaultTransition();l=l?em(l,d):d;const p=l==null?void 0:l.reduceMotion,m=l==null?void 0:l.skipAnimations;r&&(l=r);const y=[],v=o&&i.animationState&&i.animationState.getState()[o],w=l==null?void 0:l.path;w&&w.animateVisualElement(i,c,l,n,y);for(const S in c){const b=i.getValue(S,i.latestValues[S]??null),k=c[S];if(k===void 0||v&&Ak(v,S))continue;const C={delay:n,...tm(l||{},S)};m&&(C.skipAnimations=!0);const j=b.get();if(j!==void 0&&!b.isAnimating()&&!Array.isArray(k)&&k===j&&!C.velocity){He.update(()=>b.set(k));continue}let N=!1;if(window.MotionHandoffAnimation){const O=C1(i);if(O){const R=window.MotionHandoffAnimation(O,S,He);R!==null&&(C.startTime=R,N=!0)}}tp(i,S);const P=p??i.shouldReduceMotion;b.start(nm(S,b,k,P&&E1.has(S)?{type:!1}:C,i,N));const L=b.animation;L&&y.push(L)}if(u){const S=()=>He.update(()=>{u&&Dk(i,u)});y.length?Promise.all(y).then(S):S()}return y}function np(i,e,n={}){var d;const r=Gs(i,e,n.type==="exit"?(d=i.presenceContext)==null?void 0:d.custom:void 0);let{transition:o=i.getDefaultTransition()||{}}=r||{};n.transitionOverride&&(o=n.transitionOverride);const l=r?()=>Promise.all(P1(i,r,n)):()=>Promise.resolve(),u=i.variantChildren&&i.variantChildren.size?(p=0)=>{const{delayChildren:m=0,staggerChildren:y,staggerDirection:v}=o;return zk(i,e,p,m,y,v,n)}:()=>Promise.resolve(),{when:c}=o;if(c){const[p,m]=c==="beforeChildren"?[l,u]:[u,l];return p().then(()=>m())}else return Promise.all([l(),u(n.delay)])}function zk(i,e,n=0,r=0,o=0,l=1,u){const c=[];for(const d of i.variantChildren)d.notify("AnimationStart",e),c.push(np(d,e,{...u,delay:n+(typeof r=="function"?0:r)+S1(i.variantChildren,d,r,o,l)}).then(()=>d.notify("AnimationComplete",e)));return Promise.all(c)}function Ok(i,e,n={}){i.notify("AnimationStart",e);let r;if(Array.isArray(e)){const o=e.map(l=>np(i,l,n));r=Promise.all(o)}else if(typeof e=="string")r=np(i,e,n);else{const o=typeof e=="function"?Gs(i,e,n.custom):e;r=Promise.all(P1(i,o,n))}return r.then(()=>{i.notify("AnimationComplete",e)})}const Ik={test:i=>i==="auto",parse:i=>i},j1=i=>e=>e.test(i),N1=[pa,le,fr,kr,pS,hS,Ik],Lx=i=>N1.find(j1(i));function Vk(i){return typeof i=="number"?i===0:i!==null?i==="none"||i==="0"||Hv(i):!0}const Bk=new Set(["brightness","contrast","saturate","opacity"]);function Hk(i){const[e,n]=i.slice(0,-1).split("(");if(e==="drop-shadow")return i;const[r]=n.match($p)||[];if(!r)return i;const o=n.replace(r,"");let l=Bk.has(e)?1:0;return r!==n&&(l*=100),e+"("+l+o+")"}const Wk=/\b([a-z-]*)\(.*?\)/gu,ip={...Xi,getAnimatableNone:i=>{const e=i.match(Wk);return e?e.map(Hk).join(" "):i}},rp={...Xi,getAnimatableNone:i=>{const e=Xi.parse(i);return Xi.createTransformer(i)(e.map(r=>typeof r=="number"?0:typeof r=="object"?{...r,alpha:1}:r))}},Ax={...pa,transform:Math.round},Uk={rotate:kr,pathRotation:kr,rotateX:kr,rotateY:kr,rotateZ:kr,scale:nc,scaleX:nc,scaleY:nc,scaleZ:nc,skew:kr,skewX:kr,skewY:kr,distance:le,translateX:le,translateY:le,translateZ:le,x:le,y:le,z:le,perspective:le,transformPerspective:le,opacity:Fl,originX:bx,originY:bx,originZ:le},Wc={borderWidth:le,borderTopWidth:le,borderRightWidth:le,borderBottomWidth:le,borderLeftWidth:le,borderRadius:le,borderTopLeftRadius:le,borderTopRightRadius:le,borderBottomRightRadius:le,borderBottomLeftRadius:le,width:le,maxWidth:le,height:le,maxHeight:le,top:le,right:le,bottom:le,left:le,inset:le,insetBlock:le,insetBlockStart:le,insetBlockEnd:le,insetInline:le,insetInlineStart:le,insetInlineEnd:le,padding:le,paddingTop:le,paddingRight:le,paddingBottom:le,paddingLeft:le,paddingBlock:le,paddingBlockStart:le,paddingBlockEnd:le,paddingInline:le,paddingInlineStart:le,paddingInlineEnd:le,margin:le,marginTop:le,marginRight:le,marginBottom:le,marginLeft:le,marginBlock:le,marginBlockStart:le,marginBlockEnd:le,marginInline:le,marginInlineStart:le,marginInlineEnd:le,fontSize:le,backgroundPositionX:le,backgroundPositionY:le,...Uk,zIndex:Ax,fillOpacity:Fl,strokeOpacity:Fl,numOctaves:Ax},$k={...Wc,color:Nt,backgroundColor:Nt,outlineColor:Nt,fill:Nt,stroke:Nt,borderColor:Nt,borderTopColor:Nt,borderRightColor:Nt,borderBottomColor:Nt,borderLeftColor:Nt,filter:ip,WebkitFilter:ip,mask:rp,WebkitMask:rp},F1=i=>$k[i],Yk=new Set([ip,rp]);function M1(i,e){let n=F1(i);return Yk.has(n)||(n=Xi),n.getAnimatableNone?n.getAnimatableNone(e):void 0}const Xk=new Set(["auto","none","0"]);function Kk(i,e,n){let r=0,o;for(;r<i.length&&!o;){const l=i[r];typeof l=="string"&&!Xk.has(l)&&sa(l).values.length&&(o=i[r]),r++}if(o&&n)for(const l of e)i[l]=M1(n,o)}class Gk extends Qp{constructor(e,n,r,o,l){super(e,n,r,o,l,!0)}readKeyframes(){const{unresolvedKeyframes:e,element:n,name:r}=this;if(!n||!n.current)return;super.readKeyframes();for(let m=0;m<e.length;m++){let y=e[m];if(typeof y=="string"&&(y=y.trim(),Up(y))){const v=k1(y,n.current);v!==void 0&&(e[m]=v),m===e.length-1&&(this.finalKeyframe=y)}}if(this.resolveNoneKeyframes(),!E1.has(r)||e.length!==2)return;const[o,l]=e,u=Lx(o),c=Lx(l),d=_x(o),p=_x(l);if(d!==p&&is[r]){this.needsMeasurement=!0;return}if(u!==c)if(Nx(u)&&Nx(c))for(let m=0;m<e.length;m++){const y=e[m];typeof y=="string"&&(e[m]=parseFloat(y))}else is[r]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){const{unresolvedKeyframes:e,name:n}=this,r=[];for(let o=0;o<e.length;o++)(e[o]===null||Vk(e[o]))&&r.push(o);r.length&&Kk(e,r,n)}measureInitialState(){const{element:e,unresolvedKeyframes:n,name:r}=this;if(!e||!e.current)return;r==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=is[r](e.measureViewportBox(),window.getComputedStyle(e.current)),n[0]=this.measuredOrigin;const o=n[n.length-1];o!==void 0&&e.getValue(r,o).jump(o,!1)}measureEndState(){var c;const{element:e,name:n,unresolvedKeyframes:r}=this;if(!e||!e.current)return;const o=e.getValue(n);o&&o.jump(this.measuredOrigin,!1);const l=r.length-1,u=r[l];r[l]=is[n](e.measureViewportBox(),window.getComputedStyle(e.current)),u!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=u),(c=this.removedTransforms)!=null&&c.length&&this.removedTransforms.forEach(([d,p])=>{e.getValue(d).set(p)}),this.resolveNoneKeyframes()}}const sm=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"];function D1(i,e,n){if(i==null)return[];if(i instanceof EventTarget)return[i];if(typeof i=="string"){const o=document.querySelectorAll(i);return o?Array.from(o):[]}return Array.from(i).filter(r=>r!=null)}const sp=(i,e)=>e&&typeof i=="number"?e.transform(i):i;function xl(i){return Bv(i)&&"offsetHeight"in i&&!("ownerSVGElement"in i)}const{schedule:oa,cancel:R1}=e1(queueMicrotask,!1),Ui={x:!1,y:!1};function L1(){return Ui.x||Ui.y}function qk(i){return i==="x"||i==="y"?Ui[i]?null:(Ui[i]=!0,()=>{Ui[i]=!1}):Ui.x||Ui.y?null:(Ui.x=Ui.y=!0,()=>{Ui.x=Ui.y=!1})}function A1(i,e){const n=D1(i),r=new AbortController,o={passive:!0,...e,signal:r.signal};return[n,o,()=>r.abort()]}function Qk(i){return!(i.pointerType==="touch"||L1())}function Zk(i,e,n={}){const[r,o,l]=A1(i,n);return r.forEach(u=>{let c=!1,d=!1,p;const m=()=>{u.removeEventListener("pointerleave",S)},y=k=>{p&&(p(k),p=void 0),m()},v=k=>{c=!1,window.removeEventListener("pointerup",v),window.removeEventListener("pointercancel",v),d&&(d=!1,y(k))},w=()=>{c=!0,window.addEventListener("pointerup",v,o),window.addEventListener("pointercancel",v,o)},S=k=>{if(k.pointerType!=="touch"){if(c){d=!0;return}y(k)}},b=k=>{if(!Qk(k))return;d=!1;const C=e(u,k);typeof C=="function"&&(p=C,u.addEventListener("pointerleave",S,o))};u.addEventListener("pointerenter",b,o),u.addEventListener("pointerdown",w,o)}),l}const z1=(i,e)=>e?i===e?!0:z1(i,e.parentElement):!1,om=i=>i.pointerType==="mouse"?typeof i.button!="number"||i.button<=0:i.isPrimary!==!1,Jk=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function eE(i){return Jk.has(i.tagName)||i.isContentEditable===!0}const tE=new Set(["INPUT","SELECT","TEXTAREA"]);function nE(i){return tE.has(i.tagName)||i.isContentEditable===!0}const Sc=new WeakSet;function zx(i){return e=>{e.key==="Enter"&&i(e)}}function fh(i,e){i.dispatchEvent(new PointerEvent("pointer"+e,{isPrimary:!0,bubbles:!0}))}const iE=(i,e)=>{const n=i.currentTarget;if(!n)return;const r=zx(()=>{if(Sc.has(n))return;fh(n,"down");const o=zx(()=>{fh(n,"up")}),l=()=>fh(n,"cancel");n.addEventListener("keyup",o,e),n.addEventListener("blur",l,e)});n.addEventListener("keydown",r,e),n.addEventListener("blur",()=>n.removeEventListener("keydown",r),e)};function Ox(i){return om(i)&&!L1()}const Ix=new WeakSet;function rE(i,e,n={}){const[r,o,l]=A1(i,n),u=c=>{const d=c.currentTarget;if(!Ox(c)||Ix.has(c))return;Sc.add(d),n.stopPropagation&&Ix.add(c);const p=e(d,c),m={...o,capture:!0},y=(S,b)=>{window.removeEventListener("pointerup",v,m),window.removeEventListener("pointercancel",w,m),Sc.has(d)&&Sc.delete(d),Ox(S)&&typeof p=="function"&&p(S,{success:b})},v=S=>{y(S,d===window||d===document||n.useGlobalTarget||z1(d,S.target))},w=S=>{y(S,!1)};window.addEventListener("pointerup",v,m),window.addEventListener("pointercancel",w,m)};return r.forEach(c=>{(n.useGlobalTarget?window:c).addEventListener("pointerdown",u,o),xl(c)&&(c.addEventListener("focus",p=>iE(p,o)),!eE(c)&&!c.hasAttribute("tabindex")&&(c.tabIndex=0))}),l}function am(i){return Bv(i)&&"ownerSVGElement"in i}const kc=new WeakMap;let ts;const O1=(i,e,n)=>(r,o)=>o&&o[0]?o[0][i+"Size"]:am(r)&&"getBBox"in r?r.getBBox()[e]:r[n],sE=O1("inline","width","offsetWidth"),oE=O1("block","height","offsetHeight");function aE({target:i,borderBoxSize:e}){var n;(n=kc.get(i))==null||n.forEach(r=>{r(i,{get width(){return sE(i,e)},get height(){return oE(i,e)}})})}function lE(i){i.forEach(aE)}function uE(){typeof ResizeObserver>"u"||(ts=new ResizeObserver(lE))}function cE(i,e){ts||uE();const n=D1(i);return n.forEach(r=>{let o=kc.get(r);o||(o=new Set,kc.set(r,o)),o.add(e),ts==null||ts.observe(r)}),()=>{n.forEach(r=>{const o=kc.get(r);o==null||o.delete(e),o!=null&&o.size||ts==null||ts.unobserve(r)})}}const Ec=new Set;let $o;function fE(){$o=()=>{const i={get width(){return window.innerWidth},get height(){return window.innerHeight}};Ec.forEach(e=>e(i))},window.addEventListener("resize",$o)}function dE(i){return Ec.add(i),$o||fE(),()=>{Ec.delete(i),!Ec.size&&typeof $o=="function"&&(window.removeEventListener("resize",$o),$o=void 0)}}function op(i,e){return typeof i=="function"?dE(i):cE(i,e)}function I1(i,e){let n;const r=()=>{const{currentTime:o}=e,u=(o===null?0:o.value)/100;n!==u&&i(u),n=u};return He.preUpdate(r,!0),()=>ji(r)}function hE(i){return am(i)&&i.tagName==="svg"}function pE(...i){const e=!Array.isArray(i[0]),n=e?0:-1,r=i[0+n],o=i[1+n],l=i[2+n],u=i[3+n],c=Gp(o,l,u);return e?c(r):c}const mE=[...N1,Nt,Xi],gE=i=>mE.find(j1(i)),Vx=()=>({translate:0,scale:1,origin:0,originPoint:0}),Yo=()=>({x:Vx(),y:Vx()}),Bx=()=>({min:0,max:0}),At=()=>({x:Bx(),y:Bx()}),xE=new WeakMap;function df(i){return i!==null&&typeof i=="object"&&typeof i.start=="function"}function Ml(i){return typeof i=="string"||Array.isArray(i)}const lm=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],um=["initial",...lm];function hf(i){return df(i.animate)||um.some(e=>Ml(i[e]))}function V1(i){return!!(hf(i)||i.variants)}function yE(i,e,n){for(const r in e){const o=e[r],l=n[r];if(Zt(o))i.addValue(r,o);else if(Zt(l))i.addValue(r,$i(o,{owner:i}));else if(l!==o)if(i.hasValue(r)){const u=i.getValue(r);u.liveStyle===!0?u.jump(o):u.hasAnimated||u.set(o)}else{const u=i.getStaticValue(r);i.addValue(r,$i(u!==void 0?u:o,{owner:i}))}}for(const r in n)e[r]===void 0&&i.removeValue(r);return e}const ap={current:null},B1={current:!1},vE=typeof window<"u";function wE(){if(B1.current=!0,!!vE)if(window.matchMedia){const i=window.matchMedia("(prefers-reduced-motion)"),e=()=>ap.current=i.matches;i.addEventListener("change",e),e()}else ap.current=!1}const Hx=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];let Uc={};function H1(i){Uc=i}function _E(){return Uc}class bE{scrapeMotionValuesFromProps(e,n,r){return{}}constructor({parent:e,props:n,presenceContext:r,reducedMotionConfig:o,skipAnimations:l,blockInitialAnimation:u,visualState:c},d={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=Qp,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const w=Tn.now();this.renderScheduledAt<w&&(this.renderScheduledAt=w,He.render(this.render,!1,!0))};const{latestValues:p,renderState:m}=c;this.latestValues=p,this.baseTarget={...p},this.initialValues=n.initial?{...p}:{},this.renderState=m,this.parent=e,this.props=n,this.presenceContext=r,this.depth=e?e.depth+1:0,this.reducedMotionConfig=o,this.skipAnimationsConfig=l,this.options=d,this.blockInitialAnimation=!!u,this.isControllingVariants=hf(n),this.isVariantNode=V1(n),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);const{willChange:y,...v}=this.scrapeMotionValuesFromProps(n,{},this);for(const w in v){const S=v[w];p[w]!==void 0&&Zt(S)&&S.set(p[w])}}mount(e){var n,r;if(this.hasBeenMounted)for(const o in this.initialValues)(n=this.values.get(o))==null||n.jump(this.initialValues[o]),this.latestValues[o]=this.initialValues[o];this.current=e,xE.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((o,l)=>this.bindToMotionValue(l,o)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(B1.current||wE(),this.shouldReduceMotion=ap.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,(r=this.parent)==null||r.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){var e;this.projection&&this.projection.unmount(),ji(this.notifyUpdate),ji(this.render),this.valueSubscriptions.forEach(n=>n()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),(e=this.parent)==null||e.removeChild(this);for(const n in this.events)this.events[n].clear();for(const n in this.features){const r=this.features[n];r&&(r.unmount(),r.isMounted=!1)}this.current=null}addChild(e){this.children.add(e),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(e)}removeChild(e){this.children.delete(e),this.enteringChildren&&this.enteringChildren.delete(e)}bindToMotionValue(e,n){if(this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)(),n.accelerate&&b1.has(e)&&this.current instanceof HTMLElement){const{factory:u,keyframes:c,times:d,ease:p,duration:m}=n.accelerate,y=new w1({element:this.current,name:e,keyframes:c,times:d,ease:p,duration:li(m)}),v=u(y);this.valueSubscriptions.set(e,()=>{v(),y.cancel()});return}const r=ga.has(e);r&&this.onBindTransform&&this.onBindTransform();const o=n.on("change",u=>{this.latestValues[e]=u,this.props.onUpdate&&He.preRender(this.notifyUpdate),r&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()});let l;typeof window<"u"&&window.MotionCheckAppearSync&&(l=window.MotionCheckAppearSync(this,e,n)),this.valueSubscriptions.set(e,()=>{o(),l&&l()})}sortNodePosition(e){return!this.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e="animation";for(e in Uc){const n=Uc[e];if(!n)continue;const{isEnabled:r,Feature:o}=n;if(!this.features[e]&&o&&r(this.props)&&(this.features[e]=new o(this)),this.features[e]){const l=this.features[e];l.isMounted?l.update():(l.mount(),l.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):At()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,n){this.latestValues[e]=n}update(e,n){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=n;for(let r=0;r<Hx.length;r++){const o=Hx[r];this.propEventSubscriptions[o]&&(this.propEventSubscriptions[o](),delete this.propEventSubscriptions[o]);const l="on"+o,u=e[l];u&&(this.propEventSubscriptions[o]=this.on(o,u))}this.prevMotionValues=yE(this,this.scrapeMotionValuesFromProps(e,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(e){const n=this.getClosestVariantNode();if(n)return n.variantChildren&&n.variantChildren.add(e),()=>n.variantChildren.delete(e)}addValue(e,n){const r=this.values.get(e);n!==r&&(r&&this.removeValue(e),this.bindToMotionValue(e,n),this.values.set(e,n),this.latestValues[e]=n.get())}removeValue(e){this.values.delete(e);const n=this.valueSubscriptions.get(e);n&&(n(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,n){if(this.props.values&&this.props.values[e])return this.props.values[e];let r=this.values.get(e);return r===void 0&&n!==void 0&&(r=$i(n===null?void 0:n,{owner:this}),this.addValue(e,r)),r}readValue(e,n){let r=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:this.getBaseTargetFromProps(this.props,e)??this.readValueFromInstance(this.current,e,this.options);return r!=null&&(typeof r=="string"&&(Vv(r)||Hv(r))?r=parseFloat(r):!gE(r)&&Xi.test(n)&&(r=M1(e,n)),this.setBaseTarget(e,Zt(r)?r.get():r)),Zt(r)?r.get():r}setBaseTarget(e,n){this.baseTarget[e]=n}getBaseTarget(e){var l;const{initial:n}=this.props;let r;if(typeof n=="string"||typeof n=="object"){const u=im(this.props,n,(l=this.presenceContext)==null?void 0:l.custom);u&&(r=u[e])}if(n&&r!==void 0)return r;const o=this.getBaseTargetFromProps(this.props,e);return o!==void 0&&!Zt(o)?o:this.initialValues[e]!==void 0&&r===void 0?void 0:this.baseTarget[e]}on(e,n){return this.events[e]||(this.events[e]=new Vp),this.events[e].add(n)}notify(e,...n){this.events[e]&&this.events[e].notify(...n)}scheduleRenderMicrotask(){oa.render(this.render)}}class W1 extends bE{constructor(){super(...arguments),this.KeyframeResolver=Gk}sortInstanceNodePosition(e,n){return e.compareDocumentPosition(n)&2?1:-1}getBaseTargetFromProps(e,n){const r=e.style;return r?r[n]:void 0}removeValueFromRenderState(e,{vars:n,style:r}){delete n[e],delete r[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:e}=this.props;Zt(e)&&(this.childSubscription=e.on("change",n=>{this.current&&(this.current.textContent=`${n}`)}))}}class ys{constructor(e){this.isMounted=!1,this.node=e}update(){}}function U1({top:i,left:e,right:n,bottom:r}){return{x:{min:e,max:n},y:{min:i,max:r}}}function SE({x:i,y:e}){return{top:e.min,right:i.max,bottom:e.max,left:i.min}}function kE(i,e){if(!e)return i;const n=e({x:i.left,y:i.top}),r=e({x:i.right,y:i.bottom});return{top:n.y,left:n.x,bottom:r.y,right:r.x}}function dh(i){return i===void 0||i===1}function lp({scale:i,scaleX:e,scaleY:n}){return!dh(i)||!dh(e)||!dh(n)}function Os(i){return lp(i)||$1(i)||i.z||i.rotate||i.rotateX||i.rotateY||i.skewX||i.skewY}function $1(i){return Wx(i.x)||Wx(i.y)}function Wx(i){return i&&i!=="0%"}function $c(i,e,n){const r=i-n,o=e*r;return n+o}function Ux(i,e,n,r,o){return o!==void 0&&(i=$c(i,o,r)),$c(i,n,r)+e}function up(i,e=0,n=1,r,o){i.min=Ux(i.min,e,n,r,o),i.max=Ux(i.max,e,n,r,o)}function Y1(i,{x:e,y:n}){up(i.x,e.translate,e.scale,e.originPoint),up(i.y,n.translate,n.scale,n.originPoint)}const $x=.999999999999,Yx=1.0000000000001;function EE(i,e,n,r=!1){var c;const o=n.length;if(!o)return;e.x=e.y=1;let l,u;for(let d=0;d<o;d++){l=n[d],u=l.projectionDelta;const{visualElement:p}=l.options;p&&p.props.style&&p.props.style.display==="contents"||(r&&l.options.layoutScroll&&l.scroll&&l!==l.root&&(ar(i.x,-l.scroll.offset.x),ar(i.y,-l.scroll.offset.y)),u&&(e.x*=u.x.scale,e.y*=u.y.scale,Y1(i,u)),r&&Os(l.latestValues)&&Tc(i,l.latestValues,(c=l.layout)==null?void 0:c.layoutBox))}e.x<Yx&&e.x>$x&&(e.x=1),e.y<Yx&&e.y>$x&&(e.y=1)}function ar(i,e){i.min+=e,i.max+=e}function Xx(i,e,n,r,o=.5){const l=qe(i.min,i.max,o);up(i,e,n,l,r)}function Kx(i,e){return typeof i=="string"?parseFloat(i)/100*(e.max-e.min):i}function Tc(i,e,n){const r=n??i;Xx(i.x,Kx(e.x,r.x),e.scaleX,e.scale,e.originX),Xx(i.y,Kx(e.y,r.y),e.scaleY,e.scale,e.originY)}function X1(i,e){return U1(kE(i.getBoundingClientRect(),e))}function TE(i,e,n){const r=X1(i,n),{scroll:o}=e;return o&&(ar(r.x,o.offset.x),ar(r.y,o.offset.y)),r}const CE={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},PE=ma.length;function jE(i,e,n){let r="",o=!0;for(let u=0;u<PE;u++){const c=ma[u],d=i[c];if(d===void 0)continue;let p=!0;if(typeof d=="number")p=d===(c.startsWith("scale")?1:0);else{const m=parseFloat(d);p=c.startsWith("scale")?m===1:m===0}if(!p||n){const m=sp(d,Wc[c]);if(!p){o=!1;const y=CE[c]||c;r+=`${y}(${m}) `}n&&(e[c]=m)}}const l=i.pathRotation;return l&&(o=!1,r+=`rotate(${sp(l,Wc.pathRotation)}) `),r=r.trim(),n?r=n(e,o?"":r):o&&(r="none"),r}function cm(i,e,n){const{style:r,vars:o,transformOrigin:l}=i;let u=!1,c=!1;for(const d in e){const p=e[d];if(ga.has(d)){u=!0;continue}else if(n1(d)){o[d]=p;continue}else{const m=sp(p,Wc[d]);d.startsWith("origin")?(c=!0,l[d]=m):r[d]=m}}if(e.transform||(u||n?r.transform=jE(e,i.transform,n):r.transform&&(r.transform="none")),c){const{originX:d="50%",originY:p="50%",originZ:m=0}=l;r.transformOrigin=`${d} ${p} ${m}`}}function K1(i,{style:e,vars:n},r,o){const l=i.style;let u;for(u in e)l[u]=e[u];o==null||o.applyProjectionStyles(l,r);for(u in n)l.setProperty(u,n[u])}function Gx(i,e){return e.max===e.min?0:i/(e.max-e.min)*100}const Qa={correct:(i,e)=>{if(!e.target)return i;if(typeof i=="string")if(le.test(i))i=parseFloat(i);else return i;const n=Gx(i,e.target.x),r=Gx(i,e.target.y);return`${n}% ${r}%`}},NE={correct:(i,{treeScale:e,projectionDelta:n})=>{const r=i,o=Xi.parse(i);if(o.length>5)return r;const l=Xi.createTransformer(i),u=typeof o[0]!="number"?1:0,c=n.x.scale*e.x,d=n.y.scale*e.y;o[0+u]/=c,o[1+u]/=d;const p=qe(c,d,.5);return typeof o[2+u]=="number"&&(o[2+u]/=p),typeof o[3+u]=="number"&&(o[3+u]/=p),l(o)}},cp={borderRadius:{...Qa,applyTo:[...sm]},borderTopLeftRadius:Qa,borderTopRightRadius:Qa,borderBottomLeftRadius:Qa,borderBottomRightRadius:Qa,boxShadow:NE};function G1(i,{layout:e,layoutId:n}){return ga.has(i)||i.startsWith("origin")||(e||n!==void 0)&&(!!cp[i]||i==="opacity")}function fm(i,e,n){var u;const r=i.style,o=e==null?void 0:e.style,l={};if(!r)return l;for(const c in r)(Zt(r[c])||o&&Zt(o[c])||G1(c,i)||((u=n==null?void 0:n.getValue(c))==null?void 0:u.liveStyle)!==void 0)&&(l[c]=r[c]);return l}function FE(i){return window.getComputedStyle(i)}class ME extends W1{constructor(){super(...arguments),this.type="html",this.renderInstance=K1}mount(e){cf(!!e.style),super.mount(e)}readValueFromInstance(e,n){var r;if(ga.has(n))return(r=this.projection)!=null&&r.isProjecting?Kh(n):ZS(e,n);{const o=FE(e),l=(n1(n)?o.getPropertyValue(n):o[n])||0;return typeof l=="string"?l.trim():l}}measureInstanceViewportBox(e,{transformPagePoint:n}){return X1(e,n)}build(e,n,r){cm(e,n,r.transformTemplate)}scrapeMotionValuesFromProps(e,n,r){return fm(e,n,r)}}const DE={offset:"stroke-dashoffset",array:"stroke-dasharray"},RE={offset:"strokeDashoffset",array:"strokeDasharray"};function LE(i,e,n=1,r=0,o=!0){i.pathLength=1;const l=o?DE:RE;i[l.offset]=`${-r}`,i[l.array]=`${e} ${n}`}const AE=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function q1(i,{attrX:e,attrY:n,attrScale:r,pathLength:o,pathSpacing:l=1,pathOffset:u=0,...c},d,p,m){if(cm(i,c,p),d){i.style.viewBox&&(i.attrs.viewBox=i.style.viewBox);return}i.attrs=i.style,i.style={};const{attrs:y,style:v}=i;y.transform&&(v.transform=y.transform,delete y.transform),(v.transform||y.transformOrigin)&&(v.transformOrigin=y.transformOrigin??"50% 50%",delete y.transformOrigin),v.transform&&(v.transformBox=(m==null?void 0:m.transformBox)??"fill-box",delete y.transformBox);for(const w of AE)y[w]!==void 0&&(v[w]=y[w],delete y[w]);e!==void 0&&(y.x=e),n!==void 0&&(y.y=n),r!==void 0&&(y.scale=r),o!==void 0&&LE(y,o,l,u,!1)}const Q1=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]),Z1=i=>typeof i=="string"&&i.toLowerCase()==="svg";function zE(i,e,n,r){K1(i,e,void 0,r);for(const o in e.attrs)i.setAttribute(Q1.has(o)?o:rm(o),e.attrs[o])}function J1(i,e,n){const r=fm(i,e,n);for(const o in i)if(Zt(i[o])||Zt(e[o])){const l=ma.indexOf(o)!==-1?"attr"+o.charAt(0).toUpperCase()+o.substring(1):o;r[l]=i[o]}return r}class OE extends W1{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=At}getBaseTargetFromProps(e,n){return e[n]}readValueFromInstance(e,n){if(ga.has(n)){const r=F1(n);return r&&r.default||0}return n=Q1.has(n)?n:rm(n),e.getAttribute(n)}scrapeMotionValuesFromProps(e,n,r){return J1(e,n,r)}build(e,n,r){q1(e,n,this.isSVGTag,r.transformTemplate,r.style)}renderInstance(e,n,r,o){zE(e,n,r,o)}mount(e){this.isSVGTag=Z1(e.tagName),super.mount(e)}}const IE=um.length;function ew(i){if(!i)return;if(!i.isControllingVariants){const n=i.parent?ew(i.parent)||{}:{};return i.props.initial!==void 0&&(n.initial=i.props.initial),n}const e={};for(let n=0;n<IE;n++){const r=um[n],o=i.props[r];(Ml(o)||o===!1)&&(e[r]=o)}return e}function tw(i,e){if(!Array.isArray(e))return!1;const n=e.length;if(n!==i.length)return!1;for(let r=0;r<n;r++)if(e[r]!==i[r])return!1;return!0}const VE=[...lm].reverse(),BE=lm.length;function HE(i){return e=>Promise.all(e.map(({animation:n,options:r})=>Ok(i,n,r)))}function WE(i){let e=HE(i),n=qx(),r=!0,o=!1;const l=p=>(m,y)=>{var w;const v=Gs(i,y,p==="exit"?(w=i.presenceContext)==null?void 0:w.custom:void 0);if(v){const{transition:S,transitionEnd:b,...k}=v;m={...m,...k,...b}}return m};function u(p){e=p(i)}function c(p){const{props:m}=i,y=ew(i.parent)||{},v=[],w=new Set;let S={},b=1/0;for(let C=0;C<BE;C++){const j=VE[C],N=n[j],P=m[j]!==void 0?m[j]:y[j],L=Ml(P),O=j===p?N.isActive:null;O===!1&&(b=C);let R=P===y[j]&&P!==m[j]&&L;if(R&&(r||o)&&i.manuallyAnimateOnMount&&(R=!1),N.protectedKeys={...S},!N.isActive&&O===null||!P&&!N.prevProp||df(P)||typeof P=="boolean")continue;if(j==="exit"&&N.isActive&&O!==!0){N.prevResolvedValues&&(S={...S,...N.prevResolvedValues});continue}const I=UE(N.prevProp,P);let H=I||j===p&&N.isActive&&!R&&L||C>b&&L,z=!1;const J=Array.isArray(P)?P:[P];let Y=J.reduce(l(j),{});O===!1&&(Y={});const{prevResolvedValues:he={}}=N,se={...he,...Y},pe=U=>{H=!0,w.has(U)&&(z=!0,w.delete(U)),N.needsAnimating[U]=!0;const Q=i.getValue(U);Q&&(Q.liveStyle=!1)};for(const U in se){const Q=Y[U],T=he[U];if(S.hasOwnProperty(U))continue;let M=!1;ep(Q)&&ep(T)?M=!tw(Q,T)||I:M=Q!==T,M?Q!=null?pe(U):w.add(U):Q!==void 0&&w.has(U)?pe(U):N.protectedKeys[U]=!0}N.prevProp=P,N.prevResolvedValues=Y,N.isActive&&(S={...S,...Y}),(r||o)&&i.blockInitialAnimation&&(H=!1);const ce=R&&I;H&&(!ce||z)&&v.push(...J.map(U=>{const Q={type:j};if(typeof U=="string"&&(r||o)&&!ce&&i.manuallyAnimateOnMount&&i.parent){const{parent:T}=i,M=Gs(T,U);if(T.enteringChildren&&M){const{delayChildren:$}=M.transition||{};Q.delay=S1(T.enteringChildren,i,$)}}return{animation:U,options:Q}}))}if(w.size){const C={};if(typeof m.initial!="boolean"){const j=Gs(i,Array.isArray(m.initial)?m.initial[0]:m.initial);j&&j.transition&&(C.transition=j.transition)}w.forEach(j=>{const N=i.getBaseTarget(j),P=i.getValue(j);P&&(P.liveStyle=!0),C[j]=N??null}),v.push({animation:C})}let k=!!v.length;return r&&(m.initial===!1||m.initial===m.animate)&&!i.manuallyAnimateOnMount&&(k=!1),r=!1,o=!1,k?e(v):Promise.resolve()}function d(p,m){var v;if(n[p].isActive===m)return Promise.resolve();(v=i.variantChildren)==null||v.forEach(w=>{var S;return(S=w.animationState)==null?void 0:S.setActive(p,m)}),n[p].isActive=m;const y=c(p);for(const w in n)n[w].protectedKeys={};return y}return{animateChanges:c,setActive:d,setAnimateFunction:u,getState:()=>n,reset:()=>{n=qx(),o=!0}}}function UE(i,e){return typeof e=="string"?e!==i:Array.isArray(e)?!tw(e,i):!1}function Ls(i=!1){return{isActive:i,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function qx(){return{animate:Ls(!0),whileInView:Ls(),whileHover:Ls(),whileTap:Ls(),whileDrag:Ls(),whileFocus:Ls(),exit:Ls()}}function fp(i,e){i.min=e.min,i.max=e.max}function Hi(i,e){fp(i.x,e.x),fp(i.y,e.y)}function Qx(i,e){i.translate=e.translate,i.scale=e.scale,i.originPoint=e.originPoint,i.origin=e.origin}const nw=1e-4,$E=1-nw,YE=1+nw,iw=.01,XE=0-iw,KE=0+iw;function Cn(i){return i.max-i.min}function GE(i,e,n){return Math.abs(i-e)<=n}function Zx(i,e,n,r=.5){i.origin=r,i.originPoint=qe(e.min,e.max,i.origin),i.scale=Cn(n)/Cn(e),i.translate=qe(n.min,n.max,i.origin)-i.originPoint,(i.scale>=$E&&i.scale<=YE||isNaN(i.scale))&&(i.scale=1),(i.translate>=XE&&i.translate<=KE||isNaN(i.translate))&&(i.translate=0)}function yl(i,e,n,r){Zx(i.x,e.x,n.x,r?r.originX:void 0),Zx(i.y,e.y,n.y,r?r.originY:void 0)}function Jx(i,e,n,r=0){const o=r?qe(n.min,n.max,r):n.min;i.min=o+e.min,i.max=i.min+Cn(e)}function qE(i,e,n,r){Jx(i.x,e.x,n.x,r==null?void 0:r.x),Jx(i.y,e.y,n.y,r==null?void 0:r.y)}function ey(i,e,n,r=0){const o=r?qe(n.min,n.max,r):n.min;i.min=e.min-o,i.max=i.min+Cn(e)}function Yc(i,e,n,r){ey(i.x,e.x,n.x,r==null?void 0:r.x),ey(i.y,e.y,n.y,r==null?void 0:r.y)}function ty(i,e,n,r,o){return i-=e,i=$c(i,1/n,r),o!==void 0&&(i=$c(i,1/o,r)),i}function QE(i,e=0,n=1,r=.5,o,l=i,u=i){if(fr.test(e)&&(e=parseFloat(e),e=qe(u.min,u.max,e/100)-u.min),typeof e!="number")return;let c=qe(l.min,l.max,r);i===l&&(c-=e),i.min=ty(i.min,e,n,c,o),i.max=ty(i.max,e,n,c,o)}function ny(i,e,[n,r,o],l,u){QE(i,e[n],e[r],e[o],e.scale,l,u)}const ZE=["x","scaleX","originX"],JE=["y","scaleY","originY"];function iy(i,e,n,r){ny(i.x,e,ZE,n?n.x:void 0,r?r.x:void 0),ny(i.y,e,JE,n?n.y:void 0,r?r.y:void 0)}function ry(i){return i.translate===0&&i.scale===1}function rw(i){return ry(i.x)&&ry(i.y)}function sy(i,e){return i.min===e.min&&i.max===e.max}function eT(i,e){return sy(i.x,e.x)&&sy(i.y,e.y)}function oy(i,e){return Math.round(i.min)===Math.round(e.min)&&Math.round(i.max)===Math.round(e.max)}function sw(i,e){return oy(i.x,e.x)&&oy(i.y,e.y)}function ay(i){return Cn(i.x)/Cn(i.y)}function ly(i,e){return i.translate===e.translate&&i.scale===e.scale&&i.originPoint===e.originPoint}function rr(i){return[i("x"),i("y")]}function tT(i,e,n){let r="";const o=i.x.translate/e.x,l=i.y.translate/e.y,u=(n==null?void 0:n.z)||0;if((o||l||u)&&(r=`translate3d(${o}px, ${l}px, ${u}px) `),(e.x!==1||e.y!==1)&&(r+=`scale(${1/e.x}, ${1/e.y}) `),n){const{transformPerspective:p,rotate:m,pathRotation:y,rotateX:v,rotateY:w,skewX:S,skewY:b}=n;p&&(r=`perspective(${p}px) ${r}`),m&&(r+=`rotate(${m}deg) `),y&&(r+=`rotate(${y}deg) `),v&&(r+=`rotateX(${v}deg) `),w&&(r+=`rotateY(${w}deg) `),S&&(r+=`skewX(${S}deg) `),b&&(r+=`skewY(${b}deg) `)}const c=i.x.scale*e.x,d=i.y.scale*e.y;return(c!==1||d!==1)&&(r+=`scale(${c}, ${d})`),r||"none"}const nT=sm.length,uy=i=>typeof i=="string"?parseFloat(i):i,cy=i=>typeof i=="number"||le.test(i);function iT(i,e,n,r,o,l){o?(i.opacity=qe(0,n.opacity??1,rT(r)),i.opacityExit=qe(e.opacity??1,0,sT(r))):l&&(i.opacity=qe(e.opacity??1,n.opacity??1,r));for(let u=0;u<nT;u++){const c=sm[u];let d=fy(e,c),p=fy(n,c);if(d===void 0&&p===void 0)continue;d||(d=0),p||(p=0),d===0||p===0||cy(d)===cy(p)?(i[c]=Math.max(qe(uy(d),uy(p),r),0),(fr.test(p)||fr.test(d))&&(i[c]+="%")):i[c]=p}(e.rotate||n.rotate)&&(i.rotate=qe(e.rotate||0,n.rotate||0,r))}function fy(i,e){return i[e]!==void 0?i[e]:i.borderRadius}const rT=ow(0,.5,qv),sT=ow(.5,.95,Bn);function ow(i,e,n){return r=>r<i?0:r>e?1:n(ra(i,e,r))}function oT(i,e,n){const r=Zt(i)?i:$i(i);return r.start(nm("",r,e,n)),r.animation}function Dl(i,e,n,r={passive:!0}){return i.addEventListener(e,n,r),()=>i.removeEventListener(e,n,r)}const aT=(i,e)=>i.depth-e.depth;class lT{constructor(){this.children=[],this.isDirty=!1}add(e){Ip(this.children,e),this.isDirty=!0}remove(e){Oc(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(aT),this.isDirty=!1,this.children.forEach(e)}}function uT(i,e){const n=Tn.now(),r=({timestamp:o})=>{const l=o-n;l>=e&&(ji(r),i(l-e))};return He.setup(r,!0),()=>ji(r)}function Cc(i){return Zt(i)?i.get():i}class cT{constructor(){this.members=[]}add(e){Ip(this.members,e);for(let n=this.members.length-1;n>=0;n--){const r=this.members[n];if(r===e||r===this.lead||r===this.prevLead)continue;const o=r.instance;(!o||o.isConnected===!1)&&!r.snapshot&&(Oc(this.members,r),r.unmount())}e.scheduleRender()}remove(e){if(Oc(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){const n=this.members[this.members.length-1];n&&this.promote(n)}}relegate(e){var n;for(let r=this.members.indexOf(e)-1;r>=0;r--){const o=this.members[r];if(o.isPresent!==!1&&((n=o.instance)==null?void 0:n.isConnected)!==!1)return this.promote(o),!0}return!1}promote(e,n){var o;const r=this.lead;if(e!==r&&(this.prevLead=r,this.lead=e,e.show(),r)){r.updateSnapshot(),e.scheduleRender();const{layoutDependency:l}=r.options,{layoutDependency:u}=e.options;(l===void 0||l!==u)&&(e.resumeFrom=r,n&&(r.preserveOpacity=!0),r.snapshot&&(e.snapshot=r.snapshot,e.snapshot.latestValues=r.animationValues||r.latestValues),(o=e.root)!=null&&o.isUpdating&&(e.isLayoutDirty=!0)),e.options.crossfade===!1&&r.hide()}}exitAnimationComplete(){this.members.forEach(e=>{var n,r,o,l,u;(r=(n=e.options).onExitComplete)==null||r.call(n),(u=(o=e.resumingFrom)==null?void 0:(l=o.options).onExitComplete)==null||u.call(l)})}scheduleRender(){this.members.forEach(e=>e.instance&&e.scheduleRender(!1))}removeLeadSnapshot(){var e;(e=this.lead)!=null&&e.snapshot&&(this.lead.snapshot=void 0)}}const Pc={hasAnimatedSinceResize:!0,hasEverUpdated:!1},hh=["","X","Y","Z"],fT=1e3;let dT=0;function ph(i,e,n,r){const{latestValues:o}=e;o[i]&&(n[i]=o[i],e.setStaticValue(i,0),r&&(r[i]=0))}function aw(i){if(i.hasCheckedOptimisedAppear=!0,i.root===i)return;const{visualElement:e}=i.options;if(!e)return;const n=C1(e);if(window.MotionHasOptimisedAnimation(n,"transform")){const{layout:o,layoutId:l}=i.options;window.MotionCancelOptimisedAnimation(n,"transform",He,!(o||l))}const{parent:r}=i;r&&!r.hasCheckedOptimisedAppear&&aw(r)}function lw({attachResizeListener:i,defaultParent:e,measureScroll:n,checkIsScrollRoot:r,resetTransform:o}){return class{constructor(u={},c=e==null?void 0:e()){this.id=dT++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,this.nodes.forEach(mT),this.nodes.forEach(_T),this.nodes.forEach(bT),this.nodes.forEach(gT)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=u,this.root=c?c.root||c:this,this.path=c?[...c.path,c]:[],this.parent=c,this.depth=c?c.depth+1:0;for(let d=0;d<this.path.length;d++)this.path[d].shouldResetTransform=!0;this.root===this&&(this.nodes=new lT)}addEventListener(u,c){return this.eventHandlers.has(u)||this.eventHandlers.set(u,new Vp),this.eventHandlers.get(u).add(c)}notifyListeners(u,...c){const d=this.eventHandlers.get(u);d&&d.notify(...c)}hasListeners(u){return this.eventHandlers.has(u)}mount(u){if(this.instance)return;this.isSVG=am(u)&&!hE(u),this.instance=u;const{layoutId:c,layout:d,visualElement:p}=this.options;if(p&&!p.current&&p.mount(u),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(d||c)&&(this.isLayoutDirty=!0),i){let m,y=0;const v=()=>this.root.updateBlockedByResize=!1;He.read(()=>{y=window.innerWidth}),i(u,()=>{const w=window.innerWidth;w!==y&&(y=w,this.root.updateBlockedByResize=!0,m&&m(),m=uT(v,250),Pc.hasAnimatedSinceResize&&(Pc.hasAnimatedSinceResize=!1,this.nodes.forEach(py)))})}c&&this.root.registerSharedNode(c,this),this.options.animate!==!1&&p&&(c||d)&&this.addEventListener("didUpdate",({delta:m,hasLayoutChanged:y,hasRelativeLayoutChanged:v,layout:w})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const S=this.options.transition||p.getDefaultTransition()||CT,{onLayoutAnimationStart:b,onLayoutAnimationComplete:k}=p.getProps(),C=!this.targetLayout||!sw(this.targetLayout,w),j=!y&&v;if(this.options.layoutRoot||this.resumeFrom||j||y&&(C||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);const N={...tm(S,"layout"),onPlay:b,onComplete:k};(p.shouldReduceMotion||this.options.layoutRoot)&&(N.delay=0,N.type=!1),this.startAnimation(N),this.setAnimationOrigin(m,j,N.path)}else y||py(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=w})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const u=this.getStack();u&&u.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),ji(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(ST),this.animationId++)}getTransformTemplate(){const{visualElement:u}=this.options;return u&&u.getProps().transformTemplate}willUpdate(u=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&aw(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let m=0;m<this.path.length;m++){const y=this.path[m];y.shouldResetTransform=!0,(typeof y.latestValues.x=="string"||typeof y.latestValues.y=="string")&&(y.isLayoutDirty=!0),y.updateScroll("snapshot"),y.options.layoutRoot&&y.willUpdate(!1)}const{layoutId:c,layout:d}=this.options;if(c===void 0&&!d)return;const p=this.getTransformTemplate();this.prevTransformTemplateValue=p?p(this.latestValues,""):void 0,this.updateSnapshot(),u&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){const d=this.updateBlockedByResize;this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),d&&this.nodes.forEach(yT),this.nodes.forEach(dy);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(hy);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(vT),this.nodes.forEach(wT),this.nodes.forEach(hT),this.nodes.forEach(pT)):this.nodes.forEach(hy),this.clearAllSnapshots();const c=Tn.now();Xt.delta=Ki(0,1e3/60,c-Xt.timestamp),Xt.timestamp=c,Xt.isProcessing=!0,sh.update.process(Xt),sh.preRender.process(Xt),sh.render.process(Xt),Xt.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,oa.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(xT),this.sharedNodes.forEach(kT)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,He.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){He.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!Cn(this.snapshot.measuredBox.x)&&!Cn(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let d=0;d<this.path.length;d++)this.path[d].updateScroll();const u=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected||(this.layoutCorrected=At()),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:c}=this.options;c&&c.notify("LayoutMeasure",this.layout.layoutBox,u?u.layoutBox:void 0)}updateScroll(u="measure"){let c=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===u&&(c=!1),c&&this.instance){const d=r(this.instance);this.scroll={animationId:this.root.animationId,phase:u,isRoot:d,offset:n(this.instance),wasRoot:this.scroll?this.scroll.isRoot:d}}}resetTransform(){if(!o)return;const u=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,c=this.projectionDelta&&!rw(this.projectionDelta),d=this.getTransformTemplate(),p=d?d(this.latestValues,""):void 0,m=p!==this.prevTransformTemplateValue;u&&this.instance&&(c||Os(this.latestValues)||m)&&(o(this.instance,p),this.shouldResetTransform=!1,this.scheduleRender())}measure(u=!0){const c=this.measurePageBox();let d=this.removeElementScroll(c);return u&&(d=this.removeTransform(d)),PT(d),{animationId:this.root.animationId,measuredBox:c,layoutBox:d,latestValues:{},source:this.id}}measurePageBox(){var p;const{visualElement:u}=this.options;if(!u)return At();const c=u.measureViewportBox();if(!(((p=this.scroll)==null?void 0:p.wasRoot)||this.path.some(jT))){const{scroll:m}=this.root;m&&(ar(c.x,m.offset.x),ar(c.y,m.offset.y))}return c}removeElementScroll(u){var d;const c=At();if(Hi(c,u),(d=this.scroll)!=null&&d.wasRoot)return c;for(let p=0;p<this.path.length;p++){const m=this.path[p],{scroll:y,options:v}=m;m!==this.root&&y&&v.layoutScroll&&(y.wasRoot&&Hi(c,u),ar(c.x,y.offset.x),ar(c.y,y.offset.y))}return c}applyTransform(u,c=!1,d){var m,y;const p=d||At();Hi(p,u);for(let v=0;v<this.path.length;v++){const w=this.path[v];!c&&w.options.layoutScroll&&w.scroll&&w!==w.root&&(ar(p.x,-w.scroll.offset.x),ar(p.y,-w.scroll.offset.y)),Os(w.latestValues)&&Tc(p,w.latestValues,(m=w.layout)==null?void 0:m.layoutBox)}return Os(this.latestValues)&&Tc(p,this.latestValues,(y=this.layout)==null?void 0:y.layoutBox),p}removeTransform(u){var d;const c=At();Hi(c,u);for(let p=0;p<this.path.length;p++){const m=this.path[p];if(!Os(m.latestValues))continue;let y;m.instance&&(lp(m.latestValues)&&m.updateSnapshot(),y=At(),Hi(y,m.measurePageBox())),iy(c,m.latestValues,(d=m.snapshot)==null?void 0:d.layoutBox,y)}return Os(this.latestValues)&&iy(c,this.latestValues),c}setTargetDelta(u){this.targetDelta=u,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(u){this.options={...this.options,...u,crossfade:u.crossfade!==void 0?u.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==Xt.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(u=!1){var w;const c=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=c.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=c.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=c.isSharedProjectionDirty);const d=!!this.resumingFrom||this!==c;if(!(u||d&&this.isSharedProjectionDirty||this.isProjectionDirty||(w=this.parent)!=null&&w.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:m,layoutId:y}=this.options;if(!this.layout||!(m||y))return;this.resolvedRelativeTargetAt=Xt.timestamp;const v=this.getClosestProjectingParent();v&&this.linkedParentVersion!==v.layoutVersion&&!v.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&v&&v.layout?this.createRelativeTarget(v,this.layout.layoutBox,v.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=At(),this.targetWithTransforms=At()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),qE(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target):Hi(this.target,this.layout.layoutBox),Y1(this.target,this.targetDelta)):Hi(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&v&&!!v.resumingFrom==!!this.resumingFrom&&!v.options.layoutScroll&&v.target&&this.animationProgress!==1?this.createRelativeTarget(v,this.target,v.target):this.relativeParent=this.relativeTarget=void 0))}getClosestProjectingParent(){if(!(!this.parent||lp(this.parent.latestValues)||$1(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(u,c,d){this.relativeParent=u,this.linkedParentVersion=u.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=At(),this.relativeTargetOrigin=At(),Yc(this.relativeTargetOrigin,c,d,this.options.layoutAnchor||void 0),Hi(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){var S;const u=this.getLead(),c=!!this.resumingFrom||this!==u;let d=!0;if((this.isProjectionDirty||(S=this.parent)!=null&&S.isProjectionDirty)&&(d=!1),c&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(d=!1),this.resolvedRelativeTargetAt===Xt.timestamp&&(d=!1),d)return;const{layout:p,layoutId:m}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(p||m))return;Hi(this.layoutCorrected,this.layout.layoutBox);const y=this.treeScale.x,v=this.treeScale.y;EE(this.layoutCorrected,this.treeScale,this.path,c),u.layout&&!u.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(u.target=u.layout.layoutBox,u.targetWithTransforms=At());const{target:w}=u;if(!w){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(Qx(this.prevProjectionDelta.x,this.projectionDelta.x),Qx(this.prevProjectionDelta.y,this.projectionDelta.y)),yl(this.projectionDelta,this.layoutCorrected,w,this.latestValues),(this.treeScale.x!==y||this.treeScale.y!==v||!ly(this.projectionDelta.x,this.prevProjectionDelta.x)||!ly(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",w))}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(u=!0){var c;if((c=this.options.visualElement)==null||c.scheduleRender(),u){const d=this.getStack();d&&d.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=Yo(),this.projectionDelta=Yo(),this.projectionDeltaWithTransform=Yo()}setAnimationOrigin(u,c=!1,d){const p=this.snapshot,m=p?p.latestValues:{},y={...this.latestValues},v=Yo();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!c;const w=At(),S=p?p.source:void 0,b=this.layout?this.layout.source:void 0,k=S!==b,C=this.getStack(),j=!C||C.members.length<=1,N=!!(k&&!j&&this.options.crossfade===!0&&!this.path.some(TT));this.animationProgress=0;let P;const L=d==null?void 0:d.interpolateProjection(u);this.mixTargetDelta=O=>{const R=O/1e3,I=L==null?void 0:L(R);I?(v.x.translate=I.x,v.x.scale=qe(u.x.scale,1,R),v.x.origin=u.x.origin,v.x.originPoint=u.x.originPoint,v.y.translate=I.y,v.y.scale=qe(u.y.scale,1,R),v.y.origin=u.y.origin,v.y.originPoint=u.y.originPoint):(my(v.x,u.x,R),my(v.y,u.y,R)),this.setTargetDelta(v),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(Yc(w,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0),ET(this.relativeTarget,this.relativeTargetOrigin,w,R),P&&eT(this.relativeTarget,P)&&(this.isProjectionDirty=!1),P||(P=At()),Hi(P,this.relativeTarget)),k&&(this.animationValues=y,iT(y,m,this.latestValues,R,N,j)),I&&I.rotate!==void 0&&(this.animationValues||(this.animationValues=y),this.animationValues.pathRotation=I.rotate),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=R},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(u){var c,d,p;this.notifyListeners("animationStart"),(c=this.currentAnimation)==null||c.stop(),(p=(d=this.resumingFrom)==null?void 0:d.currentAnimation)==null||p.stop(),this.pendingAnimation&&(ji(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=He.update(()=>{Pc.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=$i(0)),this.motionValue.jump(0,!1),this.currentAnimation=oT(this.motionValue,[0,1e3],{...u,velocity:0,isSync:!0,onUpdate:m=>{this.mixTargetDelta(m),u.onUpdate&&u.onUpdate(m)},onComplete:()=>{u.onComplete&&u.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const u=this.getStack();u&&u.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(fT),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const u=this.getLead();let{targetWithTransforms:c,target:d,layout:p,latestValues:m}=u;if(!(!c||!d||!p)){if(this!==u&&this.layout&&p&&uw(this.options.animationType,this.layout.layoutBox,p.layoutBox)){d=this.target||At();const y=Cn(this.layout.layoutBox.x);d.x.min=u.target.x.min,d.x.max=d.x.min+y;const v=Cn(this.layout.layoutBox.y);d.y.min=u.target.y.min,d.y.max=d.y.min+v}Hi(c,d),Tc(c,m),yl(this.projectionDeltaWithTransform,this.layoutCorrected,c,m)}}registerSharedNode(u,c){this.sharedNodes.has(u)||this.sharedNodes.set(u,new cT),this.sharedNodes.get(u).add(c);const p=c.options.initialPromotionConfig;c.promote({transition:p?p.transition:void 0,preserveFollowOpacity:p&&p.shouldPreserveFollowOpacity?p.shouldPreserveFollowOpacity(c):void 0})}isLead(){const u=this.getStack();return u?u.lead===this:!0}getLead(){var c;const{layoutId:u}=this.options;return u?((c=this.getStack())==null?void 0:c.lead)||this:this}getPrevLead(){var c;const{layoutId:u}=this.options;return u?(c=this.getStack())==null?void 0:c.prevLead:void 0}getStack(){const{layoutId:u}=this.options;if(u)return this.root.sharedNodes.get(u)}promote({needsReset:u,transition:c,preserveFollowOpacity:d}={}){const p=this.getStack();p&&p.promote(this,d),u&&(this.projectionDelta=void 0,this.needsReset=!0),c&&this.setOptions({transition:c})}relegate(){const u=this.getStack();return u?u.relegate(this):!1}resetSkewAndRotation(){const{visualElement:u}=this.options;if(!u)return;let c=!1;const{latestValues:d}=u;if((d.z||d.rotate||d.rotateX||d.rotateY||d.rotateZ||d.skewX||d.skewY)&&(c=!0),!c)return;const p={};d.z&&ph("z",u,p,this.animationValues);for(let m=0;m<hh.length;m++)ph(`rotate${hh[m]}`,u,p,this.animationValues),ph(`skew${hh[m]}`,u,p,this.animationValues);u.render();for(const m in p)u.setStaticValue(m,p[m]),this.animationValues&&(this.animationValues[m]=p[m]);u.scheduleRender()}applyProjectionStyles(u,c){if(!this.instance||this.isSVG)return;if(!this.isVisible){u.visibility="hidden";return}const d=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,u.visibility="",u.opacity="",u.pointerEvents=Cc(c==null?void 0:c.pointerEvents)||"",u.transform=d?d(this.latestValues,""):"none";return}const p=this.getLead();if(!this.projectionDelta||!this.layout||!p.target){this.options.layoutId&&(u.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,u.pointerEvents=Cc(c==null?void 0:c.pointerEvents)||""),this.hasProjected&&!Os(this.latestValues)&&(u.transform=d?d({},""):"none",this.hasProjected=!1);return}u.visibility="";const m=p.animationValues||p.latestValues;this.applyTransformsToTarget();let y=tT(this.projectionDeltaWithTransform,this.treeScale,m);d&&(y=d(m,y)),u.transform=y;const{x:v,y:w}=this.projectionDelta;u.transformOrigin=`${v.origin*100}% ${w.origin*100}% 0`,p.animationValues?u.opacity=p===this?m.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:m.opacityExit:u.opacity=p===this?m.opacity!==void 0?m.opacity:"":m.opacityExit!==void 0?m.opacityExit:0;for(const S in cp){if(m[S]===void 0)continue;const{correct:b,applyTo:k,isCSSVariable:C}=cp[S],j=y==="none"?m[S]:b(m[S],p);if(k){const N=k.length;for(let P=0;P<N;P++)u[k[P]]=j}else C?this.options.visualElement.renderState.vars[S]=j:u[S]=j}this.options.layoutId&&(u.pointerEvents=p===this?Cc(c==null?void 0:c.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(u=>{var c;return(c=u.currentAnimation)==null?void 0:c.stop()}),this.root.nodes.forEach(dy),this.root.sharedNodes.clear()}}}function hT(i){i.updateLayout()}function pT(i){var n;const e=((n=i.resumeFrom)==null?void 0:n.snapshot)||i.snapshot;if(i.isLead()&&i.layout&&e&&i.hasListeners("didUpdate")){const{layoutBox:r,measuredBox:o}=i.layout,{animationType:l}=i.options,u=e.source!==i.layout.source;if(l==="size")rr(y=>{const v=u?e.measuredBox[y]:e.layoutBox[y],w=Cn(v);v.min=r[y].min,v.max=v.min+w});else if(l==="x"||l==="y"){const y=l==="x"?"y":"x";fp(u?e.measuredBox[y]:e.layoutBox[y],r[y])}else uw(l,e.layoutBox,r)&&rr(y=>{const v=u?e.measuredBox[y]:e.layoutBox[y],w=Cn(r[y]);v.max=v.min+w,i.relativeTarget&&!i.currentAnimation&&(i.isProjectionDirty=!0,i.relativeTarget[y].max=i.relativeTarget[y].min+w)});const c=Yo();yl(c,r,e.layoutBox);const d=Yo();u?yl(d,i.applyTransform(o,!0),e.measuredBox):yl(d,r,e.layoutBox);const p=!rw(c);let m=!1;if(!i.resumeFrom){const y=i.getClosestProjectingParent();if(y&&!y.resumeFrom){const{snapshot:v,layout:w}=y;if(v&&w){const S=i.options.layoutAnchor||void 0,b=At();Yc(b,e.layoutBox,v.layoutBox,S);const k=At();Yc(k,r,w.layoutBox,S),sw(b,k)||(m=!0),y.options.layoutRoot&&(i.relativeTarget=k,i.relativeTargetOrigin=b,i.relativeParent=y)}}}i.notifyListeners("didUpdate",{layout:r,snapshot:e,delta:d,layoutDelta:c,hasLayoutChanged:p,hasRelativeLayoutChanged:m})}else if(i.isLead()){const{onExitComplete:r}=i.options;r&&r()}i.options.transition=void 0}function mT(i){i.parent&&(i.isProjecting()||(i.isProjectionDirty=i.parent.isProjectionDirty),i.isSharedProjectionDirty||(i.isSharedProjectionDirty=!!(i.isProjectionDirty||i.parent.isProjectionDirty||i.parent.isSharedProjectionDirty)),i.isTransformDirty||(i.isTransformDirty=i.parent.isTransformDirty))}function gT(i){i.isProjectionDirty=i.isSharedProjectionDirty=i.isTransformDirty=!1}function xT(i){i.clearSnapshot()}function dy(i){i.clearMeasurements()}function yT(i){i.isLayoutDirty=!0,i.updateLayout()}function hy(i){i.isLayoutDirty=!1}function vT(i){i.isAnimationBlocked&&i.layout&&!i.isLayoutDirty&&(i.snapshot=i.layout,i.isLayoutDirty=!0)}function wT(i){const{visualElement:e}=i.options;e&&e.getProps().onBeforeLayoutMeasure&&e.notify("BeforeLayoutMeasure"),i.resetTransform()}function py(i){i.finishAnimation(),i.targetDelta=i.relativeTarget=i.target=void 0,i.isProjectionDirty=!0}function _T(i){i.resolveTargetDelta()}function bT(i){i.calcProjection()}function ST(i){i.resetSkewAndRotation()}function kT(i){i.removeLeadSnapshot()}function my(i,e,n){i.translate=qe(e.translate,0,n),i.scale=qe(e.scale,1,n),i.origin=e.origin,i.originPoint=e.originPoint}function gy(i,e,n,r){i.min=qe(e.min,n.min,r),i.max=qe(e.max,n.max,r)}function ET(i,e,n,r){gy(i.x,e.x,n.x,r),gy(i.y,e.y,n.y,r)}function TT(i){return i.animationValues&&i.animationValues.opacityExit!==void 0}const CT={duration:.45,ease:[.4,0,.1,1]},xy=i=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(i),yy=xy("applewebkit/")&&!xy("chrome/")?Math.round:Bn;function vy(i){i.min=yy(i.min),i.max=yy(i.max)}function PT(i){vy(i.x),vy(i.y)}function uw(i,e,n){return i==="position"||i==="preserve-aspect"&&!GE(ay(e),ay(n),.2)}function jT(i){var e;return i!==i.root&&((e=i.scroll)==null?void 0:e.wasRoot)}const NT=lw({attachResizeListener:(i,e)=>Dl(i,"resize",e),measureScroll:()=>{var i,e;return{x:document.documentElement.scrollLeft||((i=document.body)==null?void 0:i.scrollLeft)||0,y:document.documentElement.scrollTop||((e=document.body)==null?void 0:e.scrollTop)||0}},checkIsScrollRoot:()=>!0}),mh={current:void 0},cw=lw({measureScroll:i=>({x:i.scrollLeft,y:i.scrollTop}),defaultParent:()=>{if(!mh.current){const i=new NT({});i.mount(window),i.setOptions({layoutScroll:!0}),mh.current=i}return mh.current},resetTransform:(i,e)=>{i.style.transform=e!==void 0?e:"none"},checkIsScrollRoot:i=>window.getComputedStyle(i).position==="fixed"}),aa=G.createContext({transformPagePoint:i=>i,isStatic:!1,reducedMotion:"never"});function wy(i,e){if(typeof i=="function")return i(e);i!=null&&(i.current=e)}function FT(...i){return e=>{let n=!1;const r=i.map(o=>{const l=wy(o,e);return!n&&typeof l=="function"&&(n=!0),l});if(n)return()=>{for(let o=0;o<r.length;o++){const l=r[o];typeof l=="function"?l():wy(i[o],null)}}}}function MT(...i){return G.useCallback(FT(...i),i)}class DT extends G.Component{getSnapshotBeforeUpdate(e){const n=this.props.childRef.current;if(xl(n)&&e.isPresent&&!this.props.isPresent&&this.props.pop!==!1){const r=n.offsetParent,o=xl(r)&&r.offsetWidth||0,l=xl(r)&&r.offsetHeight||0,u=getComputedStyle(n),c=this.props.sizeRef.current;c.height=parseFloat(u.height),c.width=parseFloat(u.width),c.top=n.offsetTop,c.left=n.offsetLeft,c.right=o-c.width-c.left,c.bottom=l-c.height-c.top,c.direction=u.direction}return null}componentDidUpdate(){}render(){return this.props.children}}function RT({children:i,isPresent:e,anchorX:n,anchorY:r,root:o,pop:l}){var v;const u=G.useId(),c=G.useRef(null),d=G.useRef({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:"ltr"}),{nonce:p}=G.useContext(aa),m=l!==!1?((v=i.props)==null?void 0:v.ref)??(i==null?void 0:i.ref):void 0,y=MT(c,m);return G.useInsertionEffect(()=>{const{width:w,height:S,top:b,left:k,right:C,bottom:j,direction:N}=d.current;if(e||l===!1||!c.current||!w||!S)return;const P=N==="rtl",L=n==="left"?P?`right: ${C}`:`left: ${k}`:P?`left: ${k}`:`right: ${C}`,O=r==="bottom"?`bottom: ${j}`:`top: ${b}`;c.current.dataset.motionPopId=u;const R=document.createElement("style");p&&(R.nonce=p);const I=o??document.head;return I.appendChild(R),R.sheet&&R.sheet.insertRule(`
          [data-motion-pop-id="${u}"] {
            position: absolute !important;
            width: ${w}px !important;
            height: ${S}px !important;
            ${L}px !important;
            ${O}px !important;
          }
        `),()=>{var H;(H=c.current)==null||H.removeAttribute("data-motion-pop-id"),I.contains(R)&&I.removeChild(R)}},[e]),x.jsx(DT,{isPresent:e,childRef:c,sizeRef:d,pop:l,children:l===!1?i:G.cloneElement(i,{ref:y})})}const LT=({children:i,initial:e,isPresent:n,onExitComplete:r,custom:o,presenceAffectsLayout:l,mode:u,anchorX:c,anchorY:d,root:p})=>{const m=Nr(AT),y=G.useId(),v=G.useRef(n),w=G.useRef(r);$l(()=>{v.current=n,w.current=r});let S=!0,b=G.useMemo(()=>(S=!1,{id:y,initial:e,isPresent:n,custom:o,onExitComplete:k=>{m.set(k,!0);for(const C of m.values())if(!C)return;r&&r()},register:k=>(m.set(k,!1),()=>{var C;m.delete(k),!v.current&&!m.size&&((C=w.current)==null||C.call(w))})}),[n,m,r]);return l&&S&&(b={...b}),G.useMemo(()=>{m.forEach((k,C)=>m.set(C,!1))},[n]),G.useEffect(()=>{!n&&!m.size&&r&&r()},[n]),i=x.jsx(RT,{pop:u==="popLayout",isPresent:n,anchorX:c,anchorY:d,root:p,children:i}),x.jsx(uf.Provider,{value:b,children:i})};function AT(){return new Map}function fw(i=!0){const e=G.useContext(uf);if(e===null)return[!0,null];const{isPresent:n,onExitComplete:r,register:o}=e,l=G.useId();G.useEffect(()=>{if(i)return o(l)},[i]);const u=G.useCallback(()=>i&&r&&r(l),[l,r,i]);return!n&&r?[!1,u]:[!0]}const ic=i=>i.key||"";function _y(i){const e=[];return G.Children.forEach(i,n=>{G.isValidElement(n)&&e.push(n)}),e}const rl=({children:i,custom:e,initial:n=!0,onExitComplete:r,presenceAffectsLayout:o=!0,mode:l="sync",propagate:u=!1,anchorX:c="left",anchorY:d="top",root:p})=>{const[m,y]=fw(u),v=G.useMemo(()=>_y(i),[i]),w=u&&!m?[]:v.map(ic),S=G.useRef(!0),b=G.useRef(v),k=Nr(()=>new Map),C=G.useRef(new Set),[j,N]=G.useState(v),[P,L]=G.useState(v);$l(()=>{S.current=!1,b.current=v;for(let I=0;I<P.length;I++){const H=ic(P[I]);w.includes(H)?(k.delete(H),C.current.delete(H)):k.get(H)!==!0&&k.set(H,!1)}},[P,w.length,w.join("-")]);const O=[];if(v!==j){let I=[...v];for(let H=0;H<P.length;H++){const z=P[H],J=ic(z);w.includes(J)||(I.splice(H,0,z),O.push(z))}return l==="wait"&&O.length&&(I=O),L(_y(I)),N(v),null}const{forceRender:R}=G.useContext(Op);return x.jsx(x.Fragment,{children:P.map(I=>{const H=ic(I),z=u&&!m?!1:v===P||w.includes(H),J=()=>{if(C.current.has(H))return;if(k.has(H))C.current.add(H),k.set(H,!0);else return;let Y=!0;k.forEach(he=>{he||(Y=!1)}),Y&&(R==null||R(),L(b.current),u&&(y==null||y()),r&&r())};return x.jsx(LT,{isPresent:z,initial:!S.current||n?void 0:!1,custom:e,presenceAffectsLayout:o,mode:l,root:p,onExitComplete:z?void 0:J,anchorX:c,anchorY:d,children:I},H)})})},dw=G.createContext({strict:!1}),by={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]};let Sy=!1;function zT(){if(Sy)return;const i={};for(const e in by)i[e]={isEnabled:n=>by[e].some(r=>!!n[r])};H1(i),Sy=!0}function hw(){return zT(),_E()}function OT(i){const e=hw();for(const n in i)e[n]={...e[n],...i[n]};H1(e)}const IT=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","propagate","ignoreStrict","viewport"]);function Xc(i){return i.startsWith("while")||i.startsWith("drag")&&i!=="draggable"||i.startsWith("layout")||i.startsWith("onTap")||i.startsWith("onPan")||i.startsWith("onLayout")||IT.has(i)}let pw=i=>!Xc(i);function mw(i){typeof i=="function"&&(pw=e=>e.startsWith("on")?!Xc(e):i(e))}try{mw(require("@emotion/is-prop-valid").default)}catch{}function VT(i,e,n){const r={};for(const o in i)o==="values"&&typeof i.values=="object"||Zt(i[o])||(pw(o)||n===!0&&Xc(o)||!e&&!Xc(o)||i.draggable&&o.startsWith("onDrag"))&&(r[o]=i[o]);return r}function BT({children:i,isValidProp:e,...n}){e&&mw(e);const r=G.useContext(aa);n={...r,...n},n.transition=em(n.transition,r.transition),n.isStatic=Nr(()=>n.isStatic);const o=G.useMemo(()=>n,[JSON.stringify(n.transition),n.transformPagePoint,n.reducedMotion,n.skipAnimations]);return x.jsx(aa.Provider,{value:o,children:i})}const pf=G.createContext({});function HT(i,e){if(hf(i)){const{initial:n,animate:r}=i;return{initial:n===!1||Ml(n)?n:void 0,animate:Ml(r)?r:void 0}}return i.inherit!==!1?e:{}}function WT(i){const{initial:e,animate:n}=HT(i,G.useContext(pf));return G.useMemo(()=>({initial:e,animate:n}),[ky(e),ky(n)])}function ky(i){return Array.isArray(i)?i.join(" "):i}const dm=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function gw(i,e,n){for(const r in e)!Zt(e[r])&&!G1(r,n)&&(i[r]=e[r])}function UT({transformTemplate:i},e){return G.useMemo(()=>{const n=dm();return cm(n,e,i),Object.assign({},n.vars,n.style)},[e])}function $T(i,e){const n=i.style||{},r={};return gw(r,n,i),Object.assign(r,UT(i,e)),r}function YT(i,e){const n={},r=$T(i,e);return i.drag&&i.dragListener!==!1&&(n.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout="none",r.touchAction=i.drag===!0?"none":`pan-${i.drag==="x"?"y":"x"}`),i.tabIndex===void 0&&(i.onTap||i.onTapStart||i.whileTap)&&(n.tabIndex=0),n.style=r,n}const xw=()=>({...dm(),attrs:{}});function XT(i,e,n,r){const o=G.useMemo(()=>{const l=xw();return q1(l,e,Z1(r),i.transformTemplate,i.style),{...l.attrs,style:{...l.style}}},[e]);if(i.style){const l={};gw(l,i.style,i),o.style={...l,...o.style}}return o}const KT=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function hm(i){return typeof i!="string"||i.includes("-")?!1:!!(KT.indexOf(i)>-1||/[A-Z]/u.test(i))}function GT(i,e,n,{latestValues:r},o,l=!1,u){const d=(u??hm(i)?XT:YT)(e,r,o,i),p=VT(e,typeof i=="string",l),m=i!==G.Fragment?{...p,...d,ref:n}:{},{children:y}=e,v=G.useMemo(()=>Zt(y)?y.get():y,[y]);return G.createElement(i,{...m,children:v})}function qT({scrapeMotionValuesFromProps:i,createRenderState:e},n,r,o){return{latestValues:QT(n,r,o,i),renderState:e()}}function QT(i,e,n,r){const o={},l=r(i,{});for(const v in l)o[v]=Cc(l[v]);let{initial:u,animate:c}=i;const d=hf(i),p=V1(i);e&&p&&!d&&i.inherit!==!1&&(u===void 0&&(u=e.initial),c===void 0&&(c=e.animate));let m=n?n.initial===!1:!1;m=m||u===!1;const y=m?c:u;if(y&&typeof y!="boolean"&&!df(y)){const v=Array.isArray(y)?y:[y];for(let w=0;w<v.length;w++){const S=im(i,v[w]);if(S){const{transitionEnd:b,transition:k,...C}=S;for(const j in C){let N=C[j];if(Array.isArray(N)){const P=m?N.length-1:0;N=N[P]}N!==null&&(o[j]=N)}for(const j in b)o[j]=b[j]}}}return o}const yw=i=>(e,n)=>{const r=G.useContext(pf),o=G.useContext(uf),l=()=>qT(i,e,r,o);return n?l():Nr(l)},ZT=yw({scrapeMotionValuesFromProps:fm,createRenderState:dm}),JT=yw({scrapeMotionValuesFromProps:J1,createRenderState:xw}),eC=Symbol.for("motionComponentSymbol");function tC(i,e,n){const r=G.useRef(n);G.useInsertionEffect(()=>{r.current=n});const o=G.useRef(null);return G.useCallback(l=>{var c;l&&((c=i.onMount)==null||c.call(i,l)),e&&(l?e.mount(l):e.unmount());const u=r.current;if(typeof u=="function")if(l){const d=u(l);typeof d=="function"&&(o.current=d)}else o.current?(o.current(),o.current=null):u(l);else u&&(u.current=l)},[e])}const vw=G.createContext({});function Bo(i){return i&&typeof i=="object"&&Object.prototype.hasOwnProperty.call(i,"current")}function nC(i,e,n,r,o,l){var N,P;const{visualElement:u}=G.useContext(pf),c=G.useContext(dw),d=G.useContext(uf),p=G.useContext(aa),m=p.reducedMotion,y=p.skipAnimations,v=G.useRef(null),w=G.useRef(!1);r=r||c.renderer,!v.current&&r&&(v.current=r(i,{visualState:e,parent:u,props:n,presenceContext:d,blockInitialAnimation:d?d.initial===!1:!1,reducedMotionConfig:m,skipAnimations:y,isSVG:l}),w.current&&v.current&&(v.current.manuallyAnimateOnMount=!0));const S=v.current,b=G.useContext(vw);S&&!S.projection&&o&&(S.type==="html"||S.type==="svg")&&iC(v.current,n,o,b);const k=G.useRef(!1);G.useInsertionEffect(()=>{S&&k.current&&S.update(n,d)});const C=n[T1],j=G.useRef(!!C&&typeof window<"u"&&!((N=window.MotionHandoffIsComplete)!=null&&N.call(window,C))&&((P=window.MotionHasOptimisedAnimation)==null?void 0:P.call(window,C)));return $l(()=>{w.current=!0,S&&(k.current=!0,window.MotionIsMounted=!0,S.updateFeatures(),S.scheduleRenderMicrotask(),j.current&&S.animationState&&S.animationState.animateChanges())}),G.useEffect(()=>{S&&(!j.current&&S.animationState&&S.animationState.animateChanges(),j.current&&(queueMicrotask(()=>{var L;(L=window.MotionHandoffMarkAsComplete)==null||L.call(window,C)}),j.current=!1),S.enteringChildren=void 0)}),S}function iC(i,e,n,r){const{layoutId:o,layout:l,drag:u,dragConstraints:c,layoutScroll:d,layoutRoot:p,layoutAnchor:m,layoutCrossfade:y}=e;i.projection=new n(i.latestValues,e["data-framer-portal-id"]?void 0:ww(i.parent)),i.projection.setOptions({layoutId:o,layout:l,alwaysMeasureLayout:!!u||c&&Bo(c),visualElement:i,animationType:typeof l=="string"?l:"both",initialPromotionConfig:r,crossfade:y,layoutScroll:d,layoutRoot:p,layoutAnchor:m})}function ww(i){if(i)return i.options.allowProjection!==!1?i.projection:ww(i.parent)}function gh(i,{forwardMotionProps:e=!1,type:n}={},r,o){r&&OT(r);const l=n?n==="svg":hm(i),u=l?JT:ZT;function c(p,m){let y;const v={...G.useContext(aa),...p,layoutId:rC(p)},{isStatic:w}=v,S=WT(p),b=u(p,w);if(!w&&typeof window<"u"){sC();const k=oC(v);y=k.MeasureLayout,S.visualElement=nC(i,b,v,o,k.ProjectionNode,l)}return x.jsxs(pf.Provider,{value:S,children:[y&&S.visualElement?x.jsx(y,{visualElement:S.visualElement,...v}):null,GT(i,p,tC(b,S.visualElement,m),b,w,e,l)]})}c.displayName=`motion.${typeof i=="string"?i:`create(${i.displayName??i.name??""})`}`;const d=G.forwardRef(c);return d[eC]=i,d}function rC({layoutId:i}){const e=G.useContext(Op).id;return e&&i!==void 0?e+"-"+i:i}function sC(i,e){G.useContext(dw).strict}function oC(i){const e=hw(),{drag:n,layout:r}=e;if(!n&&!r)return{};const o={...n,...r};return{MeasureLayout:n!=null&&n.isEnabled(i)||r!=null&&r.isEnabled(i)?o.MeasureLayout:void 0,ProjectionNode:o.ProjectionNode}}function aC(i,e){if(typeof Proxy>"u")return gh;const n=new Map,r=(l,u)=>gh(l,u,i,e),o=(l,u)=>r(l,u);return new Proxy(o,{get:(l,u)=>u==="create"?r:(n.has(u)||n.set(u,gh(u,void 0,i,e)),n.get(u))})}const lC=(i,e)=>e.isSVG??hm(i)?new OE(e):new ME(e,{allowProjection:i!==G.Fragment});class uC extends ys{constructor(e){super(e),e.animationState||(e.animationState=WE(e))}updateAnimationControlsSubscription(){const{animate:e}=this.node.getProps();df(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:e}=this.node.getProps(),{animate:n}=this.node.prevProps||{};e!==n&&this.updateAnimationControlsSubscription()}unmount(){var e;this.node.animationState.reset(),(e=this.unmountControls)==null||e.call(this)}}let cC=0;class fC extends ys{constructor(){super(...arguments),this.id=cC++,this.isExitComplete=!1}update(){var l;if(!this.node.presenceContext)return;const{isPresent:e,onExitComplete:n}=this.node.presenceContext,{isPresent:r}=this.node.prevPresenceContext||{};if(!this.node.animationState||e===r)return;if(e&&r===!1){if(this.isExitComplete){const{initial:u,custom:c}=this.node.getProps();if(typeof u=="string"||typeof u=="object"&&u!==null&&!Array.isArray(u)){const d=Gs(this.node,u,c);if(d){const{transition:p,transitionEnd:m,...y}=d;for(const v in y)(l=this.node.getValue(v))==null||l.jump(y[v])}}this.node.animationState.reset(),this.node.animationState.animateChanges()}else this.node.animationState.setActive("exit",!1);this.isExitComplete=!1;return}const o=this.node.animationState.setActive("exit",!e);n&&!e&&o.then(()=>{this.isExitComplete=!0,n(this.id)})}mount(){const{register:e,onExitComplete:n}=this.node.presenceContext||{};n&&n(this.id),e&&(this.unmount=e(this.id))}unmount(){}}const dC={animation:{Feature:uC},exit:{Feature:fC}};function Gl(i){return{point:{x:i.pageX,y:i.pageY}}}const hC=i=>e=>om(e)&&i(e,Gl(e));function vl(i,e,n,r){return Dl(i,e,hC(n),r)}const _w=({current:i})=>i?i.ownerDocument.defaultView:null,Ey=(i,e)=>Math.abs(i-e);function pC(i,e){const n=Ey(i.x,e.x),r=Ey(i.y,e.y);return Math.sqrt(n**2+r**2)}const Ty=new Set(["auto","scroll"]);class bw{constructor(e,n,{transformPagePoint:r,contextWindow:o=window,dragSnapToOrigin:l=!1,distanceThreshold:u=3,element:c}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=S=>{this.handleScroll(S.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=rc(this.lastRawMoveEventInfo,this.transformPagePoint));const S=xh(this.lastMoveEventInfo,this.history),b=this.startEvent!==null,k=pC(S.offset,{x:0,y:0})>=this.distanceThreshold;if(!b&&!k)return;const{point:C}=S,{timestamp:j}=Xt;this.history.push({...C,timestamp:j});const{onStart:N,onMove:P}=this.handlers;b||(N&&N(this.lastMoveEvent,S),this.startEvent=this.lastMoveEvent),P&&P(this.lastMoveEvent,S)},this.handlePointerMove=(S,b)=>{this.lastMoveEvent=S,this.lastRawMoveEventInfo=b,this.lastMoveEventInfo=rc(b,this.transformPagePoint),He.update(this.updatePoint,!0)},this.handlePointerUp=(S,b)=>{this.end();const{onEnd:k,onSessionEnd:C,resumeAnimation:j}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&j&&j(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const N=xh(S.type==="pointercancel"?this.lastMoveEventInfo:rc(b,this.transformPagePoint),this.history);this.startEvent&&k&&k(S,N),C&&C(S,N)},!om(e))return;this.dragSnapToOrigin=l,this.handlers=n,this.transformPagePoint=r,this.distanceThreshold=u,this.contextWindow=o||window;const d=Gl(e),p=rc(d,this.transformPagePoint),{point:m}=p,{timestamp:y}=Xt;this.history=[{...m,timestamp:y}];const{onSessionStart:v}=n;v&&v(e,xh(p,this.history));const w={passive:!0,capture:!0};this.removeListeners=Yl(vl(this.contextWindow,"pointermove",this.handlePointerMove,w),vl(this.contextWindow,"pointerup",this.handlePointerUp,w),vl(this.contextWindow,"pointercancel",this.handlePointerUp,w)),c&&this.startScrollTracking(c)}startScrollTracking(e){let n=e.parentElement;for(;n;){const r=getComputedStyle(n);(Ty.has(r.overflowX)||Ty.has(r.overflowY))&&this.scrollPositions.set(n,{x:n.scrollLeft,y:n.scrollTop}),n=n.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener("scroll",this.onElementScroll,{capture:!0}),window.addEventListener("scroll",this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener("scroll",this.onElementScroll,{capture:!0}),window.removeEventListener("scroll",this.onWindowScroll)}}handleScroll(e){const n=this.scrollPositions.get(e);if(!n)return;const r=e===window,o=r?{x:window.scrollX,y:window.scrollY}:{x:e.scrollLeft,y:e.scrollTop},l={x:o.x-n.x,y:o.y-n.y};l.x===0&&l.y===0||(r?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=l.x,this.lastMoveEventInfo.point.y+=l.y):this.history.length>0&&(this.history[0].x-=l.x,this.history[0].y-=l.y),this.scrollPositions.set(e,o),He.update(this.updatePoint,!0))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),ji(this.updatePoint)}}function rc(i,e){return e?{point:e(i.point)}:i}function Cy(i,e){return{x:i.x-e.x,y:i.y-e.y}}function xh({point:i},e){return{point:i,delta:Cy(i,Sw(e)),offset:Cy(i,mC(e)),velocity:gC(e,.1)}}function mC(i){return i[0]}function Sw(i){return i[i.length-1]}function gC(i,e){if(i.length<2)return{x:0,y:0};let n=i.length-1,r=null;const o=Sw(i);for(;n>=0&&(r=i[n],!(o.timestamp-r.timestamp>li(e)));)n--;if(!r)return{x:0,y:0};r===i[0]&&i.length>2&&o.timestamp-r.timestamp>li(e)*2&&(r=i[1]);const l=ki(o.timestamp-r.timestamp);if(l===0)return{x:0,y:0};const u={x:(o.x-r.x)/l,y:(o.y-r.y)/l};return u.x===1/0&&(u.x=0),u.y===1/0&&(u.y=0),u}function xC(i,{min:e,max:n},r){return e!==void 0&&i<e?i=r?qe(e,i,r.min):Math.max(i,e):n!==void 0&&i>n&&(i=r?qe(n,i,r.max):Math.min(i,n)),i}function Py(i,e,n){return{min:e!==void 0?i.min+e:void 0,max:n!==void 0?i.max+n-(i.max-i.min):void 0}}function yC(i,{top:e,left:n,bottom:r,right:o}){return{x:Py(i.x,n,o),y:Py(i.y,e,r)}}function jy(i,e){let n=e.min-i.min,r=e.max-i.max;return e.max-e.min<i.max-i.min&&([n,r]=[r,n]),{min:n,max:r}}function vC(i,e){return{x:jy(i.x,e.x),y:jy(i.y,e.y)}}function wC(i,e){let n=.5;const r=Cn(i),o=Cn(e);return o>r?n=ra(e.min,e.max-r,i.min):r>o&&(n=ra(i.min,i.max-o,e.min)),Ki(0,1,n)}function _C(i,e){const n={};return e.min!==void 0&&(n.min=e.min-i.min),e.max!==void 0&&(n.max=e.max-i.min),n}const dp=.35;function bC(i=dp){return i===!1?i=0:i===!0&&(i=dp),{x:Ny(i,"left","right"),y:Ny(i,"top","bottom")}}function Ny(i,e,n){return{min:Fy(i,e),max:Fy(i,n)}}function Fy(i,e){return typeof i=="number"?i:i[e]||0}const SC=new WeakMap;class kC{constructor(e){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=At(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=e}start(e,{snapToCursor:n=!1,distanceThreshold:r}={}){const{presenceContext:o}=this.visualElement;if(o&&o.isPresent===!1)return;const l=y=>{n&&this.snapToCursor(Gl(y).point),this.stopAnimation()},u=(y,v)=>{const{drag:w,dragPropagation:S,onDragStart:b}=this.getProps();if(w&&!S&&(this.openDragLock&&this.openDragLock(),this.openDragLock=qk(w),!this.openDragLock))return;this.latestPointerEvent=y,this.latestPanInfo=v,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),rr(C=>{let j=this.getAxisMotionValue(C).get()||0;if(fr.test(j)){const{projection:N}=this.visualElement;if(N&&N.layout){const P=N.layout.layoutBox[C];P&&(j=Cn(P)*(parseFloat(j)/100))}}this.originPoint[C]=j}),b&&He.update(()=>b(y,v),!1,!0),tp(this.visualElement,"transform");const{animationState:k}=this.visualElement;k&&k.setActive("whileDrag",!0)},c=(y,v)=>{this.latestPointerEvent=y,this.latestPanInfo=v;const{dragPropagation:w,dragDirectionLock:S,onDirectionLock:b,onDrag:k}=this.getProps();if(!w&&!this.openDragLock)return;const{offset:C}=v;if(S&&this.currentDirection===null){this.currentDirection=TC(C),this.currentDirection!==null&&b&&b(this.currentDirection);return}this.updateAxis("x",v.point,C),this.updateAxis("y",v.point,C),this.visualElement.render(),k&&He.update(()=>k(y,v),!1,!0)},d=(y,v)=>{this.latestPointerEvent=y,this.latestPanInfo=v,this.stop(y,v),this.latestPointerEvent=null,this.latestPanInfo=null},p=()=>{const{dragSnapToOrigin:y}=this.getProps();(y||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:m}=this.getProps();this.panSession=new bw(e,{onSessionStart:l,onStart:u,onMove:c,onSessionEnd:d,resumeAnimation:p},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:m,distanceThreshold:r,contextWindow:_w(this.visualElement),element:this.visualElement.current})}stop(e,n){const r=e||this.latestPointerEvent,o=n||this.latestPanInfo,l=this.isDragging;if(this.cancel(),!l||!o||!r)return;const{velocity:u}=o;this.startAnimation(u);const{onDragEnd:c}=this.getProps();c&&He.postRender(()=>c(r,o))}cancel(){this.isDragging=!1;const{projection:e,animationState:n}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.endPanSession();const{dragPropagation:r}=this.getProps();!r&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),n&&n.setActive("whileDrag",!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(e,n,r){const{drag:o}=this.getProps();if(!r||!sc(e,o,this.currentDirection))return;const l=this.getAxisMotionValue(e);let u=this.originPoint[e]+r[e];this.constraints&&this.constraints[e]&&(u=xC(u,this.constraints[e],this.elastic[e])),l.set(u)}resolveConstraints(){var l;const{dragConstraints:e,dragElastic:n}=this.getProps(),r=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(l=this.visualElement.projection)==null?void 0:l.layout,o=this.constraints;e&&Bo(e)?this.constraints||(this.constraints=this.resolveRefConstraints()):e&&r?this.constraints=yC(r.layoutBox,e):this.constraints=!1,this.elastic=bC(n),o!==this.constraints&&!Bo(e)&&r&&this.constraints&&!this.hasMutatedConstraints&&rr(u=>{this.constraints!==!1&&this.getAxisMotionValue(u)&&(this.constraints[u]=_C(r.layoutBox[u],this.constraints[u]))})}resolveRefConstraints(){const{dragConstraints:e,onMeasureDragConstraints:n}=this.getProps();if(!e||!Bo(e))return!1;const r=e.current,{projection:o}=this.visualElement;if(!o||!o.layout)return!1;o.root&&(o.root.scroll=void 0,o.root.updateScroll());const l=TE(r,o.root,this.visualElement.getTransformPagePoint());let u=vC(o.layout.layoutBox,l);if(n){const c=n(SE(u));this.hasMutatedConstraints=!!c,c&&(u=U1(c))}return u}startAnimation(e){const{drag:n,dragMomentum:r,dragElastic:o,dragTransition:l,dragSnapToOrigin:u,onDragTransitionEnd:c}=this.getProps(),d=this.constraints||{},p=rr(m=>{if(!sc(m,n,this.currentDirection))return;let y=d&&d[m]||{};(u===!0||u===m)&&(y={min:0,max:0});const v=o?200:1e6,w=o?40:1e7,S={type:"inertia",velocity:r?e[m]:0,bounceStiffness:v,bounceDamping:w,timeConstant:750,restDelta:1,restSpeed:10,...l,...y};return this.startAxisValueAnimation(m,S)});return Promise.all(p).then(c)}startAxisValueAnimation(e,n){const r=this.getAxisMotionValue(e);return tp(this.visualElement,e),r.start(nm(e,r,0,n,this.visualElement,!1))}stopAnimation(){rr(e=>this.getAxisMotionValue(e).stop())}getAxisMotionValue(e){const n=`_drag${e.toUpperCase()}`,o=this.visualElement.getProps()[n];return o||this.visualElement.getValue(e,this.visualElement.latestValues[e]??0)}snapToCursor(e){rr(n=>{const{drag:r}=this.getProps();if(!sc(n,r,this.currentDirection))return;const{projection:o}=this.visualElement,l=this.getAxisMotionValue(n);if(o&&o.layout){const{min:u,max:c}=o.layout.layoutBox[n],d=l.get()||0;l.set(e[n]-qe(u,c,.5)+d)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:e,dragConstraints:n}=this.getProps(),{projection:r}=this.visualElement;if(!Bo(n)||!r||!this.constraints)return;this.stopAnimation();const o={x:0,y:0};rr(u=>{const c=this.getAxisMotionValue(u);if(c&&this.constraints!==!1){const d=c.get();o[u]=wC({min:d,max:d},this.constraints[u])}});const{transformTemplate:l}=this.visualElement.getProps();this.visualElement.current.style.transform=l?l({},""):"none",r.root&&r.root.updateScroll(),r.updateLayout(),this.constraints=!1,this.resolveConstraints(),rr(u=>{if(!sc(u,e,null))return;const c=this.getAxisMotionValue(u),{min:d,max:p}=this.constraints[u];c.set(qe(d,p,o[u]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;SC.set(this.visualElement,this);const e=this.visualElement.current,n=vl(e,"pointerdown",p=>{const{drag:m,dragListener:y=!0}=this.getProps(),v=p.target,w=v!==e&&nE(v);m&&y&&!w&&this.start(p)});let r;const o=()=>{const{dragConstraints:p}=this.getProps();Bo(p)&&p.current&&(this.constraints=this.resolveRefConstraints(),r||(r=EC(e,p.current,()=>this.scalePositionWithinConstraints())))},{projection:l}=this.visualElement,u=l.addEventListener("measure",o);l&&!l.layout&&(l.root&&l.root.updateScroll(),l.updateLayout()),He.read(o);const c=Dl(window,"resize",()=>this.scalePositionWithinConstraints()),d=l.addEventListener("didUpdate",(({delta:p,hasLayoutChanged:m})=>{this.isDragging&&m&&(rr(y=>{const v=this.getAxisMotionValue(y);v&&(this.originPoint[y]+=p[y].translate,v.set(v.get()+p[y].translate))}),this.visualElement.render())}));return()=>{c(),n(),u(),d&&d(),r&&r()}}getProps(){const e=this.visualElement.getProps(),{drag:n=!1,dragDirectionLock:r=!1,dragPropagation:o=!1,dragConstraints:l=!1,dragElastic:u=dp,dragMomentum:c=!0}=e;return{...e,drag:n,dragDirectionLock:r,dragPropagation:o,dragConstraints:l,dragElastic:u,dragMomentum:c}}}function My(i){let e=!0;return()=>{if(e){e=!1;return}i()}}function EC(i,e,n){const r=op(i,My(n)),o=op(e,My(n));return()=>{r(),o()}}function sc(i,e,n){return(e===!0||e===i)&&(n===null||n===i)}function TC(i,e=10){let n=null;return Math.abs(i.y)>e?n="y":Math.abs(i.x)>e&&(n="x"),n}class CC extends ys{constructor(e){super(e),this.removeGroupControls=Bn,this.removeListeners=Bn,this.controls=new kC(e)}mount(){const{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||Bn}update(){const{dragControls:e}=this.node.getProps(),{dragControls:n}=this.node.prevProps||{};e!==n&&(this.removeGroupControls(),e&&(this.removeGroupControls=e.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}}const yh=i=>(e,n)=>{i&&He.update(()=>i(e,n),!1,!0)};class PC extends ys{constructor(){super(...arguments),this.removePointerDownListener=Bn}onPointerDown(e){this.session=new bw(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:_w(this.node)})}createPanHandlers(){const{onPanSessionStart:e,onPanStart:n,onPan:r,onPanEnd:o}=this.node.getProps();return{onSessionStart:yh(e),onStart:yh(n),onMove:yh(r),onEnd:(l,u)=>{delete this.session,o&&He.postRender(()=>o(l,u))}}}mount(){this.removePointerDownListener=vl(this.node.current,"pointerdown",e=>this.onPointerDown(e))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}let vh=!1;class jC extends G.Component{componentDidMount(){const{visualElement:e,layoutGroup:n,switchLayoutGroup:r,layoutId:o}=this.props,{projection:l}=e;l&&(n.group&&n.group.add(l),r&&r.register&&o&&r.register(l),vh&&l.root.didUpdate(),l.addEventListener("animationComplete",()=>{this.safeToRemove()}),l.setOptions({...l.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),Pc.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){const{layoutDependency:n,visualElement:r,drag:o,isPresent:l}=this.props,{projection:u}=r;return u&&(u.isPresent=l,e.layoutDependency!==n&&u.setOptions({...u.options,layoutDependency:n}),vh=!0,o||e.layoutDependency!==n||n===void 0||e.isPresent!==l?u.willUpdate():this.safeToRemove(),e.isPresent!==l&&(l?u.promote():u.relegate()||He.postRender(()=>{const c=u.getStack();(!c||!c.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{visualElement:e,layoutAnchor:n}=this.props,{projection:r}=e;r&&(r.options.layoutAnchor=n,r.root.didUpdate(),oa.postRender(()=>{!r.currentAnimation&&r.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:e,layoutGroup:n,switchLayoutGroup:r}=this.props,{projection:o}=e;vh=!0,o&&(o.scheduleCheckAfterUnmount(),n&&n.group&&n.group.remove(o),r&&r.deregister&&r.deregister(o))}safeToRemove(){const{safeToRemove:e}=this.props;e&&e()}render(){return null}}function kw(i){const[e,n]=fw(),r=G.useContext(Op);return x.jsx(jC,{...i,layoutGroup:r,switchLayoutGroup:G.useContext(vw),isPresent:e,safeToRemove:n})}const NC={pan:{Feature:PC},drag:{Feature:CC,ProjectionNode:cw,MeasureLayout:kw}};function Dy(i,e,n){const{props:r}=i;i.animationState&&r.whileHover&&i.animationState.setActive("whileHover",n==="Start");const o="onHover"+n,l=r[o];l&&He.postRender(()=>l(e,Gl(e)))}class FC extends ys{mount(){const{current:e}=this.node;e&&(this.unmount=Zk(e,(n,r)=>(Dy(this.node,r,"Start"),o=>Dy(this.node,o,"End"))))}unmount(){}}class MC extends ys{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(":focus-visible")}catch{e=!0}!e||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=Yl(Dl(this.node.current,"focus",()=>this.onFocus()),Dl(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function Ry(i,e,n){const{props:r}=i;if(i.current instanceof HTMLButtonElement&&i.current.disabled)return;i.animationState&&r.whileTap&&i.animationState.setActive("whileTap",n==="Start");const o="onTap"+(n==="End"?"":n),l=r[o];l&&He.postRender(()=>l(e,Gl(e)))}class DC extends ys{mount(){const{current:e}=this.node;if(!e)return;const{globalTapTarget:n,propagate:r}=this.node.props;this.unmount=rE(e,(o,l)=>(Ry(this.node,l,"Start"),(u,{success:c})=>Ry(this.node,u,c?"End":"Cancel")),{useGlobalTarget:n,stopPropagation:(r==null?void 0:r.tap)===!1})}unmount(){}}const hp=new WeakMap,wh=new WeakMap,RC=i=>{const e=hp.get(i.target);e&&e(i)},LC=i=>{i.forEach(RC)};function AC({root:i,...e}){const n=i||document;wh.has(n)||wh.set(n,{});const r=wh.get(n),o=JSON.stringify(e);return r[o]||(r[o]=new IntersectionObserver(LC,{root:i,...e})),r[o]}function zC(i,e,n){const r=AC(e);return hp.set(i,n),r.observe(i),()=>{hp.delete(i),r.unobserve(i)}}const OC={some:0,all:1};class IC extends ys{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){var d;(d=this.stopObserver)==null||d.call(this);const{viewport:e={}}=this.node.getProps(),{root:n,margin:r,amount:o="some",once:l}=e,u={root:n?n.current:void 0,rootMargin:r,threshold:typeof o=="number"?o:OC[o]},c=p=>{const{isIntersecting:m}=p;if(this.isInView===m||(this.isInView=m,l&&!m&&this.hasEnteredView))return;m&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",m);const{onViewportEnter:y,onViewportLeave:v}=this.node.getProps(),w=m?y:v;w&&w(p)};this.stopObserver=zC(this.node.current,u,c)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:e,prevProps:n}=this.node;["amount","margin","root"].some(VC(e,n))&&this.startObserver()}unmount(){var e;(e=this.stopObserver)==null||e.call(this),this.hasEnteredView=!1,this.isInView=!1}}function VC({viewport:i={}},{viewport:e={}}={}){return n=>i[n]!==e[n]}const BC={inView:{Feature:IC},tap:{Feature:DC},focus:{Feature:MC},hover:{Feature:FC}},HC={layout:{ProjectionNode:cw,MeasureLayout:kw}},WC={...dC,...BC,...NC,...HC},yt=aC(WC,lC);function UC(i,e,n){G.useInsertionEffect(()=>i.on(e,n),[i,e,n])}function Kc(i){return typeof window>"u"?!1:i?g1():Jp()}const $C=50,Ly=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),YC=()=>({time:0,x:Ly(),y:Ly()}),XC={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}};function Ay(i,e,n,r){const o=n[e],{length:l,position:u}=XC[e],c=o.current,d=n.time;o.current=Math.abs(i[`scroll${u}`]),o.scrollLength=i[`scroll${l}`]-i[`client${l}`],o.offset.length=0,o.offset[0]=0,o.offset[1]=o.scrollLength,o.progress=ra(0,o.scrollLength,o.current);const p=r-d;o.velocity=p>$C?0:Bp(o.current-c,p)}function KC(i,e,n){Ay(i,"x",e,n),Ay(i,"y",e,n),e.time=n}function GC(i,e){const n={x:0,y:0};let r=i;for(;r&&r!==e;)if(xl(r))n.x+=r.offsetLeft,n.y+=r.offsetTop,r=r.offsetParent;else if(r.tagName==="svg"){const o=r.getBoundingClientRect();r=r.parentElement;const l=r.getBoundingClientRect();n.x+=o.left-l.left,n.y+=o.top-l.top}else if(r instanceof SVGGraphicsElement){const{x:o,y:l}=r.getBBox();n.x+=o,n.y+=l;let u=null,c=r.parentNode;for(;!u;)c.tagName==="svg"&&(u=c),c=r.parentNode;r=u}else break;return n}const pp={start:0,center:.5,end:1};function zy(i,e,n=0){let r=0;if(i in pp&&(i=pp[i]),typeof i=="string"){const o=parseFloat(i);i.endsWith("px")?r=o:i.endsWith("%")?i=o/100:i.endsWith("vw")?r=o/100*document.documentElement.clientWidth:i.endsWith("vh")?r=o/100*document.documentElement.clientHeight:i=o}return typeof i=="number"&&(r=e*i),n+r}const qC=[0,0];function QC(i,e,n,r){let o=Array.isArray(i)?i:qC,l=0,u=0;return typeof i=="number"?o=[i,i]:typeof i=="string"&&(i=i.trim(),i.includes(" ")?o=i.split(" "):o=[i,pp[i]?i:"0"]),l=zy(o[0],n,r),u=zy(o[1],e),l-u}const sl={Enter:[[0,1],[1,1]],Exit:[[0,0],[1,0]],Any:[[1,0],[0,1]],All:[[0,0],[1,1]]},ZC={x:0,y:0};function JC(i){return"getBBox"in i&&i.tagName!=="svg"?i.getBBox():{width:i.clientWidth,height:i.clientHeight}}function e4(i,e,n){const{offset:r=sl.All}=n,{target:o=i,axis:l="y"}=n,u=l==="y"?"height":"width",c=o!==i?GC(o,i):ZC,d=o===i?{width:i.scrollWidth,height:i.scrollHeight}:JC(o),p={width:i.clientWidth,height:i.clientHeight};e[l].offset.length=0;let m=!e[l].interpolate;const y=r.length;for(let v=0;v<y;v++){const w=QC(r[v],p[u],d[u],c[l]);!m&&w!==e[l].interpolatorOffsets[v]&&(m=!0),e[l].offset[v]=w}m&&(e[l].interpolate=Gp(e[l].offset,f1(r),{clamp:!1}),e[l].interpolatorOffsets=[...e[l].offset]),e[l].progress=Ki(0,1,e[l].interpolate(e[l].current))}function t4(i,e=i,n){if(n.x.targetOffset=0,n.y.targetOffset=0,e!==i){let r=e;for(;r&&r!==i;)n.x.targetOffset+=r.offsetLeft,n.y.targetOffset+=r.offsetTop,r=r.offsetParent}n.x.targetLength=e===i?e.scrollWidth:e.clientWidth,n.y.targetLength=e===i?e.scrollHeight:e.clientHeight,n.x.containerLength=i.clientWidth,n.y.containerLength=i.clientHeight}function n4(i,e,n,r={}){return{measure:o=>{t4(i,r.target,n),KC(i,n,o),(r.offset||r.target)&&e4(i,n,r)},notify:()=>e(n)}}const Mo=new WeakMap,Oy=new WeakMap,_h=new WeakMap,Iy=new WeakMap,oc=new WeakMap,Vy=i=>i===document.scrollingElement?window:i;function Ew(i,{container:e=document.scrollingElement,trackContentSize:n=!1,...r}={}){if(!e)return Bn;let o=_h.get(e);o||(o=new Set,_h.set(e,o));const l=YC(),u=n4(e,i,l,r);if(o.add(u),!Mo.has(e)){const d=()=>{for(const v of o)v.measure(Xt.timestamp);He.preUpdate(p)},p=()=>{for(const v of o)v.notify()},m=()=>He.read(d);Mo.set(e,m);const y=Vy(e);window.addEventListener("resize",m),e!==document.documentElement&&Oy.set(e,op(e,m)),y.addEventListener("scroll",m),m()}if(n&&!oc.has(e)){const d=Mo.get(e),p={width:e.scrollWidth,height:e.scrollHeight};Iy.set(e,p);const m=()=>{const v=e.scrollWidth,w=e.scrollHeight;(p.width!==v||p.height!==w)&&(d(),p.width=v,p.height=w)},y=He.read(m,!0);oc.set(e,y)}const c=Mo.get(e);return He.read(c,!1,!0),()=>{var y;ji(c);const d=_h.get(e);if(!d||(d.delete(u),d.size))return;const p=Mo.get(e);Mo.delete(e),p&&(Vy(e).removeEventListener("scroll",p),(y=Oy.get(e))==null||y(),window.removeEventListener("resize",p));const m=oc.get(e);m&&(ji(m),oc.delete(e)),Iy.delete(e)}}const i4=[[sl.Enter,"entry"],[sl.Exit,"exit"],[sl.Any,"cover"],[sl.All,"contain"]],By={start:0,end:1};function r4(i){const e=i.trim().split(/\s+/);if(e.length!==2)return;const n=By[e[0]],r=By[e[1]];if(!(n===void 0||r===void 0))return[n,r]}function s4(i){if(i.length!==2)return;const e=[];for(const n of i)if(Array.isArray(n))e.push(n);else if(typeof n=="string"){const r=r4(n);if(!r)return;e.push(r)}else return;return e}function o4(i,e){const n=s4(i);if(!n)return!1;for(let r=0;r<2;r++){const o=n[r],l=e[r];if(o[0]!==l[0]||o[1]!==l[1])return!1}return!0}function pm(i){if(!i)return{rangeStart:"contain 0%",rangeEnd:"contain 100%"};for(const[e,n]of i4)if(o4(i,e))return{rangeStart:`${n} 0%`,rangeEnd:`${n} 100%`}}const Hy=new Map;function Wy(i){const e={value:0},n=Ew(r=>{e.value=r[i.axis].progress*100},i);return{currentTime:e,cancel:n}}function Tw({source:i,container:e,...n}){const{axis:r}=n;i&&(e=i);let o=Hy.get(e);o||(o=new Map,Hy.set(e,o));const l=n.target??"self";let u=o.get(l);u||(u={},o.set(l,u));const c=r+(n.offset??[]).join(",");return u[c]||(n.target&&Kc(n.target)?pm(n.offset)?u[c]=new ViewTimeline({subject:n.target,axis:r}):u[c]=Wy({container:e,...n}):Kc()?u[c]=new ScrollTimeline({source:e,axis:r}):u[c]=Wy({container:e,...n})),u[c]}function a4(i,e){const n=Tw(e),r=e.target?pm(e.offset):void 0,o=e.target?Kc(e.target)&&!!r:Kc();return i.attachTimeline({timeline:o?n:void 0,...r&&o&&{rangeStart:r.rangeStart,rangeEnd:r.rangeEnd},observe:l=>(l.pause(),I1(u=>{l.time=l.iterationDuration*u},n))})}function l4(i){return i&&(i.target||i.offset)}function u4(i){return i.length===2}function c4(i,e){return u4(i)||l4(e)?Ew(n=>{i(n[e.axis].progress,n)},e):I1(i,Tw(e))}function Cw(i,{axis:e="y",container:n=document.scrollingElement,...r}={}){if(!n)return Bn;const o={axis:e,container:n,...r};return typeof i=="function"?c4(i,o):a4(i,o)}const f4=()=>({scrollX:$i(0),scrollY:$i(0),scrollXProgress:$i(0),scrollYProgress:$i(0)}),Xo=i=>i?!i.current:!1;function Uy(i,e,n,r){return{factory:o=>{let l;const u=()=>{if(Xo(n)||Xo(r)){oa.read(u);return}l=Cw(o,{...e,axis:i,container:(n==null?void 0:n.current)||void 0,target:(r==null?void 0:r.current)||void 0})};return oa.read(u),()=>{R1(u),l==null||l()}},times:[0,1],keyframes:[0,1],ease:o=>o,duration:1}}function d4(i,e){return typeof window>"u"?!1:i?g1()&&!!pm(e):Jp()}function h4({container:i,target:e,...n}={}){const r=Nr(f4);d4(e,n.offset)&&(r.scrollXProgress.accelerate=Uy("x",n,i,e),r.scrollYProgress.accelerate=Uy("y",n,i,e));const o=G.useRef(null),l=G.useRef(!1),u=G.useCallback(()=>(o.current=Cw((c,{x:d,y:p})=>{r.scrollX.set(d.current),r.scrollXProgress.set(d.progress),r.scrollY.set(p.current),r.scrollYProgress.set(p.progress)},{...n,container:(i==null?void 0:i.current)||void 0,target:(e==null?void 0:e.current)||void 0}),()=>{var c;(c=o.current)==null||c.call(o)}),[i,e,JSON.stringify(n.offset)]);return $l(()=>{if(l.current=!1,Xo(i)||Xo(e)){l.current=!0;return}else return u()},[u]),G.useEffect(()=>{if(!l.current)return;let c;const d=()=>{const p=Xo(i),m=Xo(e);!p&&!m&&(c=u())};return oa.read(d),()=>{R1(d),c==null||c()}},[u]),r}function p4(i){const e=Nr(()=>$i(i)),{isStatic:n}=G.useContext(aa);if(n){const[,r]=G.useState(i);G.useEffect(()=>e.on("change",r),[])}return e}function Pw(i,e){const n=p4(e()),r=()=>n.set(e());return r(),$l(()=>{const o=()=>He.preRender(r,!1,!0),l=i.map(u=>u.on("change",o));return()=>{l.forEach(u=>u()),ji(r)}}),n}function m4(i){gl.current=[],i();const e=Pw(gl.current,i);return gl.current=void 0,e}function Is(i,e,n,r){if(typeof i=="function")return m4(i);if(n!==void 0&&!Array.isArray(n)&&typeof e!="function")return g4(i,e,n,r);const u=typeof e=="function"?e:pE(e,n,r),c=Array.isArray(i)?$y(i,u):$y([i],([p])=>u(p)),d=Array.isArray(i)?void 0:i.accelerate;return d&&!d.isTransformed&&typeof e!="function"&&Array.isArray(n)&&(r==null?void 0:r.clamp)!==!1&&(c.accelerate={...d,times:e,keyframes:n,isTransformed:!0,...r!=null&&r.ease?{ease:r.ease}:{}}),c}function $y(i,e){const n=Nr(()=>[]);return Pw(i,()=>{n.length=0;const r=i.length;for(let o=0;o<r;o++)n[o]=i[o].get();return e(n)})}function g4(i,e,n,r){const o=Nr(()=>Object.keys(n)),l=Nr(()=>({}));for(const u of o)l[u]=Is(i,e,n[u],r);return l}const bh=({text:i,delayOffset:e=0})=>x.jsx("span",{children:i.split(" ").map((n,r,o)=>x.jsxs(Ws.Fragment,{children:[x.jsx("span",{className:"char-reveal",style:{animationDelay:`${e+r*.04}s`,display:"inline-block"},children:n}),r<o.length-1?" ":""]},r))}),ac=({text:i,delayOffset:e=0,color:n})=>{const r=i.split(" ");let o=0;return x.jsx("span",{style:{color:n},children:r.map((l,u)=>{const c=x.jsxs("span",{style:{display:"inline-block"},children:[l.split("").map((d,p)=>{const m=e+o*.015;return o++,x.jsx("span",{className:"char-reveal",style:{animationDelay:`${m}s`,display:"inline-block"},children:d},p)}),u<r.length-1&&x.jsx("span",{style:{display:"inline-block"},children:" "})]},u);return u<r.length-1&&o++,c})})},Sh=()=>x.jsx(x.Fragment,{children:x4.map(i=>x.jsxs("div",{className:"plumber-partner-logo",children:[x.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:i.shape}),x.jsx("span",{className:"plumber-partner-text",style:{color:i.color},children:i.text})]},i.text))}),x4=[{text:"Water Heaters",color:"#166534",shape:x.jsxs(x.Fragment,{children:[x.jsx("rect",{x:"2",y:"6",width:"10",height:"12",fill:"#15803D"}),x.jsx("path",{d:"M12 6L22 12L12 18V6Z",fill:"#111418"})]})},{text:"Waterlines & Drains",color:"#166534",shape:x.jsx("path",{d:"M2 12L12 2L22 12L12 22L2 12Z",fill:"#111418"})},{text:"Toilets & Faucets",color:"#111418",shape:x.jsx("polygon",{points:"12,2 22,20 2,20",fill:"#15803D"})},{text:"Whole House Filtration",color:"#166534",shape:x.jsxs(x.Fragment,{children:[x.jsx("circle",{cx:"12",cy:"12",r:"8",fill:"#111418"}),x.jsx("circle",{cx:"16",cy:"12",r:"8",fill:"#15803D",fillOpacity:"0.8"})]})},{text:"Seneca, SC",color:"#111418",shape:x.jsxs(x.Fragment,{children:[x.jsx("rect",{x:"2",y:"6",width:"10",height:"12",fill:"#111418"}),x.jsx("path",{d:"M12 6L22 12L12 18V6Z",fill:"#15803D"})]})},{text:"Minor Electrical & Home Repairs",color:"#166534",shape:x.jsxs(x.Fragment,{children:[x.jsx("rect",{x:"2",y:"5",width:"20",height:"14",rx:"2",fill:"#111418"}),x.jsx("rect",{x:"2",y:"9",width:"20",height:"3",fill:"#15803D"})]})}],jw=[{label:"Home",href:"#/"},{label:"Services",href:"#/services"},{label:"About Us",href:"#/about"},{label:"Reviews",href:"#/reviews"},{label:"Contact",href:"#/contact"}],Ei="tel:+18647106211",y4="coxphr@gmail.com",mm="https://www.facebook.com/p/Cox-Plumbing-and-Home-Repair-LLC-61571979271274/",Yi="864-710-6211",v4=({route:i,page:e})=>{const[n,r]=Ws.useState(!1);Ws.useEffect(()=>{r(!1)},[i]);const o=Ws.useRef(null),l=Ws.useRef(null);return Ws.useLayoutEffect(()=>{const u=o.current,c=l.current;if(!u||!c)return;const d=()=>{const m=c.getBoundingClientRect().bottom-u.getBoundingClientRect().top;u.style.setProperty("--hero-img-top",`${Math.round(m+10)}px`)};d();const p=new ResizeObserver(d);return p.observe(u),p.observe(c),()=>p.disconnect()},[i]),x.jsxs("header",{ref:o,className:`plumber-header-section ${e?"is-page":""} ${e?"page-"+(e.doc??"").toLowerCase():""}`,children:[x.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');

        .plumber-header-section {
          position: relative;
          width: 100%;
          height: 100vh;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          background: #FEFEFF;
        }
        
        .plumber-header-video {
          position: absolute;
          width: 100%;
          height: 100%;
          left: 0;
          top: 0;
          object-fit: cover;
          z-index: 0;
        }
        
        .plumber-header-content {
          position: relative;
          z-index: 1;
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .plumber-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 30px 80px;
          width: 100%;
        }

        .plumber-nav-links {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 8px 18px 8px 10px;
          background: #FEFEFF;
          border-radius: 14px;
        }

        .plumber-nav-items-container {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-left: 20px;
        }

        .mobile-hamburger {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 5px;
        }

        .plumber-book-btn.desktop-only {
          display: flex;
        }

        .plumber-book-btn.mobile-only {
          display: none;
        }

        .plumber-logo-icon {
          height: 32px;
          width: auto;
          display: block;
          object-fit: contain;
        }

        .plumber-nav-item {
          position: relative;
          overflow: hidden;
          display: inline-block;
          font-family: 'Inter';
          font-style: normal;
          font-weight: 400;
          font-size: 16px;
          line-height: 26px;
          text-transform: capitalize;
          color: transparent;
          text-decoration: none;
          cursor: pointer;
        }
        
        .plumber-nav-item::before,
        .plumber-nav-item::after {
          content: attr(data-text);
          position: absolute;
          left: 0;
          top: 0;
          color: #312C2D;
          transition: transform 0.3s cubic-bezier(0.76, 0, 0.24, 1);
        }

        .plumber-nav-item::after {
          top: 100%;
        }

        .plumber-nav-item:hover::before,
        .plumber-nav-item:hover::after {
          transform: translateY(-100%);
        }

        .plumber-book-btn {
          position: relative;
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 5px 15px 5px 54px;
          background: #FEFEFF;
          border-radius: 10px;
          cursor: pointer;
          border: none;
          outline: none;
          transition: transform 0.2s;
          min-height: 49px;
        }
        
        .plumber-book-btn:hover {
          transform: scale(1.02);
        }

        .plumber-book-icon {
          position: absolute;
          left: 5px;
          top: 5px;
          width: 39px;
          height: 39px;
          background: #15803D;
          border-radius: 8px;
          display: flex;
          align-items: center;
          transition: width 0.3s ease;
        }

        .plumber-book-icon svg {
          position: absolute;
          left: 11.5px;
          transition: left 0.3s ease;
        }
        
        .plumber-book-text {
          font-family: 'Inter';
          font-style: normal;
          font-weight: 400;
          font-size: 18px;
          line-height: 26px;
          text-transform: capitalize;
          color: #312C2D;
          position: relative;
          z-index: 2;
          transition: all 0.3s ease;
          transform: translateX(0);
        }

        .plumber-book-btn:hover .plumber-book-icon {
          width: calc(100% - 10px);
        }
        
        .plumber-book-btn:hover .plumber-book-icon svg {
          left: calc(100% - 27.5px);
        }

        .plumber-book-btn:hover .plumber-book-text {
          color: #FEFEFF;
          transform: translateX(-39px);
        }

        .plumber-hero-body {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: 50px 80px 40px 80px;
          gap: 80px;
          flex: 1;
        }

        .plumber-hero-text {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
          gap: 9px;
        }

        @keyframes plumber-reveal-up {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .char-reveal {
          opacity: 0;
          display: inline-block;
          animation: plumber-reveal-up 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }

        .plumber-hero-title {
          font-family: 'Hubot Sans';
          font-style: normal;
          font-weight: 500;
          font-size: 64px;
          line-height: 70px;
          color: #74716E;
          margin: 0;
        }

        .plumber-hero-subtitle {
          font-family: 'Inter';
          font-style: normal;
          font-weight: 500;
          font-size: 20px;
          line-height: 30px;
          color: #373736;
          margin: 0;
          max-width: 537px;
        }

        .plumber-view-services-btn {
          position: relative;
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 5px 15px 5px 54px;
          background: #010000;
          border-radius: 10px;
          cursor: pointer;
          border: none;
          outline: none;
          transition: transform 0.2s;
          align-self: flex-start;
          min-height: 49px;
        }
        
        .plumber-view-services-btn:hover {
          transform: scale(1.02);
        }

        .plumber-view-icon {
          position: absolute;
          left: 5px;
          top: 5px;
          width: 39px;
          height: 39px;
          background: #FEFEFF;
          border-radius: 8px;
          display: flex;
          align-items: center;
          transition: width 0.3s ease;
        }

        .plumber-view-icon svg {
          position: absolute;
          left: 11.5px;
          transition: left 0.3s ease;
        }

        .plumber-view-text {
          font-family: 'Inter';
          font-style: normal;
          font-weight: 400;
          font-size: 18px;
          line-height: 26px;
          text-transform: capitalize;
          color: #FEFEFF;
          position: relative;
          z-index: 2;
          transition: all 0.3s ease;
          transform: translateX(0);
        }

        .plumber-view-services-btn:hover .plumber-view-icon {
          width: calc(100% - 10px);
        }

        .plumber-view-services-btn:hover .plumber-view-icon svg {
          left: calc(100% - 27.5px);
        }

        .plumber-view-services-btn:hover .plumber-view-text {
          color: #010000;
          transform: translateX(-39px);
        }

        .plumber-partners-container {
          position: relative;
          margin-top: auto;
          overflow: hidden;
          width: fit-content;
          mask-image: linear-gradient(to right, transparent, black 4%, black 96%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 4%, black 96%, transparent);
        }

        .plumber-partners-container:hover .plumber-partners-track {
          animation-play-state: paused;
        }

        .plumber-partners-sizer {
          display: flex;
          gap: 15px;
          visibility: hidden;
          pointer-events: none;
        }

        .plumber-partners-track {
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          display: flex;
          width: max-content;
          animation: slide-infinite 10s linear infinite;
        }

        .plumber-partners-group {
          display: flex;
          gap: 15px;
          padding-right: 15px;
        }

        @keyframes slide-infinite {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .plumber-partner-logo {
          display: flex;
          flex-direction: row;
          justify-content: center;
          align-items: center;
          padding: 14px 16px;
          gap: 6px;
          height: 48px;
          background: #FEFEFF;
          box-shadow: 0 1px 0 rgba(1,0,0,0.06), 0 6px 18px rgba(1,0,0,0.06);
          border-radius: 10px;
        }

        .plumber-partner-text {
          font-family: 'Inter';
          font-weight: 700;
          font-size: 16px;
          letter-spacing: -0.5px;
        }

        @media (max-width: 1024px) {
          .plumber-nav {
            padding: 20px 40px;
          }
          .plumber-hero-body {
            padding: 40px 40px 30px 40px;
          }
          .plumber-hero-title {
            font-size: 56px;
            line-height: 64px;
          }
        }
        
        @media (max-width: 768px) {
          .plumber-header-section {
            height: auto;
            min-height: 100vh;
          }
          .plumber-nav {
            padding: 20px;
            position: relative;
          }
          .plumber-nav-links {
            width: 100%;
            justify-content: space-between;
            padding: 10px 20px;
          }
          .plumber-nav-items-container {
            display: none;
            margin-left: 0;
          }
          .plumber-nav-items-container.open {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 80px;
            left: 20px;
            right: 20px;
            background: #FEFEFF;
            padding: 20px;
            border-radius: 14px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            z-index: 100;
            gap: 15px;
            align-items: center;
          }
          .mobile-hamburger {
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .plumber-book-btn.desktop-only {
            display: none;
          }
          .plumber-book-btn.mobile-only {
            display: flex;
            width: 100%;
            justify-content: center;
            margin-top: 10px;
          }
          .plumber-nav-item {
            font-size: 16px;
          }
          .plumber-hero-body {
            padding: 20px 20px 40px 20px;
            gap: 40px;
            align-items: center;
            text-align: center;
          }
          .plumber-hero-text {
            align-items: center;
            text-align: center;
          }
          .plumber-hero-title {
            font-size: 48px;
            line-height: 54px;
          }
          .plumber-hero-subtitle {
            font-size: 16px;
            line-height: 26px;
          }
          .plumber-view-services-btn {
            align-self: center;
          }
          .plumber-partners-container {
            width: 100%;
          }
        }

        @media (max-width: 480px) {
          .plumber-nav {
            padding: 15px 10px;
          }
          .plumber-hero-title {
            font-size: 46px;
            line-height: 52px;
          }
          .plumber-hero-subtitle {
            font-size: 15px;
            line-height: 24px;
          }
          .plumber-nav-links {
            gap: 10px;
          }
          .plumber-nav-item {
            font-size: 13px;
          }
          .plumber-book-btn {
            width: 100%;
            justify-content: center;
          }
          .plumber-view-services-btn {
            width: 100%;
            justify-content: center;
          }
        }
        .plumber-header-section.is-page { height: 78vh; min-height: 620px; }
        .plumber-header-section:not(.is-page) .plumber-header-video { object-position: 70% 75%; }
        .hero-sub-short { display: none; }
        @media (max-width: 767px) { .hero-sub-long { display: none; } .hero-sub-short { display: inline; } }
        .plumber-header-overlay {
          position: absolute; inset: 0; z-index: 0; pointer-events: none;
          background: linear-gradient(90deg, rgba(254,254,255,0.85) 0%, rgba(254,254,255,0.6) 30%, rgba(254,254,255,0) 55%);
        }
        .plumber-header-section.is-page .plumber-header-overlay {
          background: linear-gradient(90deg, rgba(254,254,255,0.93) 0%, rgba(254,254,255,0.86) 34%, rgba(254,254,255,0.5) 50%, rgba(254,254,255,0) 64%);
        }
        .plumber-header-section:not(.is-page) .plumber-header-overlay {
          background: linear-gradient(90deg, rgba(254,254,255,0.92) 0%, rgba(254,254,255,0.84) 42%, rgba(254,254,255,0.55) 60%, rgba(254,254,255,0) 76%);
        }
        .plumber-header-section.page-services .plumber-header-overlay {
          background: linear-gradient(90deg, rgba(254,254,255,0.95) 0%, rgba(254,254,255,0.92) 48%, rgba(254,254,255,0.62) 64%, rgba(254,254,255,0) 80%);
        }
        @media (max-width: 899px) {
          .plumber-header-overlay {
            background: linear-gradient(180deg, rgba(254,254,255,0.92) 0%, rgba(254,254,255,0.85) 30%, rgba(254,254,255,0) 50%) !important;
          }
          .plumber-header-section .plumber-header-video {
            top: var(--hero-img-top, 430px); bottom: 0; height: calc(100% - var(--hero-img-top, 430px));
            -webkit-mask-image: linear-gradient(180deg, transparent 0px, #000 28px); mask-image: linear-gradient(180deg, transparent 0px, #000 28px);
          }
          .plumber-header-section:not(.is-page) .plumber-header-video { object-position: 82% 68% !important; }
          .plumber-header-section .plumber-hero-body { gap: 24px; }
          .plumber-header-section, .plumber-header-section.is-page { min-height: max(100svh, 820px) !important; }
        }
        .plumber-wordmark {
          font-family: 'Hubot Sans'; font-weight: 800; font-style: italic; font-size: 24px; line-height: 32px;
          letter-spacing: -0.5px; text-decoration: none; text-transform: uppercase; display: inline-flex; min-height: 44px; align-items: center;
        }
        .wm-long { font-size: 15px; letter-spacing: -0.2px; }
        .wm-logo { width: 34px; height: 34px; border-radius: 50%; object-fit: cover; margin-right: 10px; flex: none; box-shadow: 0 0 0 1px rgba(0,0,0,0.12); }
        @media (max-width: 1180px) { .wm-long { display: none; } }
        .plumber-nav-item { padding: 9px 0; line-height: 26px; }
        .plumber-nav-item::before, .plumber-nav-item::after { top: 9px; }
        .plumber-nav-item::after { top: calc(100% + 9px); }
        .plumber-nav-item.is-active::before, .plumber-nav-item.is-active::after { color: #15803D; }
        .plumber-nav-item.is-active { box-shadow: inset 0 -2px 0 #15803D; }
        a.plumber-book-btn, a.plumber-view-services-btn { text-decoration: none; }
        .plumber-page-kicker {
          font-family: 'Inter'; font-weight: 500; font-size: 16px; line-height: 26px; color: #15803D; text-transform: capitalize;
        }
        .mobile-call { display: none; }
        @media (max-width: 768px) {
          .plumber-header-section.is-page { height: auto; min-height: 0; }
          .plumber-nav-links { padding: 4px 8px 4px 16px; gap: 6px; }
          .plumber-wordmark { margin-right: auto; }
          .mobile-call {
            display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px;
            border-radius: 10px; background: #15803D;
          }
          .mobile-hamburger { width: 44px; height: 44px; }
          .plumber-nav-item { font-size: 17px !important; min-height: 44px; display: flex; align-items: center; }
          .plumber-hero-subtitle { font-size: 16px !important; }
        }
        .hero-cta-row { display: flex; flex-direction: row; align-items: center; gap: 36px; flex-wrap: wrap; }
        .hero-job { display: flex; align-items: center; gap: 22px; margin: 0; }
        .hero-job-fan { position: relative; width: 214px; height: 262px; flex: none; }
        .hero-job-img {
          position: absolute; display: block; width: 190px; height: 245px; object-fit: cover; object-position: 50% 64%;
          border: 4px solid #FEFEFF; border-radius: 16px;
          box-shadow: 0 14px 32px rgba(1,0,0,0.2);
        }
        .hero-job-img.is-front { left: 0; top: 10px; transform: rotate(-4deg); z-index: 2; }
        .hero-job-img.is-back { left: 22px; top: 2px; transform: rotate(5deg); z-index: 1; object-position: 50% 45%; }
        .hero-job figcaption { font-family: 'Inter'; font-size: 16px; line-height: 22px; font-weight: 500; color: #373736; max-width: 170px; }
        .hero-job figcaption strong { display: block; color: #15803D; font-weight: 600; font-size: 14px; line-height: 20px; text-transform: uppercase; letter-spacing: 0.04em; }
        @media (min-width: 1280px) {
          .plumber-header-section:not(.is-page) .plumber-hero-title { font-size: 78px; line-height: 84px; }
        }
        @media (min-width: 769px) and (max-height: 860px) {
          .plumber-header-section:not(.is-page) .plumber-hero-body { gap: 36px; padding-top: 28px; }
          .hero-job-fan { width: 180px; height: 222px; }
          .hero-job-img { width: 158px; height: 204px; }
        }
        @media (max-width: 768px) {
          .hero-cta-row { flex-wrap: nowrap; gap: 14px; justify-content: center; width: 100%; }
          .hero-cta-row .plumber-view-services-btn { width: auto; flex: 0 1 auto; min-width: 0; }
          .hero-job { gap: 0; flex: none; }
          .hero-job figcaption { display: none; }
          .hero-job-fan { width: 104px; height: 132px; }
          .hero-job-img.is-back { display: none; }
          .hero-job-img.is-front { width: 96px; height: 124px; top: 4px; left: 4px; border-width: 3px; border-radius: 12px; }
        }
        .hero-cta-row .plumber-view-text { white-space: nowrap; }
        @media (max-width: 374px) {
          .hero-cta-row { gap: 8px; }
          .hero-cta-row .plumber-view-services-btn { padding-right: 12px; }
          .hero-cta-row .plumber-view-text { font-size: 16px; }
          .hero-job-fan { width: 70px; height: 92px; }
          .hero-job-img.is-front { width: 64px; height: 84px; top: 4px; left: 3px; }
        }
        @media (min-width: 381px) and (max-width: 480px) {
          .plumber-header-section:not(.is-page) .plumber-hero-title { font-size: 48px; line-height: 54px; }
        }
      `}),x.jsx("img",{className:"plumber-header-video",src:e?e.image:"./img/hero.webp",alt:e?"":"A bright bathroom with a walk-in shower, toilet and brass faucet (stock photo, Unsplash)",width:1440,height:1080,style:e?{objectPosition:e.position??"70% 50%"}:void 0,fetchPriority:"high"}),x.jsx("div",{className:"plumber-header-overlay","aria-hidden":"true"}),x.jsxs("div",{className:"plumber-header-content",children:[x.jsxs("nav",{className:"plumber-nav","aria-label":"Main",children:[x.jsxs("div",{className:"plumber-nav-links",children:[x.jsxs("a",{href:"#/",className:"plumber-wordmark","aria-label":"Cox Plumbing and Home Repair home",children:[x.jsx("img",{src:"./img/logo.webp",alt:"",width:34,height:34,className:"wm-logo"}),x.jsx("span",{style:{color:"#111418"},children:"Cox"}),x.jsx("span",{className:"wm-long",style:{color:"#15803D"},children:" Plumbing & Home Repair"})]}),x.jsxs("div",{id:"main-menu",className:`plumber-nav-items-container ${n?"open":""}`,children:[jw.map(u=>{const c=i===u.href||u.href==="#/"&&(i===""||i==="#");return x.jsx("a",{href:u.href,className:`plumber-nav-item ${c?"is-active":""}`,"data-text":u.label,"aria-current":c?"page":void 0,children:u.label},u.href)}),x.jsxs("a",{href:Ei,className:"plumber-book-btn mobile-only",children:[x.jsx("div",{className:"plumber-book-icon",children:x.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:x.jsx("path",{d:"M2 8H14M14 8L8 2M14 8L8 14",stroke:"white",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:"2 2"})})}),x.jsxs("span",{className:"plumber-book-text",children:["Call ",Yi]})]})]}),x.jsx("a",{href:Ei,className:"mobile-call","aria-label":`Call Cox Plumbing and Home Repair on ${Yi}`,children:x.jsx("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:x.jsx("path",{d:"M22 16.92V21C22 21.5523 21.5523 22 21 22C10.5066 22 2 13.4934 2 3C2 2.44772 2.44772 2 3 2H7.08C7.5878 2 8.01639 2.3769 8.07342 2.88049L8.52843 6.8998C8.57143 7.27964 8.42398 7.65349 8.13845 7.91572L5.80806 10.0559C7.38799 13.4243 10.5757 16.612 13.9441 18.1919L16.0843 15.8615C16.3465 15.576 16.7204 15.4286 17.1002 15.4716L21.1195 15.9266C21.6231 15.9836 22 16.4122 22 16.92Z",fill:"#FEFEFF"})})}),x.jsx("button",{className:"mobile-hamburger","aria-label":n?"Close menu":"Open menu","aria-expanded":n,"aria-controls":"main-menu",onClick:()=>r(!n),children:x.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:x.jsx("path",{d:"M4 12H20M4 6H20M4 18H20",stroke:"#000",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),x.jsxs("a",{href:Ei,className:"plumber-book-btn desktop-only",children:[x.jsx("div",{className:"plumber-book-icon",children:x.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:x.jsx("path",{d:"M2 8H14M14 8L8 2M14 8L8 14",stroke:"white",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:"2 2"})})}),x.jsxs("span",{className:"plumber-book-text",children:["Call ",Yi]})]})]}),x.jsxs("div",{className:"plumber-hero-body",children:[x.jsx("div",{className:"plumber-hero-text",children:e?x.jsxs(x.Fragment,{children:[x.jsx("span",{className:"plumber-page-kicker",children:e.kicker}),x.jsxs("h1",{className:"plumber-hero-title",children:[x.jsx(ac,{text:e.title,delayOffset:0}),x.jsx("br",{}),x.jsx(ac,{text:e.titleDark,delayOffset:.3,color:"#010000"})]},e.title),x.jsx("p",{className:"plumber-hero-subtitle",children:x.jsx(bh,{text:e.sub,delayOffset:.6})})]}):x.jsxs(x.Fragment,{children:[x.jsxs("h1",{className:"plumber-hero-title",children:[x.jsx(ac,{text:"Plumbing & Home Repair,",delayOffset:0}),x.jsx("br",{}),x.jsx(ac,{text:"In Seneca, SC.",delayOffset:.3,color:"#010000"})]}),x.jsxs("p",{className:"plumber-hero-subtitle",children:[x.jsx("span",{className:"hero-sub-long",children:x.jsx(bh,{text:"We provide a wide variety of plumbing and home repair services: waterlines, toilets, faucets, drain lines, water heaters (regular and tankless), winterizing, backflow and minor electrical work.",delayOffset:.7})}),x.jsx("span",{className:"hero-sub-short",children:x.jsx(bh,{text:"Plumbing and home repair in Seneca, SC: water heaters, drains, faucets and more.",delayOffset:.7})})]})]})}),x.jsxs("div",{className:`plumber-hero-ctas ${e?"":"hero-cta-row"}`,ref:l,children:[x.jsxs("a",{href:Ei,className:"plumber-view-services-btn",children:[x.jsx("div",{className:"plumber-view-icon",children:x.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:x.jsx("path",{d:"M2 8H14M14 8L8 2M14 8L8 14",stroke:"black",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:"2 2"})})}),x.jsx("span",{className:"plumber-view-text",children:`Call ${Yi}`})]}),!e&&x.jsxs("figure",{className:"hero-job",children:[x.jsxs("div",{className:"hero-job-fan",children:[x.jsx("img",{className:"hero-job-img is-back",src:"./img/filtration-close.webp",alt:"",width:190,height:245}),x.jsx("img",{className:"hero-job-img is-front",src:"./img/filtration-wide.webp",alt:"Whole house water filter Cox Plumbing installed on a basement water line",width:190,height:245})]}),x.jsxs("figcaption",{children:[x.jsx("strong",{children:"Cox job photo"}),"Whole house filter install, Dec 2026"]})]})]}),x.jsxs("div",{className:"plumber-partners-container",children:[x.jsx("div",{className:"plumber-partners-sizer",children:x.jsx(Sh,{})}),x.jsxs("div",{className:"plumber-partners-track","aria-hidden":"true",children:[x.jsx("div",{className:"plumber-partners-group",children:x.jsx(Sh,{})}),x.jsx("div",{className:"plumber-partners-group",children:x.jsx(Sh,{})})]})]})]})]})]})},Yy=({target:i,suffix:e=""})=>{const[n,r]=G.useState(0),[o,l]=G.useState(!1),u=G.useRef(null);return G.useEffect(()=>{const c=new IntersectionObserver(([d])=>{d.isIntersecting&&l(!0)},{threshold:.1});return u.current&&c.observe(u.current),()=>c.disconnect()},[]),G.useEffect(()=>{if(!o)return;let c=0;const p=i/(2e3/16),m=setInterval(()=>{c+=p,c>=i?(r(i),clearInterval(m)):r(Math.ceil(c))},16);return()=>clearInterval(m)},[o,i]),x.jsxs("span",{ref:u,children:[n,e]})},lc=({text:i,delayOffset:e=0,color:n})=>{const r=i.split(" ");let o=0;return x.jsx("span",{style:{color:n},children:r.map((l,u)=>{const c=x.jsxs("span",{style:{display:"inline-block"},children:[l.split("").map((d,p)=>{const m=e+o*.006;return o++,x.jsx("span",{className:"char-reveal",style:{animationDelay:`${m}s`,display:"inline-block"},children:d},p)}),u<r.length-1&&x.jsx("span",{style:{display:"inline-block"},children:" "})]},u);return u<r.length-1&&o++,c})})},Xy=()=>{const[i,e]=G.useState(!1),n=G.useRef(null);return G.useEffect(()=>{const r=new IntersectionObserver(([o])=>{o.isIntersecting&&e(!0)},{threshold:.2});return n.current&&r.observe(n.current),()=>r.disconnect()},[]),x.jsxs("section",{ref:n,className:`about-us-section ${i?"is-visible":""}`,children:[x.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600&display=swap');

        .about-us-section {
          position: relative;
          width: 100%;
          max-width: 1600px;
          height: auto;
          background: #FEFEFF;
          margin: 0 auto;
          overflow: hidden;
          padding-bottom: 80px;
        }

        .reveal-up {
          opacity: 0;
          transform: translateY(40px);
          transition: all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .about-us-section.is-visible .reveal-up {
          opacity: 1;
          transform: translateY(0);
        }

        .char-reveal {
          opacity: 0;
          transform: translateY(20px);
        }

        .about-us-section.is-visible .char-reveal {
          animation: charRevealAnim 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }

        @keyframes charRevealAnim {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .about-frame-131 {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0 20px;
          gap: 20px;
          position: relative;
          width: 100%;
          max-width: 1400px;
          margin: 80px auto 0 auto;
          box-sizing: border-box;
        }

        .about-why-choose-us {
          width: 100%;
          height: auto;
          font-family: 'Inter';
          font-style: normal;
          font-weight: 500;
          font-size: 16px;
          line-height: 26px;
          text-align: center;
          text-transform: capitalize;
          color: #15803D;
        }

        .about-group-3 {
          width: 100%;
          text-align: center;
        }

        .about-main-text {
          width: 100%;
          font-family: 'Oswald', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: clamp(30px, 4.2vw, 70px);
          line-height: 1.2;
          text-align: center;
          color: #010000;
          margin: 0;
          white-space: nowrap;
        }

        .about-image-wrapper {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin: 0 10px;
          vertical-align: middle;
          position: relative;
          top: -8px;
        }

        .about-rectangle-1, .about-rectangle-2 {
          box-sizing: border-box;
          display: inline-block;
          width: 68px;
          height: 68px;
          background-position: center;
          background-size: cover;
          border: 2px solid #FEFEFF;
          filter: drop-shadow(0px 4px 4px rgba(206, 206, 206, 0.25));
          border-radius: 12px;
          position: relative;
        }
        
        .about-rectangle-1 {
          background-image: url('./img/filtration-close.webp');
          transform: rotate(-6deg);
          margin-right: -15px;
          z-index: 1;
        }
        
        .about-rectangle-2 {
          background-image: url('./img/heater-element-b.webp');
          transform: rotate(4.67deg);
          z-index: 2;
        }

        .about-frame-183 {
          position: relative;
          width: 100%;
          max-width: 1600px;
          margin: 60px auto 0 auto;
          height: 620px;
          background: #15803D;
          border-radius: 32px;
          display: flex;
          flex-direction: row;
          justify-content: center;
          align-items: center;
          gap: 20px;
          padding: 0 40px;
          box-sizing: border-box;
        }

        .about-card-1, .about-card-2, .about-card-3 {
          position: relative;
          width: 492px;
          height: 486px;
          background: #FEFEFF;
          border-radius: 24px;
          flex-shrink: 0;
        }

        .about-card-img-1, .about-card-img-2, .about-card-img-3 {
          position: absolute;
          width: 339px;
          height: 277px;
          left: 133px;
          top: 20px;
          background-position: center;
          background-size: cover;
          border-radius: 12px;
        }
        .about-card-img-1 { background-image: url('./img/filtration-wide.webp'); background-position: center 55%; }
        .about-card-img-2 { background-image: url('./img/amb-frost-pipe.webp'); background-position: center 50%; }
        .about-card-img-3 { background-image: url('./img/service-card.webp'); background-position: center 45%; }

        .about-card-content-1, .about-card-content-2, .about-card-content-3 {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          padding: 0px;
          gap: 8px;
          position: absolute;
          width: 229px;
          height: 131px;
          left: 30px;
          top: 325px;
        }

        .about-card-title-1, .about-card-title-2, .about-card-title-3 {
          width: 229px;
          height: 75px;
          font-family: 'Hubot Sans';
          font-style: normal;
          font-weight: 500;
          font-size: 65px;
          line-height: 75px;
          text-transform: capitalize;
          color: #15803D;
          flex: none;
          order: 0;
          align-self: stretch;
          flex-grow: 0;
        }

        .about-card-desc-1, .about-card-desc-2, .about-card-desc-3 {
          width: 229px;
          height: 48px;
          font-family: 'Inter';
          font-style: normal;
          font-weight: 400;
          font-size: 16px;
          line-height: 24px;
          text-transform: capitalize;
          color: #393938;
          flex: none;
          order: 1;
          align-self: stretch;
          flex-grow: 0;
        }

        @media (max-width: 1600px) {
          .about-frame-183 {
            overflow-x: auto;
            justify-content: flex-start;
            padding: 0 40px;
          }
        }

        @media (max-width: 1024px) {
          .about-frame-183 {
            border-radius: 0;
          }
        }

        @media (max-width: 768px) {
          .about-main-text {
            font-size: 32px;
            white-space: normal;
          }
          .about-main-text br {
            display: none;
          }
          .about-rectangle-1, .about-rectangle-2 {
            width: 40px;
            height: 40px;
          }
          .about-image-wrapper {
            top: -4px;
          }
          .about-card-img-1, .about-card-img-2, .about-card-img-3 {
            height: 250px;
          }
          .about-card-title-1, .about-card-title-2, .about-card-title-3 {
            font-size: 50px;
            line-height: 60px;
          }
        }
      `}),x.jsxs("div",{className:"about-frame-131",children:[x.jsx("div",{className:"about-why-choose-us reveal-up",style:{transitionDelay:"0.1s"},children:"Why Call Cox"}),x.jsx("div",{className:"about-group-3",children:x.jsxs("div",{className:"about-main-text",children:[x.jsx(lc,{text:"Waterlines, ",delayOffset:.05}),x.jsxs("span",{className:"about-image-wrapper",children:[x.jsx("span",{role:"img","aria-label":"A whole house water filter Cox Plumbing installed",className:"about-rectangle-1 reveal-up",style:{transitionDelay:"0.4s"}}),x.jsx("span",{role:"img","aria-label":"Kitchen faucet over a stainless sink (stock photo)",className:"about-rectangle-2 reveal-up",style:{transitionDelay:"0.5s"}})]}),x.jsx(lc,{text:" Water Heaters And",delayOffset:.15}),x.jsx("br",{}),x.jsx(lc,{text:" Drains, Plus The Small Home Repairs",delayOffset:.3}),x.jsx("br",{}),x.jsx(lc,{text:" That Pile Up Around The House.",delayOffset:.48})]})})]}),x.jsxs("div",{className:"about-frame-183 reveal-up",style:{transitionDelay:"0.5s"},children:[x.jsxs("div",{className:"about-card-1",children:[x.jsx("div",{className:"about-card-img-1"}),x.jsxs("div",{className:"about-card-content-1",children:[x.jsx("div",{className:"about-card-title-1",children:x.jsx(Yy,{target:100,suffix:"%"})}),x.jsx("div",{className:"about-card-desc-1",children:"Of our Facebook reviewers recommend us (6 reviews)"})]})]}),x.jsxs("div",{className:"about-card-2",children:[x.jsx("div",{className:"about-card-img-2"}),x.jsxs("div",{className:"about-card-content-2",children:[x.jsx("div",{className:"about-card-title-2",children:"24/7"}),x.jsx("div",{className:"about-card-desc-2",children:"Our hours are listed as always open. Call 864-710-6211"})]})]}),x.jsxs("div",{className:"about-card-3",children:[x.jsx("div",{className:"about-card-img-3"}),x.jsxs("div",{className:"about-card-content-3",children:[x.jsx("div",{className:"about-card-title-3",children:x.jsx(Yy,{target:10,suffix:""})}),x.jsx("div",{className:"about-card-desc-3",children:"Services on our business card, and more"})]})]})]})]})},w4=()=>{const i=G.useRef(null),{scrollYProgress:e}=h4({target:i,offset:["start start","end end"]}),n=Is(e,[0,.5],[0,-1500],{clamp:!0}),r=Is(e,[0,.5],[0,1500],{clamp:!0}),o=Is(e,[.1,.25],[1,0],{clamp:!0}),l=Is(e,[.1,.25],[0,50],{clamp:!0}),u=Is(e,v=>v>=.25?"none":"flex"),c=Is(e,[.15,.5],[0,1],{clamp:!0}),[d,p]=G.useState(()=>typeof window<"u"&&window.matchMedia("(max-width: 767px)").matches);G.useEffect(()=>{const v=window.matchMedia("(max-width: 767px)"),w=()=>p(v.matches);return v.addEventListener("change",w),()=>v.removeEventListener("change",w)},[]);const[m,y]=G.useState(!1);return UC(e,"change",v=>{v>=.55&&!m&&y(!0)}),x.jsxs("section",{ref:i,className:"emergency-section",children:[x.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Host+Grotesk:ital,wght@0,300..800;1,300..800&display=swap');

        .emergency-section {
          position: relative;
          width: 1600px;
          height: 200vh; /* Reduced height so it feels like a natural scroll */
          background: #FEFEFF;
          margin: 0 auto;
          flex: none;
          order: 2;
          flex-grow: 0;
        }

        .emergency-sticky-container {
          position: sticky;
          top: 0;
          width: 1600px;
          height: 100vh;
          overflow: hidden;
        }

        .emergency-frame-142 {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0px;
          gap: 61px;
          position: absolute;
          width: 1092px;
          height: 399px;
          left: 254px;
          top: calc(50% - 399px/2 - 0.5px);
        }

        .emergency-frame-141 {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0px;
          gap: 10px;
          width: 1092px;
          height: 250px;
          flex: none;
          order: 0;
          align-self: stretch;
          flex-grow: 0;
        }

        .emergency-title-top {
          width: 1092px;
          height: 120px;
          font-family: 'Hubot Sans';
          font-style: normal;
          font-weight: 500;
          font-size: 80px;
          line-height: 120px;
          text-align: center;
          text-transform: capitalize;
          white-space: nowrap;
          color: #15803D;
          flex: none;
          order: 0;
          align-self: stretch;
          flex-grow: 0;
        }

        .emergency-title-bottom {
          width: 1092px;
          height: 120px;
          font-family: 'Hubot Sans';
          font-style: normal;
          font-weight: 500;
          font-size: 80px;
          line-height: 120px;
          text-align: center;
          text-transform: capitalize;
          white-space: nowrap;
          color: #010000;
          flex: none;
          order: 1;
          align-self: stretch;
          flex-grow: 0;
        }

        .emergency-frame-140 {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0px;
          width: 90px;
          height: 88px;
          position: absolute;
          bottom: 120px;
          left: calc(50% - 45px);
          z-index: 5;
        }

        .emergency-mouse-icon {
          width: 64px;
          height: 64px;
          flex: none;
          order: 0;
          flex-grow: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: scaleY(-1);
        }

        .emergency-scroll-text {
          width: 90px;
          height: 24px;
          font-family: 'Inter';
          font-style: normal;
          font-weight: 400;
          font-size: 16px;
          line-height: 24px;
          text-align: center;
          text-transform: capitalize;
          color: #393938;
          flex: none;
          order: 1;
          align-self: stretch;
          flex-grow: 0;
        }

        /* NEW CARD STYLES */
        .emergency-popup-card-wrapper {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0px;
          gap: 30px;
          position: absolute;
          width: 563px;
          height: 650.34px;
          left: 519px;
          top: calc(50% - 650.34px/2 - 0.4px);
          z-index: 10;
        }

        .emergency-popup-card {
          width: 563px;
          height: 573px;
          background: #FEFEFF;
          border-radius: 25.7136px;
          flex: none;
          order: 0;
          align-self: stretch;
          flex-grow: 0;
          box-shadow: 0px 20px 40px rgba(0, 0, 0, 0.1);
        }

        .emergency-popup-image {
          position: absolute;
          width: 563.29px;
          height: 380.08px;
          left: -0.14px;
          top: 0px;
          display: flex; gap: 4px; overflow: hidden; background: #FEFEFF;
          border-radius: 25.7136px 25.7136px 0px 0px;
        }
        /* R2 fix 2: Cox's own filter photos (493/490 px natural), each shown <= 300 px wide, 4:5-ish cover crop */
        .emergency-popup-image img { display: block; flex: 1 1 0; min-width: 0; height: 100%; object-fit: cover; }
        .emergency-popup-image .epi-tag {
          position: absolute; left: 16px; bottom: 14px; font-family: 'Inter', sans-serif; font-size: 13px; line-height: 20px;
          font-weight: 500; color: #FEFEFF; background: #15803D; padding: 3px 10px; border-radius: 20px;
        }

        .emergency-popup-services {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 0px;
          position: absolute;
          width: 448.74px;
          height: 137.41px;
          left: calc(50% - 448.74px/2);
          top: 406.19px;
        }

        .emergency-service-row {
          display: flex;
          flex-direction: row;
          justify-content: center;
          align-items: center;
          padding: 0px;
          gap: 13.66px;
          height: 45.8px;
          flex: none;
          flex-grow: 0;
        }

        .emergency-light {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #4ADE80;
          box-shadow: 0 0 8px #4ADE80, 0 0 16px #4ADE80;
          animation: emergency-pulse 1s ease-in-out infinite alternate;
          flex: none;
        }

        @keyframes emergency-pulse {
          0% {
            transform: scale(0.8);
            box-shadow: 0 0 4px #4ADE80, 0 0 8px #4ADE80;
            opacity: 0.7;
          }
          100% {
            transform: scale(1.2);
            box-shadow: 0 0 12px #4ADE80, 0 0 24px #4ADE80;
            opacity: 1;
          }
        }

        .emergency-service-text {
          height: 34px;
          font-family: 'Host Grotesk';
          font-style: normal;
          font-weight: 300;
          font-size: 24px;
          line-height: 34px;
          text-align: center;
          text-transform: capitalize;
          color: #373637;
          flex: none;
          white-space: nowrap;
        }

        .emergency-btn-wrapper {
          position: relative;
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 8px 18px 8px 47.34px;
          width: 383.37px;
          height: 47.34px;
          background: #15803D;
          border-radius: 8.03549px;
          flex: none;
          order: 1;
          flex-grow: 0;
          cursor: pointer;
          text-decoration: none;
          transition: transform 0.2s;
        }

        .emergency-btn-wrapper:hover {
          transform: scale(1.02);
        }

        .emergency-btn-icon-bg {
          position: absolute;
          left: 8px;
          top: 8px;
          width: 31.34px;
          height: 31.34px;
          background: #FEFEFF;
          border-radius: 6.42839px;
          display: flex;
          align-items: center;
          transition: width 0.3s ease;
          z-index: 1;
        }

        .emergency-btn-wrapper:hover .emergency-btn-icon-bg {
          width: calc(100% - 16px);
        }

        .emergency-btn-icon-bg svg {
          position: absolute;
          left: 5.67px;
          z-index: 2;
          transition: left 0.3s ease;
        }

        .emergency-btn-wrapper:hover .emergency-btn-icon-bg svg {
          left: calc(100% - 25.67px);
        }

        .emergency-btn-text {
          height: 21px;
          font-family: 'Inter';
          font-style: normal;
          font-weight: 500;
          font-size: 20px;
          line-height: 21px;
          letter-spacing: -0.01em;
          text-transform: capitalize;
          color: #FEFEFF;
          white-space: nowrap;
          z-index: 2;
          transition: all 0.3s ease;
          transform: translateX(0);
        }

        .emergency-btn-wrapper:hover .emergency-btn-text {
          color: #15803D;
          transform: translateX(-31.34px);
        }
        @media (max-width: 767px) {
          .pp-root .emergency-section { height: auto; padding: 56px 0 48px; }
          .pp-root .emergency-sticky-container { position: static; height: auto; overflow: visible; }
          .pp-root .emergency-frame-142 { position: relative; top: auto; left: 0; height: auto; }
          .pp-root .emergency-title-top, .pp-root .emergency-title-bottom { transform: none !important; }
          .pp-root .emergency-frame-140 { display: none !important; }
          .pp-root .emergency-popup-card-wrapper { position: relative; top: auto; left: 0; width: auto; margin: 28px 16px 0; transform: none !important; }
        }
      `}),x.jsxs("div",{className:"emergency-sticky-container",children:[x.jsx(yt.div,{className:"emergency-frame-142",children:x.jsxs("div",{className:"emergency-frame-141",children:[x.jsx(yt.div,{className:"emergency-title-top",style:d?void 0:{x:n},children:"Leaky Faucet? No Hot Water?"}),x.jsx(yt.div,{className:"emergency-title-bottom",style:d?void 0:{x:r},children:"Cox Is A Call Away."})]})}),x.jsxs(yt.div,{className:"emergency-frame-140",style:d?{display:"none"}:{opacity:o,y:l,display:u,pointerEvents:"none"},children:[x.jsx("div",{className:"emergency-mouse-icon",children:x.jsxs("svg",{width:"64",height:"64",viewBox:"0 0 64 64",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[x.jsx("rect",{x:"14",y:"8",width:"36",height:"48",rx:"18",stroke:"black",strokeWidth:"1.5"}),x.jsx("path",{d:"M32 20.5V26",stroke:"black",strokeWidth:"1.5",strokeLinecap:"round"})]})}),x.jsx("div",{className:"emergency-scroll-text",children:"Scroll Down"})]}),x.jsxs(yt.div,{className:"emergency-popup-card-wrapper",style:d?void 0:{scale:c},children:[x.jsxs("div",{className:"emergency-popup-card",children:[x.jsxs("div",{className:"emergency-popup-image",children:[x.jsx("img",{src:"./img/filtration-close.webp",alt:"Close-up of a whole house water filter housing Cox Plumbing mounted on a basement wall",width:493,height:994,loading:"lazy",style:{objectPosition:"50% 62%"}}),x.jsx("img",{src:"./img/filtration-wide.webp",alt:"The same whole house filter installed on the incoming water line",width:490,height:994,loading:"lazy",style:{objectPosition:"50% 55%"}}),x.jsx("span",{className:"epi-tag",children:"Cox job photos"})]}),x.jsxs("div",{className:"emergency-popup-services",children:[x.jsxs("div",{className:"emergency-service-row",children:[x.jsx("div",{className:"emergency-light"}),x.jsx("div",{className:"emergency-service-text",children:"Toilet & Faucet Repair"}),x.jsx("div",{className:"emergency-light"})]}),x.jsxs("div",{className:"emergency-service-row",children:[x.jsx("div",{className:"emergency-light"}),x.jsx("div",{className:"emergency-service-text",children:"Water Heater Repair & Flushing"}),x.jsx("div",{className:"emergency-light"})]}),x.jsxs("div",{className:"emergency-service-row",children:[x.jsx("div",{className:"emergency-light"}),x.jsx("div",{className:"emergency-service-text",children:"Drain Lines Inside & Outside"}),x.jsx("div",{className:"emergency-light"})]})]})]}),x.jsxs(yt.a,{href:Ei,className:"emergency-btn-wrapper",initial:{y:50,opacity:0},animate:m||d?{y:0,opacity:1}:{y:50,opacity:0},transition:{duration:.5,ease:"easeOut"},children:[x.jsx("div",{className:"emergency-btn-icon-bg",children:x.jsx("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:x.jsx("path",{d:"M17.065 14.0733C16.89 14.0733 16.715 14.04 16.5483 13.9733L13.8817 12.9067C13.4317 12.7233 12.915 12.8483 12.59 13.2067L11.3733 14.54C9.17333 13.415 7.02333 11.3817 5.79 9.07333L6.965 7.69833C7.265 7.34 7.365 6.84833 7.20667 6.39833L6.14 3.73167C5.92333 3.19 5.39 2.83167 4.815 2.83167H3.94833C3.17333 2.83167 2.47333 3.42333 2.50667 4.215C2.69 8.78167 4.965 12.8983 8.32333 15.6567C11.165 17.9733 14.615 19.1483 18.1567 19.1483C18.2317 19.1483 18.315 19.1483 18.3983 19.14C19.165 19.0817 19.74 18.4233 19.74 17.64V16.69C19.74 15.2233 18.54 14.0733 17.065 14.0733Z",fill:"#15803D"})})}),x.jsxs("div",{className:"emergency-btn-text",children:["Call ",Yi]})]})]})]})]})},Ky=()=>x.jsxs("section",{className:"services-section",id:"services",children:[x.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&display=swap');

        .services-section {
          width: 1600px;
          height: 1384px;
          background: #FEFEFF;
          flex: none;
          order: 4;
          flex-grow: 0;
          position: relative;
          margin: 0 auto;
        }

        .services-header-frame {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: 0px;
          gap: 30px;
          position: absolute;
          width: 1440px;
          height: 302px;
          left: 80px;
          top: 42px;
        }

        .services-title-frame {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: 0px;
          gap: 9px;
          width: 464px;
          height: 207px;
          flex: none;
          order: 0;
          flex-grow: 0;
        }

        .services-title {
          width: 464px;
          height: 120px;
          font-family: 'Hubot Sans', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 104px;
          line-height: 120px;
          text-transform: capitalize;
          color: #010000;
          flex: none;
          order: 0;
          align-self: stretch;
          flex-grow: 0;
          margin: 0;
        }

        .services-description {
          width: 464px;
          height: 78px;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 18px;
          line-height: 26px;
          text-transform: capitalize;
          color: #010000;
          flex: none;
          order: 1;
          align-self: stretch;
          flex-grow: 0;
          margin: 0;
        }
        
        .services-highlight {
          color: #15803D;
        }

        .services-progress-group {
          width: 1440px;
          height: 65px;
          flex: none;
          order: 1;
          flex-grow: 0;
          position: relative;
        }

        .services-progress-bar {
          position: absolute;
          width: 1440px;
          height: 65px;
          left: 0px;
          top: 0px;
          background: #15803D;
          border-radius: 14px;
          transform-origin: left;
        }

        .services-progress-text-left {
          position: absolute;
          width: 135px;
          height: 26px;
          left: 27px;
          top: 19px;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 300;
          font-size: 16px;
          line-height: 26px;
          text-transform: capitalize;
          color: #FEFEFF;
        }

        .services-progress-text-right {
          position: absolute;
          right: 27px;
          top: 19px;
          white-space: nowrap;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 16px;
          line-height: 26px;
          text-transform: capitalize;
          color: #FEFEFF;
        }

        .services-dashed-line {
          position: absolute;
          width: 1440px;
          height: 0px;
          left: calc(50% - 1440px/2);
          top: 357px;
          border: 1px dashed #D6D7D7;
        }
        
        .services-number {
          position: absolute;
          height: 20px;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 14px;
          line-height: 20px;
          text-transform: capitalize;
          color: #D4D5D4;
        }

        .services-cards-container {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 0px;
          position: absolute;
          width: 1439px;
          height: 771px;
          left: 80px;
          top: 437px;
          overflow: hidden;
          border-radius: 32px;
        }

        .services-cards-video {
          position: absolute;
          width: 100%;
          height: 100%;
          left: 0;
          top: 0;
          object-fit: cover;
          z-index: 0;
        }

        .services-card {
          box-sizing: border-box;
          width: 360px;
          height: 771px;
          background: transparent;
          border: 1px solid #EAEBEB;
          flex: none;
          flex-grow: 0;
          position: relative;
          overflow: hidden;
          z-index: 1;
        }
        
        .services-card-1 { order: 0; }
        .services-card-2 { order: 1; }
        .services-card-3 { order: 2; }
        .services-card-4 { order: 3; }

        .services-card-image {
          position: absolute;
          width: 100%;
          height: 100%;
          left: 0;
          top: 0;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          opacity: 0;
          transition: opacity 0.3s ease-in-out;
        }

        .services-card-gradient {
          position: absolute;
          width: 359px;
          height: 175px;
          left: 0px;
          bottom: 0px;
          background: linear-gradient(0deg, rgba(1, 0, 0, 0.55) 0%, rgba(1, 0, 0, 0) 100%);
          opacity: 0;
          transition: opacity 0.3s ease-in-out;
        }

        .services-card:hover .services-card-image,
        .services-card:hover .services-card-gradient,
        .services-card:hover .services-hidden-text {
          opacity: 1;
        }

        .services-card::after {
          content: '';
          position: absolute; inset: 0; z-index: 0; pointer-events: none;
          background: linear-gradient(0deg, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0) 45%);
        }
        .services-card-title {
          position: absolute;
          z-index: 1;
          text-shadow: 0 1px 10px rgba(0, 0, 0, 0.35);
          left: 30px;
          right: 30px;
          bottom: 28px;
          height: auto;
          font-family: 'Hubot Sans', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 32px;
          line-height: 38px;
          text-transform: capitalize;
          color: #FEFEFF;
        }
        
        .services-hidden-text {
          position: absolute;
          z-index: 1;
          width: 282px;
          height: 72px;
          left: 30px;
          top: 30px;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 16px;
          line-height: 24px;
          text-transform: capitalize;
          color: #FEFEFF;
          opacity: 0;
          transition: opacity 0.3s ease-in-out;
        }

        /* R2: each column shows its own framed photo (no shared background image) */
        .services-cards-container { background: radial-gradient(120% 80% at 50% 0%, #14532D 0%, #0B1F12 55%, #070D09 100%); }
        .services-card { border-color: rgba(254,254,255,0.10); }
        .svc-tile {
          position: relative; overflow: hidden; border-radius: 18px; background: #0B1F12;
          box-shadow: 0 18px 40px rgba(0,0,0,0.35), 0 0 0 1px rgba(254,254,255,0.08);
        }
        .svc-tile img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s ease; }
        .svc-tile-full { position: absolute; left: 30px; right: 30px; top: 128px; bottom: 120px; }
        .svc-tile-full.svc-tile-own { left: 50%; right: auto; width: min(260px, calc(100% - 60px)); transform: translateX(-50%); }
        .svc-tile-pair {
          position: absolute; left: 30px; right: 30px; top: 128px; bottom: 120px;
          display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 20px;
        }
        .svc-tile-small { width: min(200px, 100%); aspect-ratio: 1 / 1; flex: none; }
        .svc-tile-tag {
          position: absolute; left: 50%; bottom: 10px; transform: translateX(-50%); white-space: nowrap;
          font-family: 'Inter', sans-serif; font-size: 13px; line-height: 20px; font-weight: 500;
          color: #FEFEFF; background: #15803D; padding: 3px 10px; border-radius: 20px;
        }
        .svc-tile-pair .svc-tile-tag { bottom: -6px; }
        @media (hover: hover) {
          .services-card:hover .svc-tile img { transform: scale(1.04); }
        }
      `}),x.jsxs("div",{className:"services-header-frame",children:[x.jsxs(yt.div,{className:"services-title-frame",initial:{opacity:0,y:30},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.1},transition:{duration:.6},children:[x.jsx("h2",{className:"services-title",children:"Services"}),x.jsxs("p",{className:"services-description",children:["Plumbing repairs and replacements, water heaters, winterizing and minor home repairs, plus ",x.jsx("span",{className:"services-highlight",children:"Whole House Filtration Systems"}),", for homes in and around Seneca."]})]}),x.jsxs("div",{className:"services-progress-group",children:[x.jsx(yt.div,{className:"services-progress-bar",initial:{scaleX:0},whileInView:{scaleX:1},viewport:{once:!0,amount:.1},transition:{duration:1.2,ease:"easeInOut"}}),x.jsx(yt.div,{className:"services-progress-text-left",initial:{opacity:0},whileInView:{opacity:1},viewport:{once:!0,amount:.1},transition:{delay:.8,duration:.5},children:"Specializing In"}),x.jsx(yt.div,{className:"services-progress-text-right",initial:{opacity:0},whileInView:{opacity:1},viewport:{once:!0,amount:.1},transition:{delay:1,duration:.5},children:"10 Services & More"})]})]}),x.jsx("div",{className:"services-dashed-line"}),[{val:"01",f:0},{val:"02",f:.25},{val:"03",f:.5},{val:"04",f:.75}].map((i,e)=>x.jsx(yt.div,{className:"services-number",style:{width:"18px",left:`calc(80px + (100% - 160px) * ${i.f})`,top:"363px"},initial:{opacity:0,y:10},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{delay:.2+e*.1,duration:.4},children:i.val},i.val)),x.jsxs("div",{className:"services-cards-container",children:[x.jsxs("div",{className:"services-card services-card-1",children:[x.jsx("div",{className:"svc-tile svc-tile-full",children:x.jsx("img",{src:"./img/amb-bath.webp",alt:"A bathroom with a toilet, shower and vanity sink (stock photo, Unsplash)",width:1600,height:1067,loading:"lazy",style:{objectPosition:"52% 60%"}})}),x.jsx("div",{className:"services-hidden-text",children:"Waterline repair and replacement, toilets, kitchen and bathroom faucets, and drain lines inside and outside."}),x.jsx("div",{className:"services-card-gradient"}),x.jsx("div",{className:"services-card-title",children:"Plumbing Repair"})]}),x.jsxs("div",{className:"services-card services-card-2",children:[x.jsxs("div",{className:"svc-tile-pair",children:[x.jsx("div",{className:"svc-tile svc-tile-small",children:x.jsx("img",{src:"./img/heater-element-a.webp",alt:"Water heater element and thermostat panel opened up for repair by Cox",width:207,height:206,loading:"lazy"})}),x.jsx("div",{className:"svc-tile svc-tile-small",children:x.jsx("img",{src:"./img/heater-element-b.webp",alt:"Water heater thermostat and wiring during a Cox repair",width:211,height:206,loading:"lazy"})}),x.jsx("span",{className:"svc-tile-tag",children:"Cox job photos"})]}),x.jsx("div",{className:"services-hidden-text",children:"Water heater repair and replacement, and flushing for regular and tankless water heaters."}),x.jsx("div",{className:"services-card-gradient"}),x.jsx("div",{className:"services-card-title",children:"Water Heaters"})]}),x.jsxs("div",{className:"services-card services-card-3",children:[x.jsx("div",{className:"svc-tile svc-tile-full",children:x.jsx("img",{src:"./img/amb-frost-pipe.webp",alt:"A frosted outdoor pipe fitting in winter (stock photo, Unsplash)",width:1600,height:1067,loading:"lazy",style:{objectPosition:"58% 50%"}})}),x.jsx("div",{className:"services-hidden-text",children:"Home winterization before the cold sets in, and backflow installation."}),x.jsx("div",{className:"services-card-gradient"}),x.jsx("div",{className:"services-card-title",children:"Winterizing"})]}),x.jsxs("div",{className:"services-card services-card-4",children:[x.jsxs("div",{className:"svc-tile svc-tile-full svc-tile-own",children:[x.jsx("img",{src:"./img/filtration-wide.webp",alt:"Whole house filtration system Cox Plumbing installed on the water line",width:490,height:994,loading:"lazy",style:{objectPosition:"50% 62%"}}),x.jsx("span",{className:"svc-tile-tag",children:"Cox job photo"})]}),x.jsx("div",{className:"services-hidden-text",children:"Whole house filtration systems. Call 864-710-6211 for a quote."}),x.jsx("div",{className:"services-card-gradient"}),x.jsx("div",{className:"services-card-title",children:"Filtration"})]})]})]}),kh=()=>x.jsxs("section",{className:"testimonial-section",id:"reviews",children:[x.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap');

        .testimonial-section {
          width: 1600px;
          height: 1209px;
          background: #15803D;
          border-radius: 40px;
          overflow: hidden;
          flex: none;
          order: 5;
          flex-grow: 0;
          position: relative;
          margin: 0 auto;
          padding: 30px 40px;
          box-sizing: border-box;
        }

        .testimonial-top-frame {
          position: absolute;
          width: 1520px;
          height: 652px;
          left: 40px;
          top: 40px;
          background: #FEFEFF;
          border-radius: 32px;
          overflow: hidden;
        }

        .testimonial-top-image {
          position: absolute;
          width: 100%;
          height: 100%;
          left: 0;
          top: 0;
          /* portrait photo shown at its own height on the right so it sits clear of the title and glass card */
          background:
            linear-gradient(180deg, #166534 0, #166534 15%, rgba(22,101,52,0) 26%),
            linear-gradient(90deg, #166534 0, #166534 calc(100% - 620px), rgba(22,101,52,0) calc(100% - 520px)),
            url('./img/filtration-wide.webp') right 40px bottom / auto 88% no-repeat,
            #166534;
        }
        @media (max-width: 900px) {
          .testimonial-top-image {
            background: linear-gradient(180deg, rgba(22,101,52,0.15) 0%, rgba(22,101,52,0.35) 55%, rgba(22,101,52,0.8) 100%), url('./img/filtration-wide.webp') center 35% / cover no-repeat, #166534;
          }
        }

        .testimonial-title {
          position: absolute;
          width: 447px;
          height: 120px;
          left: 60px;
          top: 59px;
          font-family: 'Hubot Sans', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 104px;
          line-height: 120px;
          text-transform: capitalize;
          color: #FEFEFF;
          margin: 0;
        }

        .testimonial-floating-card {
          position: absolute;
          width: 347px;
          height: 340px;
          left: 56px;
          top: 174px;
          background: rgba(0, 0, 0, 0.08);
          border-radius: 24px;
          backdrop-filter: blur(10px);
        }

        .floating-card-quote-large {
          position: absolute;
          width: 287px;
          height: auto;
          left: 30px;
          top: 30px;
          font-family: 'Hubot Sans', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 24px;
          line-height: 28px;
          text-transform: capitalize;
          color: #FEFEFF;
        }

        .floating-card-line {
          position: absolute;
          width: 287px;
          height: 1px;
          left: 30px;
          top: 100px;
          background: #FEFEFF;
        }

        .floating-card-quote-small {
          position: absolute;
          width: 287px;
          height: 72px;
          left: 30px;
          top: 121px;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 16px;
          line-height: 24px;
          text-transform: capitalize;
          color: #FEFEFF;
        }

        .author-info-group {
          display: flex;
          flex-direction: row;
          align-items: flex-start;
          padding: 0px;
          gap: 12px;
          position: absolute;
          width: 194px;
          height: 45px;
          left: 30px;
        }
        
        .floating-card-author {
          top: 266px;
        }
        
        .review-card-author {
          top: 342px;
        }

        .author-avatar {
          width: 45px;
          height: 45px;
          display: flex; align-items: center; justify-content: center;
          font-family: 'Hubot Sans', sans-serif; font-weight: 700; font-size: 18px; color: #FEFEFF;
          background: #111418;
          background-size: cover;
          background-position: center;
          border-radius: 50%;
          flex: none;
          order: 0;
          flex-grow: 0;
        }

        .author-text-col {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: 0px;
          width: 137px;
          height: 42px;
          flex: none;
          order: 1;
          flex-grow: 0;
        }

        .author-name {
          width: 137px;
          height: 24px;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 18px;
          line-height: 24px;
          text-transform: capitalize;
          flex: none;
          order: 0;
          align-self: stretch;
          flex-grow: 0;
        }
        
        .author-name-light { color: #FEFEFF; }
        .author-name-dark { color: #4D3130; }

        .author-role {
          width: 137px;
          height: 20px;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 14px;
          line-height: 20px;
          text-transform: capitalize;
          flex: none;
          order: 1;
          align-self: stretch;
          flex-grow: 0;
        }
        
        .author-role-light { color: #FEFEFF; }
        .author-role-dark { color: #4D3130; }

        .rating-group {
          position: absolute;
          height: 146px;
          right: 60px;
          bottom: 60px;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          justify-content: flex-end;
        }

        .rating-score-row {
          display: flex;
          flex-direction: row;
          align-items: baseline;
        }

        .rating-score-large {
          font-family: 'Hubot Sans', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 104px;
          line-height: 120px;
          text-transform: capitalize;
          color: #FEFEFF;
        }

        .rating-score-small {
          font-family: 'Hubot Sans', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 26px;
          line-height: 30px;
          text-transform: capitalize;
          color: #FEFEFF;
        }

        .rating-text {
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 18px;
          line-height: 26px;
          text-transform: capitalize;
          color: #FEFEFF;
          margin-top: 0px;
        }

        .review-card {
          position: absolute;
          width: 490px;
          height: 417px;
          top: 723px;
          background: #FEFEFF;
          border-radius: 16px;
        }
        
        .review-card-1 { left: 40px; }
        .review-card-2 { left: 555px; }
        .review-card-3 { left: 1070px; }

        .review-card-quote.review-card-quote-short { font-family: 'Hubot Sans', sans-serif; font-weight: 500; font-size: 44px; line-height: 50px; letter-spacing: -1px; color: #1B1A1B; }
        @media (max-width: 900px) { .pp-root .review-card-quote.review-card-quote-short { font-size: 34px; line-height: 40px; } }
        .review-card-quote {
          position: absolute;
          width: 411px;
          height: 144px;
          left: 30px;
          top: 62px;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 18px;
          line-height: 24px;
          text-transform: capitalize;
          color: #4D3130;
        }

        .stars-group {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 0px;
          gap: 2px;
          position: absolute;
          width: 68px;
          height: 12px;
          left: 30px;
          top: 30px;
        }

        .star-ellipse {
          width: 12px;
          height: 12px;
          background: #15803D;
          border-radius: 50%;
          flex: none;
          flex-grow: 0;
        }

        .review-card-meta {
          position: absolute; left: 30px; top: 206px; width: calc(100% - 60px);
          font-family: 'Inter', sans-serif; font-size: 16px; line-height: 24px; color: #4F5A66;
        }
        .review-card-meta strong { color: #15803D; font-weight: 600; }
        .floating-card-meta {
          position: absolute; left: 30px; top: 205px; width: 287px;
          font-family: 'Inter', sans-serif; font-size: 16px; line-height: 24px; color: rgba(254,254,255,0.85);
        }
        @media (max-width: 1024px) {
          .pp-root .review-card-meta, .pp-root .floating-card-meta { position: relative; left: 0; top: 0; width: 100%; margin: -4px 0 16px; }
        }
        .review-card-line {
          position: absolute;
          width: 404px;
          height: 1px;
          left: 30px;
          top: 276px;
          background: #E8F7EC;
        }
      `}),x.jsxs(yt.div,{className:"testimonial-top-frame",initial:{opacity:0,y:60},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.1},transition:{duration:.8,ease:"easeOut"},children:[x.jsx("div",{className:"testimonial-top-image"}),x.jsx("h2",{className:"testimonial-title",children:"Reviews"}),x.jsxs(yt.div,{className:"testimonial-floating-card",initial:{opacity:0,x:-40},whileInView:{opacity:1,x:0},viewport:{once:!0,amount:.1},transition:{delay:.5,duration:.6,ease:"easeOut"},children:[x.jsx("div",{className:"floating-card-quote-large",children:"Recommended On Facebook."}),x.jsx("div",{className:"floating-card-line"}),x.jsx("div",{className:"floating-card-quote-small",children:"All six Facebook reviewers recommend Cox Plumbing and Home Repair."}),x.jsx("div",{className:"floating-card-meta",children:x.jsx("a",{href:mm,target:"_blank",rel:"noopener noreferrer",style:{color:"inherit"},children:"Read the reviews on our Facebook page"})}),x.jsxs("div",{className:"author-info-group floating-card-author",children:[x.jsx("div",{className:"author-avatar",style:{background:"#15803D"},"aria-hidden":"true",children:"CX"}),x.jsxs("div",{className:"author-text-col",children:[x.jsx("div",{className:"author-name",style:{color:"#FEFEFF"},children:"Cox Plumbing & Home Repair"}),x.jsx("div",{className:"author-role",style:{color:"#FEFEFF"},children:"Facebook page · Seneca, SC"})]})]})]}),x.jsxs("div",{className:"rating-group",children:[x.jsxs("div",{className:"rating-score-row",children:[x.jsx("div",{className:"rating-score-large",children:"100"}),x.jsx("div",{className:"rating-score-small",children:"%"})]}),x.jsx("div",{className:"rating-text",children:"Recommend Us On Facebook (6 Reviews)"})]})]}),x.jsxs(yt.div,{className:"review-card review-card-1",initial:{opacity:0,y:40},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.1},transition:{delay:.3,duration:.5,ease:"easeOut"},children:[x.jsxs("div",{className:"stars-group","aria-hidden":"true",children:[x.jsx("div",{className:"star-ellipse"}),x.jsx("div",{className:"star-ellipse",style:{background:"#111418"}})]}),x.jsx("div",{className:"review-card-quote review-card-quote-short",children:"Tankless Descaling"}),x.jsx("div",{className:"review-card-meta",children:"Tankless gas water heater descaling removes mineral buildup and restores hot water flow."}),x.jsx("div",{className:"review-card-line"}),x.jsxs("div",{className:"author-info-group review-card-author",children:[x.jsx("div",{className:"author-avatar","aria-hidden":"true",children:"CX"}),x.jsxs("div",{className:"author-text-col",children:[x.jsx("div",{className:"author-name author-name-dark",children:"Source"}),x.jsx("div",{className:"author-role author-role-dark",children:"Cox's Facebook flyer"})]})]})]}),x.jsxs(yt.div,{className:"review-card review-card-2",initial:{opacity:0,y:40},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.1},transition:{delay:.5,duration:.5,ease:"easeOut"},children:[x.jsxs("div",{className:"stars-group","aria-hidden":"true",children:[x.jsx("div",{className:"star-ellipse"}),x.jsx("div",{className:"star-ellipse",style:{background:"#111418"}})]}),x.jsx("div",{className:"review-card-quote review-card-quote-short",children:"Whole House Filtration"}),x.jsx("div",{className:"review-card-meta",children:"Whole house filtration systems, plumbed into your home's water line."}),x.jsx("div",{className:"review-card-line"}),x.jsxs("div",{className:"author-info-group review-card-author",children:[x.jsx("div",{className:"author-avatar","aria-hidden":"true",children:"CX"}),x.jsxs("div",{className:"author-text-col",children:[x.jsx("div",{className:"author-name author-name-dark",children:"Source"}),x.jsx("div",{className:"author-role author-role-dark",children:"Facebook post · Dec 14"})]})]})]}),x.jsxs(yt.div,{className:"review-card review-card-3",initial:{opacity:0,y:40},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.1},transition:{delay:.7,duration:.5,ease:"easeOut"},children:[x.jsxs("div",{className:"stars-group","aria-hidden":"true",children:[x.jsx("div",{className:"star-ellipse"}),x.jsx("div",{className:"star-ellipse",style:{background:"#111418"}})]}),x.jsx("div",{className:"review-card-quote review-card-quote-short",children:"Home Winterization"}),x.jsx("div",{className:"review-card-meta",children:"Home winterization before the cold sets in, plus backflow installation."}),x.jsx("div",{className:"review-card-line"}),x.jsxs("div",{className:"author-info-group review-card-author",children:[x.jsx("div",{className:"author-avatar","aria-hidden":"true",children:"CX"}),x.jsxs("div",{className:"author-text-col",children:[x.jsx("div",{className:"author-name author-name-dark",children:"Source"}),x.jsx("div",{className:"author-role author-role-dark",children:"Cox's business card"})]})]})]})]}),mf="Whole house filtration system Cox Plumbing plumbed into the water line, with the filter wrench hung beside it",gf="Whole house water filter housing Cox Plumbing installed on a plywood backer",Do=[{src:"./img/filtration-close.webp",pos:"50% 62%",alt:gf},{src:"./img/filtration-wide.webp",pos:"40% 66%",alt:mf}],Ro=[{src:"./img/filtration-wide.webp",pos:"60% 12%",alt:mf},{src:"./img/filtration-close.webp",pos:"70% 32%",alt:gf}],Lo=[{src:"./img/filtration-close.webp",pos:"20% 88%",alt:gf},{src:"./img/filtration-wide.webp",pos:"15% 40%",alt:mf}],Ao=[{src:"./img/filtration-wide.webp",pos:"50% 80%",alt:mf},{src:"./img/filtration-close.webp",pos:"85% 78%",alt:gf}],_4={enter:{y:"100%"},center:{y:0},exit:{y:"-100%"}},b4={enter:{y:"-100%"},center:{y:0},exit:{y:"100%"}},S4={enter:{x:"100%"},center:{x:0},exit:{x:"-100%"}},k4={enter:{x:"-100%"},center:{x:0},exit:{x:"100%"}},Eh=()=>{const[i,e]=G.useState(!1),[n,r]=G.useState(0);return G.useEffect(()=>{let o;return i&&(o=setInterval(()=>{r(l=>l+1)},3e3)),()=>clearInterval(o)},[i]),x.jsxs(yt.section,{className:"projects-section",onViewportEnter:()=>e(!0),onViewportLeave:()=>e(!1),viewport:{amount:.3},children:[x.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap');

        .projects-section {
          width: 1600px;
          height: 1168px;
          background: #FEFEFF;
          flex: none;
          order: 6;
          flex-grow: 0;
          position: relative;
          margin: 0 auto;
          overflow: hidden;
        }

        .projects-title {
          position: absolute;
          width: 1000px;
          height: 160px;
          left: calc(50% - 1000px/2);
          top: 80px;
          font-family: 'Hubot Sans', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 80px;
          line-height: 80px;
          text-align: center;
          text-transform: capitalize;
          color: #010000;
          margin: 0;
        }

        /* Center Cross Images */
        .project-frame-top {
          position: absolute;
          width: 260px;
          height: 260px;
          left: calc(50% - 130px);
          top: 260px;
          background: #533E3F;
          border-radius: 16px;
          overflow: hidden;
          z-index: 2;
        }

        .project-frame-right {
          position: absolute;
          width: 260px;
          height: 260px;
          left: calc(50% + 150px);
          top: 540px;
          background: #533E3F;
          border-radius: 16px;
          overflow: hidden;
          z-index: 2;
        }

        .project-frame-left {
          position: absolute;
          width: 260px;
          height: 260px;
          left: calc(50% - 410px);
          top: 540px;
          background: #533E3F;
          border-radius: 16px;
          overflow: hidden;
          z-index: 2;
        }

        .project-frame-bottom {
          position: absolute;
          width: 260px;
          height: 260px;
          left: calc(50% - 130px);
          top: 820px;
          background: #533E3F;
          border-radius: 16px;
          overflow: hidden;
          z-index: 2;
        }

        .project-img {
          position: absolute;
          width: 100%;
          height: 100%;
          object-fit: cover;
          left: 0;
          top: 0;
        }

        /* Center Badge Group */
        .project-badge-group {
          position: absolute;
          width: 207px;
          height: 153px;
          left: calc(50% - 103.5px);
          top: 593.5px;
          z-index: 3;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .badge-svg {
          position: absolute;
          width: 100%;
          height: 100%;
          left: 0;
          top: 0;
          object-fit: contain;
        }

        .badge-text {
          position: relative;
          z-index: 4;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 13px;
          line-height: 21px;
          text-transform: capitalize;
          color: #181819;
          background: #FEFEFF;
          padding: 8px 16px;
          border-radius: 20px;
        }
      `}),x.jsxs("h2",{className:"projects-title",children:["From Our Jobs",x.jsx("br",{}),"Around Seneca"]}),x.jsx("div",{className:"project-frame-top",children:x.jsx(rl,{initial:!1,children:x.jsx(yt.img,{className:"project-img",width:260,height:260,loading:"lazy",src:Do[n%Do.length].src,alt:Do[n%Do.length].alt,style:{objectPosition:Do[n%Do.length].pos},variants:_4,initial:"enter",animate:"center",exit:"exit",transition:{duration:.8,ease:"easeInOut"}},n)})}),x.jsx("div",{className:"project-frame-right",children:x.jsx(rl,{initial:!1,children:x.jsx(yt.img,{className:"project-img",width:260,height:260,loading:"lazy",src:Ro[n%Ro.length].src,alt:Ro[n%Ro.length].alt,style:{objectPosition:Ro[n%Ro.length].pos},variants:k4,initial:"enter",animate:"center",exit:"exit",transition:{duration:.8,ease:"easeInOut"}},n)})}),x.jsx("div",{className:"project-frame-left",children:x.jsx(rl,{initial:!1,children:x.jsx(yt.img,{className:"project-img",width:260,height:260,loading:"lazy",src:Lo[n%Lo.length].src,alt:Lo[n%Lo.length].alt,style:{objectPosition:Lo[n%Lo.length].pos},variants:S4,initial:"enter",animate:"center",exit:"exit",transition:{duration:.8,ease:"easeInOut"}},n)})}),x.jsx("div",{className:"project-frame-bottom",children:x.jsx(rl,{initial:!1,children:x.jsx(yt.img,{className:"project-img",width:260,height:260,loading:"lazy",src:Ao[n%Ao.length].src,alt:Ao[n%Ao.length].alt,style:{objectPosition:Ao[n%Ao.length].pos},variants:b4,initial:"enter",animate:"center",exit:"exit",transition:{duration:.8,ease:"easeInOut"}},n)})}),x.jsxs("div",{className:"project-badge-group",children:[x.jsx("svg",{className:"badge-svg",viewBox:"0 0 207 153","aria-hidden":"true",children:x.jsx("path",{d:"M103.5 4 C126 30 150 22 203 30 C190 60 190 93 203 123 C150 131 126 123 103.5 149 C81 123 57 131 4 123 C17 93 17 60 4 30 C57 22 81 30 103.5 4 Z",fill:"#15803D"})}),x.jsxs("span",{className:"badge-text",children:[x.jsx("span",{className:"bt-long",children:"Photos From "}),"Our Page"]})]})]})},Gy=[{id:"reno",tabTitle:"Plumbing Repair & Replacement",tabSub:"Waterlines, toilets, faucets, drains",badge:"Plumbing",iconStroke:"#676667",iconBg:"#F2F3F3",iconPath:x.jsx("g",{strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",fill:"none",children:x.jsx("path",{d:"M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z"})}),priceAmount:"Plumbing",priceMo:"",desc:"Waterline repair and replacement, toilet repair and replacement, kitchen and bathroom faucet repair and replacement, and drain line repair inside and outside the house. Plus whole house filtration systems: call for a quote.",features:["Waterline Repair/Replacement","Toilet Repair/Replacement","Kitchen & Bathroom Faucets","Drain Lines Inside/Outside","Whole House Filtration"]},{id:"maint",tabTitle:"Water Heaters",tabSub:"Repair, replacement, flushing, descaling",iconStroke:"#676667",iconBg:"#F2F3F3",iconPath:x.jsxs("g",{strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",fill:"none",children:[x.jsx("path",{d:"M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"}),x.jsx("path",{d:"M12 8V12L15 15"})]}),priceAmount:"Water Heaters",priceMo:"",desc:"Water heater repair and replacement, and flushing for regular and tankless water heaters. Descaling for tankless gas water heaters removes mineral buildup to help keep your hot water flowing.",features:["Water Heater Repair","Water Heater Replacement","Regular Heater Flushing","Tankless Heater Flushing","Tankless Gas Descaling"]},{id:"gas",tabTitle:"Home Repair & Winterizing",tabSub:"Winterization, backflow, minor electrical",iconStroke:"#676667",iconBg:"#F2F3F3",iconPath:x.jsxs("g",{strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",fill:"none",children:[x.jsx("path",{d:"M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z"}),x.jsx("path",{d:"M14 2V8H20"})]}),priceAmount:"Home Repair",priceMo:"",desc:"Home winterization, backflow installation, minor electrical repair and minor home repairs. The business card ends with “and more”, so if it is on your list, just ask.",features:["Home Winterization","Backflow Installation","Minor Electrical Repair","Minor Home Repairs","And More"]}],qy=()=>{const[i,e]=G.useState(0),n=Gy[i];return x.jsxs("section",{className:"pricing-section",id:"how",children:[x.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');

        .pricing-section {
          width: 1600px;
          background: #FEFEFF;
          flex: none;
          order: 7;
          flex-grow: 0;
          position: relative;
          margin: 0 auto;
          padding: 80px 0;
          display: flex;
          justify-content: center;
        }

        .pricing-container {
          width: 1440px;
          background: #242524;
          border-radius: 32px;
          padding: 80px;
          display: flex;
          flex-direction: column;
          box-sizing: border-box;
          position: relative;
        }

        .pricing-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 60px;
        }

        .pricing-title-col {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .pricing-title {
          font-family: 'Hubot Sans', sans-serif;
          font-weight: 500;
          font-size: 80px;
          line-height: 80px;
          letter-spacing: -2px;
          color: #FEFEFF;
          margin: 0;
        }

        .pricing-title-gray {
          color: #8D8D8C;
        }

        .pricing-trusted {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 20px;
        }

        .trusted-avatars {
          display: flex;
          flex-direction: row;
        }

        .trusted-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 2px solid #242524;
          margin-left: -12px;
          background-size: cover;
          background-position: center;
        }
        
        .trusted-avatar:first-child {
          margin-left: 0;
        }

        .trusted-info {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .trusted-stars {
          display: flex;
          gap: 4px;
        }

        .trusted-star {
          width: 10px;
          height: 10px;
          background: #4ADE80;
          border-radius: 50%;
        }

        .trusted-text {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: #FEFEFF;
          font-weight: 500;
        }

        .pricing-content {
          display: flex;
          flex-direction: row;
          gap: 30px;
        }

        /* Left Column */
        .pricing-left {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .pricing-options-card {
          background: #F7F5EA;
          border-radius: 24px;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .pricing-option {
          background: #FEFEFF;
          border-radius: 16px;
          padding: 20px 24px;
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          transition: box-shadow 0.2s ease;
        }

        .pricing-option-active {
          box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.05);
        }

        .option-left {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 16px;
        }

        .option-icon {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s ease;
        }

        .option-text-col {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        
        .option-title-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .option-title {
          font-family: 'Inter', sans-serif;
          font-size: 20px;
          font-weight: 600;
          color: #1B1A1B;
        }

        .option-badge {
          background: #111418;
          border-radius: 20px;
          padding: 4px 10px;
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          font-weight: 500;
          color: #FEFEFF;
        }

        .option-price {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: #676667;
        }

        .option-radio {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #EBEAEB;
        }

        .option-radio-active {
          background: #1B1A1B;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .discovery-call-info {
          display: flex;
          flex-direction: column;
          gap: 20px;
          padding: 0 10px;
        }

        .discovery-text {
          font-family: 'Inter', sans-serif;
          font-size: 16px;
          line-height: 24px;
          color: #FEFEFF;
          max-width: 350px;
        }

        .discovery-text span {
          color: #4ADE80;
        }

        .discovery-author {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 12px;
        }

        .pricing-author-pic {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: #15803D;
          color: #FEFEFF;
          display: flex; align-items: center; justify-content: center;
          font-family: 'Hubot Sans', sans-serif; font-weight: 700; font-size: 17px; letter-spacing: 0.5px;
          position: relative;
        }
        
        .author-badge {
          position: absolute;
          width: 16px;
          height: 16px;
          background: #15803D;
          border-radius: 50%;
          border: 2px solid #242524;
          bottom: -2px;
          right: -2px;
        }

        .pricing-author-details {
          display: flex;
          flex-direction: column;
        }

        .pricing-author-name {
          font-family: 'Inter', sans-serif;
          font-size: 16px;
          font-weight: 600;
          color: #FEFEFF;
        }

        .pricing-author-role {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          color: #8D8D8C;
        }

        /* Right Column */
        .pricing-right {
          flex: 1.2;
          background: #373637;
          border-radius: 24px;
          padding: 50px;
          display: flex;
          flex-direction: column;
        }
        
        .right-top-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 30px;
        }

        .price-display {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .starts-at {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: #E0E1E1;
        }

        .price-amount {
          font-family: 'Hubot Sans', sans-serif;
          font-size: 64px;
          font-weight: 600;
          color: #FEFEFF;
          display: flex;
          align-items: baseline;
          line-height: 1;
        }

        .price-mo {
          font-family: 'Inter', sans-serif;
          font-size: 16px;
          color: #E0E1E1;
          font-weight: 400;
          margin-left: 5px;
        }

        .pricing-get-started-btn {
          position: relative;
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 5px 15px 5px 54px;
          background: #F7F5EA;
          border-radius: 10px;
          cursor: pointer;
          border: none;
          text-decoration: none;
          transition: transform 0.2s;
          min-height: 49px;
        }
        
        .pricing-get-started-btn:hover {
          transform: scale(1.02);
        }

        .pricing-btn-icon {
          position: absolute;
          left: 5px;
          top: 5px;
          width: 39px;
          height: 39px;
          background: #15803D;
          border-radius: 8px;
          display: flex;
          align-items: center;
          transition: width 0.3s ease;
        }

        .pricing-btn-icon svg {
          position: absolute;
          left: 11.5px;
          transition: left 0.3s ease;
        }
        
        .pricing-btn-text {
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 600;
          font-size: 16px;
          color: #1B1A1B;
          position: relative;
          z-index: 2;
          transition: all 0.3s ease;
        }

        .pricing-get-started-btn:hover .pricing-btn-icon {
          width: calc(100% - 10px);
        }
        
        .pricing-get-started-btn:hover .pricing-btn-icon svg {
          left: calc(100% - 27.5px);
        }
        
        .pricing-get-started-btn:hover .pricing-btn-text {
          color: #FEFEFF;
        }

        .pricing-desc {
          font-family: 'Inter', sans-serif;
          font-size: 16px;
          line-height: 24px;
          color: #FEFEFF;
          max-width: 450px;
          margin-bottom: 50px;
        }

        .features-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        .feature-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }

        .feature-icon {
          width: 20px;
          height: 20px;
          background: #FEFEFF;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex: none;
        }

        .feature-text {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: #FEFEFF;
          line-height: 20px;
        }
      `}),x.jsxs("div",{className:"pricing-container",children:[x.jsxs("div",{className:"pricing-header",children:[x.jsxs("div",{className:"pricing-title-col",children:[x.jsx("h2",{className:"pricing-title",children:"What Do You"}),x.jsx("h2",{className:"pricing-title pricing-title-gray",children:"Need Done?"})]}),x.jsxs("div",{className:"pricing-trusted",children:[x.jsxs("div",{className:"trusted-avatars","aria-hidden":"true",children:[x.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/filtration-close.webp')"}}),x.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/heater-element-a.webp')"}}),x.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/heater-element-b.webp')"}}),x.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/filtration-wide.webp')"}}),x.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/logo.webp')"}})]}),x.jsxs("div",{className:"trusted-info",children:[x.jsxs("div",{className:"trusted-stars",children:[x.jsx("div",{className:"trusted-star"}),x.jsx("div",{className:"trusted-star"}),x.jsx("div",{className:"trusted-star"}),x.jsx("div",{className:"trusted-star"}),x.jsx("div",{className:"trusted-star"})]}),x.jsx("div",{className:"trusted-text",children:"Photos from our own jobs"})]})]})]}),x.jsxs("div",{className:"pricing-content",children:[x.jsxs("div",{className:"pricing-left",children:[x.jsx("div",{className:"pricing-options-card",children:Gy.map((r,o)=>{const l=i===o;return x.jsxs("div",{role:"button",tabIndex:0,"aria-pressed":l,onKeyDown:u=>{(u.key==="Enter"||u.key===" ")&&(u.preventDefault(),e(o))},className:`pricing-option ${l?"pricing-option-active":""}`,onClick:()=>e(o),onMouseEnter:()=>e(o),children:[x.jsxs("div",{className:"option-left",children:[x.jsx("div",{className:"option-icon",style:{background:l?"#E8F7EC":r.iconBg},children:x.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:Ws.cloneElement(r.iconPath,{stroke:l?"#111418":r.iconStroke})})}),x.jsxs("div",{className:"option-text-col",children:[x.jsxs("div",{className:"option-title-row",children:[x.jsx("span",{className:"option-title",children:r.tabTitle}),r.badge&&x.jsx("span",{className:"option-badge",children:r.badge})]}),x.jsx("span",{className:"option-price",children:r.tabSub})]})]}),x.jsx("div",{className:l?"option-radio-active":"option-radio",style:l?{width:"24px",height:"24px",borderRadius:"50%"}:{},children:l&&x.jsx("svg",{width:"12",height:"12",viewBox:"0 0 12 12",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:x.jsx("path",{d:"M10 3L4.5 8.5L2 6",stroke:"white",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})})]},r.id)})}),x.jsxs("div",{className:"discovery-call-info",children:[x.jsxs("p",{className:"discovery-text",children:["Not sure what you need? ",x.jsx("span",{children:"Just call."})," Or email ",y4," and tell us about the job."]}),x.jsxs("div",{className:"discovery-author",children:[x.jsxs("div",{className:"pricing-author-pic","aria-hidden":"true",children:["CX",x.jsx("div",{className:"author-badge"})]}),x.jsxs("div",{className:"pricing-author-details",children:[x.jsx("span",{className:"pricing-author-name",children:"Cox Plumbing and Home Repair, LLC"}),x.jsxs("span",{className:"pricing-author-role",children:["Seneca, SC · ",Yi]})]})]})]})]}),x.jsx("div",{className:"pricing-right",children:x.jsx(rl,{mode:"wait",children:x.jsxs(yt.div,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},transition:{duration:.3,ease:"easeInOut"},style:{display:"flex",flexDirection:"column"},children:[x.jsxs("div",{className:"right-top-row",children:[x.jsxs("div",{className:"price-display",children:[x.jsx("span",{className:"starts-at",children:"We handle"}),x.jsxs("div",{className:"price-amount",children:[n.priceAmount,x.jsx("span",{className:"price-mo",children:n.priceMo})]})]}),x.jsxs("a",{href:Ei,className:"pricing-get-started-btn",children:[x.jsx("div",{className:"pricing-btn-icon",children:x.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:x.jsx("path",{d:"M2 8H14M14 8L8 2M14 8L8 14",stroke:"white",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:"2 2"})})}),x.jsx("span",{className:"pricing-btn-text",children:"Call Us"})]})]}),x.jsx("p",{className:"pricing-desc",children:n.desc}),x.jsx("div",{className:"features-grid",children:n.features.map((r,o)=>x.jsxs("div",{className:"feature-item",children:[x.jsx("div",{className:"feature-icon",children:x.jsx("svg",{width:"10",height:"10",viewBox:"0 0 12 12",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:x.jsx("path",{d:"M10 3L4.5 8.5L2 6",stroke:"#373637",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})}),x.jsx("span",{className:"feature-text",children:r})]},o))})]},i)})})]})]})]})},E4={General:[{question:"What work do you take on?",answer:"A wide variety of plumbing and home repair services. Our business card lists waterline repair/replacement, toilet repair/replacement, water heater repair/replacement, kitchen and bathroom faucet repair/replacement, drain line repair inside and outside, regular and tankless water heater flushing, home winterization, minor electrical repair, minor home repairs and backflow installation, and more."},{question:"Where are you based?",answer:"Seneca, South Carolina. Call 864-710-6211 to check we can get to you."},{question:"When can I call?",answer:"Our hours are listed as always open, so call 864-710-6211 any time. You can also email coxphr@gmail.com or message our Facebook page."},{question:"Do you service tankless water heaters?",answer:"Yes. We flush regular and tankless water heaters, and we offer descaling for tankless gas water heaters. Descaling removes mineral buildup, improves efficiency, extends unit life, restores hot water flow and helps prevent costly repairs."},{question:"Do you install water filtration?",answer:"Yes, we offer whole house filtration systems. Call us at 864-710-6211 for a quote."}]},T4=Object.values(E4).flat().slice(0,5),Th=()=>{const[i,e]=G.useState(0);return x.jsxs("section",{className:"faq-section",id:"faq",children:[x.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');

        .faq-section {
          width: 1600px;
          background: #FEFEFF;
          flex: none;
          order: 8;
          flex-grow: 0;
          position: relative;
          margin: 0 auto;
          padding: 100px 0;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .faq-title {
          font-family: 'Hubot Sans', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 80px;
          line-height: 80px;
          text-align: center;
          text-transform: capitalize;
          color: #010000;
          margin: 0 0 60px 0;
        }

        .faq-container {
          width: 800px;
          background: #F4F3EB;
          border-radius: 40px;
          padding: 40px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }


        /* FAQ Items */
        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .faq-item {
          background: #FEFEFF;
          border-radius: 20px;
          padding: 14px 32px;
          transition: all 0.3s ease;
        }

        .faq-question-row {
          width: 100%; background: none; border: 0; padding: 0; text-align: left; cursor: pointer; min-height: 44px; gap: 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .faq-question {
          font-family: 'Inter', sans-serif;
          font-size: 18px;
          font-weight: 500;
          color: #1B1A1B;
          margin: 0;
        }

        .faq-icon {
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
        }

        .faq-icon-active {
          background: #F0F1F0;
        }

        .faq-answer {
          margin-top: 16px;
          font-family: 'Inter', sans-serif;
          font-size: 16px;
          line-height: 25px;
          color: #5a595a;
          display: none;
          margin-bottom: 10px;
        }

        .faq-answer-active {
          display: block;
          animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Bottom Banner */
        .faq-bottom-banner {
          background: #EBEBE0;
          border-radius: 30px;
          padding: 24px 32px;
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
          margin-top: 16px;
        }

        .banner-avatars {
          display: flex;
          flex-direction: row;
        }

        .banner-avatar {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          border: 3px solid #EBEBE0;
          margin-left: -16px;
          background-size: cover;
          background-position: center;
        }
        
        .banner-avatar:first-child {
          margin-left: 0;
        }

        .banner-contact {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 8px;
        }

        .banner-text {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: #676667;
        }

        .banner-email-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .banner-email {
          text-decoration: none; display: inline-flex; min-height: 44px; align-items: center;
          font-family: 'Inter', sans-serif;
          font-size: 18px;
          font-weight: 500;
          color: #1B1A1B;
        }
      `}),x.jsx("h2",{className:"faq-title",children:"FAQ"}),x.jsxs("div",{className:"faq-container",children:[x.jsx("div",{className:"faq-list",children:T4.map((n,r)=>{const o=i===r;return x.jsxs("div",{className:"faq-item",children:[x.jsxs("button",{type:"button",className:"faq-question-row","aria-expanded":o,onClick:()=>e(o?null:r),children:[x.jsx("h3",{className:"faq-question",children:n.question}),x.jsx("div",{className:`faq-icon ${o?"faq-icon-active":""}`,children:o?x.jsx("svg",{width:"12",height:"2",viewBox:"0 0 12 2",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:x.jsx("rect",{width:"12",height:"2",fill:"#676667"})}):x.jsx("svg",{width:"12",height:"12",viewBox:"0 0 12 12",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:x.jsx("path",{d:"M5 5V0H7V5H12V7H7V12H5V7H0V5H5Z",fill:"#1B1A1B"})})})]}),x.jsx("div",{className:`faq-answer ${o?"faq-answer-active":""}`,children:n.answer})]},r)})}),x.jsxs("div",{className:"faq-bottom-banner",children:[x.jsxs("div",{className:"banner-avatars","aria-hidden":"true",children:[x.jsx("div",{className:"banner-avatar",style:{backgroundImage:"url('./img/filtration-close.webp')"}}),x.jsx("div",{className:"banner-avatar",style:{backgroundImage:"url('./img/heater-element-a.webp')"}}),x.jsx("div",{className:"banner-avatar",style:{backgroundImage:"url('./img/logo.webp')"}})]}),x.jsxs("div",{className:"banner-contact",children:[x.jsx("span",{className:"banner-text",children:"More questions? Send us an email."}),x.jsxs("div",{className:"banner-email-row",children:[x.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[x.jsx("rect",{x:"4",y:"6",width:"16",height:"12",rx:"2",stroke:"#111418",strokeWidth:"2"}),x.jsx("path",{d:"M4 8L12 13L20 8",stroke:"#111418",strokeWidth:"2"})]}),x.jsx("a",{className:"banner-email",href:"mailto:coxphr@gmail.com",children:"coxphr@gmail.com"})]})]})]})]})]})},Ch=i=>x.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:i}),C4=[{label:"Phone",value:Yi,href:Ei,external:!1,icon:Ch(x.jsx("path",{d:"M22 16.92V21C22 21.5523 21.5523 22 21 22C10.5066 22 2 13.4934 2 3C2 2.44772 2.44772 2 3 2H7.08C7.5878 2 8.01639 2.3769 8.07342 2.88049L8.52843 6.8998C8.57143 7.27964 8.42398 7.65349 8.13845 7.91572L5.80806 10.0559C7.38799 13.4243 10.5757 16.612 13.9441 18.1919L16.0843 15.8615C16.3465 15.576 16.7204 15.4286 17.1002 15.4716L21.1195 15.9266C21.6231 15.9836 22 16.4122 22 16.92Z",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}))},{label:"Email",value:"coxphr@gmail.com",href:"mailto:coxphr@gmail.com",external:!1,icon:Ch(x.jsxs(x.Fragment,{children:[x.jsx("path",{d:"M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}),x.jsx("path",{d:"M22 6L12 13L2 6",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})]}))},{label:"Facebook",value:"Cox Plumbing and Home Repair, LLC",href:mm,external:!0,icon:Ch(x.jsx("path",{d:"M21 11.5C21 16.1944 16.9706 20 12 20C10.7441 20 9.54924 19.761 8.46162 19.3361C7.81724 19.0843 7.08581 19.1416 6.48627 19.4891L4.85503 20.4354C4.30058 20.7573 3.65595 20.183 3.88219 19.5694C4.05315 19.1056 4.12076 18.6655 4.09579 18.1963C4.05389 17.4093 3.75438 16.666 3.32785 16.0029C2.47402 14.675 2 13.136 2 11.5C2 6.80558 6.02944 3 11 3C15.9706 3 20 6.80558 20 11.5Z",stroke:"#FEFEFF",strokeWidth:"2"}))}],Za=()=>x.jsxs("section",{className:"cta-section",id:"contact",children:[x.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');

        .cta-section {
          width: 1600px;
          height: auto;
          flex: none;
          order: 9;
          flex-grow: 0;
          position: relative;
          margin: 0 auto;
          padding: 60px 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: url('./img/hero.webp') 80% 72% / cover no-repeat, #0A0A0A;
          box-sizing: border-box;
          border-radius: 32px;
          overflow: hidden;
        }

        @media (max-width: 900px) {
          .cta-section { background: url('./img/hero.webp') 82% 75% / cover no-repeat, #0A0A0A !important; }
        }

        .cta-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, rgba(10, 10, 10, 0.9) 0%, rgba(10, 10, 10, 0.6) 50%, rgba(10, 10, 10, 0.2) 100%);
          z-index: 1;
        }

        .cta-content {
          position: relative;
          z-index: 2;
          width: 1440px;
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          align-items: center;
          gap: 60px;
        }

        /* Left Column */
        .cta-left {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          max-width: 900px;
        }

        .cta-title {
          font-family: 'Hubot Sans', sans-serif;
          font-weight: 500;
          font-size: 70px;
          line-height: 90px;
          color: #FEFEFF;
          margin: 0 0 24px 0;
          letter-spacing: -1px;
        }

        .cta-title span {
          color: rgba(255, 255, 255, 0.5);
        }

        .cta-desc {
          font-family: 'Inter', sans-serif;
          font-weight: 400;
          font-size: 18px;
          line-height: 28px;
          color: rgba(255, 255, 255, 0.8);
          margin: 0 0 40px 0;
          max-width: 500px;
        }

        .cta-call-btn {
          position: relative;
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 5px 15px 5px 54px;
          background: #15803D;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          outline: none;
          transition: transform 0.2s;
          margin-bottom: 120px;
          min-height: 49px;
        }
        
        .cta-call-btn:hover {
          transform: scale(1.02);
        }

        .call-icon {
          position: absolute;
          left: 5px;
          top: 5px;
          width: 39px;
          height: 39px;
          background: #FEFEFF;
          border-radius: 8px;
          display: flex;
          align-items: center;
          transition: width 0.3s ease;
        }

        .call-icon svg {
          position: absolute;
          left: 12.5px;
          transition: left 0.3s ease;
        }

        .call-text {
          font-family: 'Inter', sans-serif;
          font-weight: 500;
          font-size: 18px;
          color: #FEFEFF;
          position: relative;
          z-index: 2;
          transition: all 0.3s ease;
          transform: translateX(0);
        }

        .cta-call-btn:hover .call-icon {
          width: calc(100% - 10px);
        }
        
        .cta-call-btn:hover .call-icon svg {
          left: calc(100% - 26.5px);
        }

        .cta-call-btn:hover .call-text {
          color: #15803D;
          transform: translateX(-39px);
        }

        .cta-trusted {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 16px;
        }

        .trusted-avatars {
          display: flex;
          flex-direction: row;
        }

        .trusted-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 2px solid transparent;
          margin-left: -10px;
          background-size: cover;
          background-position: center;
        }
        
        .trusted-avatar:first-child {
          margin-left: 0;
        }

        .trusted-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .trusted-stars {
          display: flex;
          gap: 3px;
        }

        .trusted-star {
          width: 8px;
          height: 8px;
          background: #4ADE80;
          border-radius: 50%;
        }

        .trusted-text {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          color: #FEFEFF;
          font-weight: 500;
        }

        /* Right Column (Form) */
        .cta-right {
          flex: 1;
          display: flex;
          justify-content: flex-end;
        }

        .glass-form {
          width: 100%;
          max-width: 480px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 32px;
          padding: 30px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          box-sizing: border-box;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.2);
        }

        .form-header {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          margin-bottom: 8px;
        }

        .form-header-icon {
          width: 48px;
          height: 48px;
          background: rgba(255, 255, 255, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex: none;
        }

        .form-header-text {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .form-title {
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          font-size: 22px;
          color: #FEFEFF;
          margin: 0;
        }

        .form-subtitle {
          font-family: 'Inter', sans-serif;
          font-weight: 400;
          font-size: 14px;
          color: rgba(255, 255, 255, 0.7);
          margin: 0;
        }

        .form-row {
          display: flex;
          gap: 16px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
          flex: 1;
        }

        .form-label {
          font-family: 'Inter', sans-serif;
          font-weight: 500;
          font-size: 13px;
          color: #FEFEFF;
        }

        .input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0.7;
        }
        
        .input-icon-right {
          left: auto;
          right: 14px;
        }

        .glass-input {
          width: 100%;
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 12px;
          padding: 12px 12px 12px 40px;
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          color: #FEFEFF;
          box-sizing: border-box;
          outline: none;
          transition: background 0.2s, border 0.2s;
        }
        
        .glass-input::placeholder {
          color: rgba(255, 255, 255, 0.6);
        }

        .glass-input:focus {
          background: rgba(255, 255, 255, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.4);
        }

        .glass-select {
          appearance: none;
          cursor: pointer;
        }
        
        .glass-select option {
          background: #2B2A2B;
          color: #FEFEFF;
        }

        .glass-textarea {
          padding-top: 12px;
          resize: vertical;
          min-height: 80px;
        }

        .form-checkbox {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: -4px;
        }

        .checkbox-custom {
          width: 16px;
          height: 16px;
          background: #FEFEFF;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .checkbox-text {
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.7);
        }

        .submit-btn {
          width: 100%;
          background: #FEFEFF;
          border: none;
          border-radius: 8px;
          padding: 14px;
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          font-size: 15px;
          color: #15803D;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          transition: background 0.2s;
          margin-top: 4px;
        }

        .submit-btn:hover {
          background: #F0F1F0;
        }

        .secure-info {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          margin-top: 4px;
        }

        a.cta-call-btn, a.submit-btn { text-decoration: none; }
        .glass-link { display: flex; align-items: center; min-height: 46px; font-size: 16px !important; text-decoration: none; position: relative; overflow-wrap: anywhere; }
        .glass-link:hover { background: rgba(255,255,255,0.2); }
        .form-label { font-size: 14px !important; }
        .secure-text {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          color: rgba(255, 255, 255, 0.6);
        }
      `}),x.jsx("div",{className:"cta-overlay"}),x.jsxs("div",{className:"cta-content",children:[x.jsxs("div",{className:"cta-left",children:[x.jsxs("h2",{className:"cta-title",children:["Need A Plumber In Seneca?",x.jsx("br",{}),x.jsx("span",{children:"Call Cox Today."})]}),x.jsx("p",{className:"cta-desc",children:"Plumbing and home repair, from a dripping faucet to a new water heater. Reliable and local. Call, email or message us on Facebook."}),x.jsxs("a",{href:Ei,className:"cta-call-btn",children:[x.jsx("div",{className:"call-icon",children:x.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:x.jsx("path",{d:"M22 16.92V21C22 21.5523 21.5523 22 21 22C10.5066 22 2 13.4934 2 3C2 2.44772 2.44772 2 3 2H7.08C7.5878 2 8.01639 2.3769 8.07342 2.88049L8.52843 6.8998C8.57143 7.27964 8.42398 7.65349 8.13845 7.91572L5.80806 10.0559C7.38799 13.4243 10.5757 16.612 13.9441 18.1919L16.0843 15.8615C16.3465 15.576 16.7204 15.4286 17.1002 15.4716L21.1195 15.9266C21.6231 15.9836 22 16.4122 22 16.92Z",fill:"#15803D"})})}),x.jsxs("span",{className:"call-text",children:["Call ",Yi]})]}),x.jsxs("div",{className:"cta-trusted",children:[x.jsxs("div",{className:"trusted-avatars","aria-hidden":"true",children:[x.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/filtration-close.webp')"}}),x.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/heater-element-a.webp')"}}),x.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/heater-element-b.webp')"}}),x.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/filtration-wide.webp')"}}),x.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/logo.webp')"}})]}),x.jsxs("div",{className:"trusted-info",children:[x.jsxs("div",{className:"trusted-stars",children:[x.jsx("div",{className:"trusted-star"}),x.jsx("div",{className:"trusted-star"}),x.jsx("div",{className:"trusted-star"}),x.jsx("div",{className:"trusted-star"}),x.jsx("div",{className:"trusted-star"})]}),x.jsx("div",{className:"trusted-text",children:"100% recommend us on Facebook (6 reviews)"})]})]})]}),x.jsx("div",{className:"cta-right",children:x.jsxs("div",{className:"glass-form",children:[x.jsxs("div",{className:"form-header",children:[x.jsx("div",{className:"form-header-icon",children:x.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[x.jsx("path",{d:"M14.7 6.3L16.1 7.7L9.4 14.4C9.1 14.7 8.6 14.7 8.3 14.4L7.6 13.7C7.3 13.4 7.3 12.9 7.6 12.6L14.7 6.3Z",stroke:"#FEFEFF",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),x.jsx("path",{d:"M14.7 6.3L18.4 2.6C18.8 2.2 19.4 2.2 19.8 2.6L21.4 4.2C21.8 4.6 21.8 5.2 21.4 5.6L17.7 9.3L14.7 6.3Z",stroke:"#FEFEFF",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),x.jsx("path",{d:"M9.4 14.4L2.6 21.2C2.2 21.6 2.2 22.2 2.6 22.6L4.2 24.2C4.6 24.6 5.2 24.6 5.6 24.2L12.4 17.4L9.4 14.4Z",stroke:"#FEFEFF",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]})}),x.jsxs("div",{className:"form-header-text",children:[x.jsx("h3",{className:"form-title",children:"Reach Cox"}),x.jsx("p",{className:"form-subtitle",children:"Call, email, or message us on Facebook."})]})]}),C4.map(i=>x.jsxs("div",{className:"form-group",children:[x.jsx("span",{className:"form-label",children:i.label}),x.jsxs("a",{className:"glass-input glass-link",href:i.href,...i.external?{target:"_blank",rel:"noopener noreferrer"}:{},children:[x.jsx("span",{className:"input-icon","aria-hidden":"true",children:i.icon}),i.value]})]},i.label)),x.jsxs("a",{href:Ei,className:"submit-btn",children:["Call ",Yi,x.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[x.jsx("path",{d:"M5 12H19",stroke:"#111418",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}),x.jsx("path",{d:"M12 5L19 12L12 19",stroke:"#111418",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})]})]}),x.jsx("div",{className:"secure-info",children:x.jsx("span",{className:"secure-text",children:"Seneca, SC · Hours listed as always open"})})]})})]})]}),P4=()=>x.jsxs("footer",{className:"footer-outer",children:[x.jsxs("div",{className:"footer-section",children:[x.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');

        .footer-section {
          width: 1600px;
          background: #FEFEFF;
          flex: none;
          order: 10;
          flex-grow: 0;
          position: relative;
          margin: 0 auto;
          padding: 100px 80px 60px 80px;
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          box-sizing: border-box;
          border-top: 1px solid #EBEAEB;
        }

        /* Left Column */
        .footer-left {
          display: flex;
          flex-direction: column;
          max-width: 500px;
        }

        .footer-logo-area {
          margin-bottom: 60px;
        }

        .footer-logo-img {
          height: 32px;
          width: auto;
          margin-bottom: 16px;
          display: block;
        }

        .footer-address {
          font-family: 'Inter', sans-serif;
          font-weight: 400;
          font-size: 14px;
          line-height: 22px;
          color: #676667;
        }

        .newsletter-section {
          margin-bottom: 80px;
        }

        .newsletter-title {
          font-family: 'Hubot Sans', sans-serif;
          font-weight: 500;
          font-size: 48px;
          line-height: 52px;
          color: #1B1A1B;
          margin: 0 0 24px 0;
          letter-spacing: -1px;
        }

        .newsletter-form {
          position: relative;
          display: flex;
          align-items: center;
          background: #F4F2ED;
          border-radius: 40px;
          padding: 6px;
          margin-bottom: 16px;
        }

        .newsletter-input {
          flex: 1;
          background: transparent;
          border: none;
          padding: 12px 20px;
          font-family: 'Inter', sans-serif;
          font-size: 15px;
          color: #1B1A1B;
          outline: none;
        }

        .newsletter-input::placeholder {
          color: #8D8D8C;
        }

        .newsletter-btn {
          background: #15803D;
          border: none;
          border-radius: 30px;
          padding: 12px 24px;
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          font-size: 14px;
          color: #FEFEFF;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: background 0.2s;
        }
        
        .newsletter-btn:hover {
          background: #14532D;
        }

        .newsletter-dot {
          width: 6px;
          height: 6px;
          background: #FEFEFF;
          border-radius: 50%;
        }

        .newsletter-agreement {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .agreement-checkbox {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #F4F2ED;
          border: 1px solid #E0E1E1;
        }

        .agreement-text {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          color: #676667;
        }
        
        .agreement-text a {
          color: #15803D;
          text-decoration: underline;
        }

        .footer-bottom-left {
          display: flex;
          flex-direction: column;
          gap: 40px;
        }
        
        .footer-bottom-group {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .group-title {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          font-weight: 600;
          color: #8D8D8C;
          text-transform: capitalize;
        }

        .social-icons {
          display: flex;
          gap: 12px;
        }

        .social-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #F4F2ED;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #1B1A1B;
          text-decoration: none;
          transition: background 0.2s, color 0.2s;
        }
        
        .social-icon:hover {
          background: #15803D;
          color: #FEFEFF;
        }

        .legal-links {
          display: flex;
          gap: 24px;
        }

        .legal-link {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: #1B1A1B;
          text-decoration: none;
          font-weight: 500;
        }

        /* Right Column */
        .footer-right {
          display: flex;
          flex-direction: column;
          max-width: 500px;
          padding-top: 10px;
        }

        .footer-quote {
          font-family: 'Hubot Sans', sans-serif;
          font-weight: 400;
          font-size: 32px;
          line-height: 40px;
          color: #676667;
          margin: 0 0 40px 0;
          letter-spacing: -0.5px;
        }

        .footer-quote strong {
          color: #1B1A1B;
          font-weight: 500;
        }

        .footer-author {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 60px;
        }

        .footer-author-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #15803D;
          color: #FEFEFF;
          display: flex; align-items: center; justify-content: center;
          font-family: 'Hubot Sans', sans-serif; font-weight: 700; font-size: 15px; letter-spacing: 0.5px;
          position: relative;
        }

        .author-badge {
          position: absolute;
          width: 14px;
          height: 14px;
          background: #15803D;
          border-radius: 50%;
          border: 2px solid #FEFEFF;
          bottom: -2px;
          right: -2px;
        }

        .author-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .footer-author .author-name { white-space: nowrap; }

        .author-name {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          font-weight: 600;
          color: #1B1A1B;
        }

        .author-role {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          color: #8D8D8C;
        }

        .footer-contact {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 80px;
        }

        .contact-phone {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          font-weight: 500;
          color: #676667;
        }

        .contact-email-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .email-icon {
          width: 32px;
          height: 32px;
          background: #15803D;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .contact-email {
          font-family: 'Hubot Sans', sans-serif;
          font-size: 24px;
          font-weight: 500;
          color: #1B1A1B;
        }

        .nav-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .nav-bullet {
          width: 6px;
          height: 6px;
          background: #1B1A1B;
          border-radius: 50%;
        }

        .nav-link {
          font-family: 'Inter', sans-serif;
          font-size: 24px;
          font-weight: 500;
          color: #1B1A1B;
          text-decoration: none;
          letter-spacing: -0.5px;
          transition: color 0.2s;
        }
        
        .footer-wordmark { display: inline-flex; min-height: 44px; align-items: center; margin-bottom: 8px; font-family: 'Hubot Sans', sans-serif; font-weight: 800; font-style: italic; font-size: 28px; color: #1B1A1B; text-decoration: none; }
        a.newsletter-input, a.newsletter-btn, a.contact-phone, a.contact-email { text-decoration: none; }
        a.newsletter-input { display: flex; align-items: center; min-height: 44px; font-family: 'Hubot Sans', sans-serif; font-size: 22px; font-weight: 500; }
        a.newsletter-btn { min-height: 44px; }
        a.contact-phone { font-size: 18px; color: #1B1A1B; display: inline-flex; min-height: 44px; align-items: center; }
        .agreement-text { font-size: 15px !important; }
        .agreement-text a { color: #14532D !important; display: inline-block; padding: 4px 0; min-height: 24px; line-height: 16px; }
        .nav-link { display: inline-flex; min-height: 44px; align-items: center; }
        .footer-concept-note { width: 100%; font-family: 'Inter', sans-serif; font-size: 14px; color: #676667; border-top: 1px solid #EBEAEB; padding: 20px 80px 28px; box-sizing: border-box; max-width: 1600px; margin: 0 auto; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; }
        .nav-link:hover {
          color: #15803D;
        }
      `}),x.jsxs("div",{className:"footer-left",children:[x.jsxs("div",{className:"footer-logo-area",children:[x.jsxs("a",{href:"#/",className:"footer-wordmark","aria-label":"Cox Plumbing and Home Repair home",children:[x.jsx("span",{style:{color:"#111418"},children:"Cox"}),x.jsx("span",{style:{color:"#15803D"},children:"Plumbing & Home Repair, LLC"})]}),x.jsxs("div",{className:"footer-address",children:["Seneca, South Carolina",x.jsx("br",{}),"Plumbing service · Home improvement"]})]}),x.jsxs("div",{className:"newsletter-section",children:[x.jsxs("h2",{className:"newsletter-title",children:["Call or email",x.jsx("br",{}),"us today."]}),x.jsxs("div",{className:"newsletter-form",children:[x.jsx("a",{href:Ei,className:"newsletter-input",children:Yi}),x.jsxs("a",{href:Ei,className:"newsletter-btn",children:["Call ",x.jsx("span",{className:"newsletter-dot"})]})]}),x.jsx("div",{className:"newsletter-agreement",children:x.jsxs("span",{className:"agreement-text",children:["Or email ",x.jsx("a",{href:"mailto:coxphr@gmail.com",children:"coxphr@gmail.com"}),"."]})})]}),x.jsxs("div",{className:"footer-bottom-left",children:[x.jsxs("div",{className:"footer-bottom-group",children:[x.jsx("span",{className:"group-title",children:"Socials"}),x.jsx("div",{className:"social-icons",children:x.jsx("a",{href:mm,className:"social-icon",target:"_blank",rel:"noopener noreferrer","aria-label":"Cox Plumbing and Home Repair on Facebook",children:x.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:x.jsx("path",{d:"M22 12C22 6.477 17.523 2 12 2C6.477 2 2 6.477 2 12C2 16.991 5.657 21.128 10.438 21.881V14.89H7.898V12H10.438V9.797C10.438 7.274 11.984 5.922 14.125 5.922C15.195 5.922 16.32 6.117 16.32 6.117V8.531H15.086C13.875 8.531 13.5 9.281 13.5 10.039V12H16.203L15.773 14.89H13.5V21.881C18.343 21.128 22 16.991 22 12Z",fill:"currentColor"})})})})]}),x.jsxs("div",{className:"footer-bottom-group",children:[x.jsx("span",{className:"group-title",children:"Hours"}),x.jsx("div",{className:"legal-links",children:x.jsx("span",{className:"legal-link",children:"Listed as always open"})})]})]})]}),x.jsxs("div",{className:"footer-right",children:[x.jsxs("h3",{className:"footer-quote",children:["Waterlines, toilets, faucets, drains and water heaters. ",x.jsx("strong",{children:"We provide a wide variety of plumbing and home repair services."})]}),x.jsxs("div",{className:"footer-author",children:[x.jsxs("div",{className:"footer-author-avatar","aria-hidden":"true",children:["CX",x.jsx("div",{className:"author-badge"})]}),x.jsxs("div",{className:"author-info",children:[x.jsx("span",{className:"author-name",children:"Cox Plumbing and Home Repair, LLC"}),x.jsx("span",{className:"author-role",children:"Reliable · Local · Seneca, SC"})]})]}),x.jsxs("div",{className:"footer-contact",children:[x.jsx("a",{className:"contact-phone",href:Ei,children:Yi}),x.jsxs("div",{className:"contact-email-row",children:[x.jsx("div",{className:"email-icon",children:x.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[x.jsx("rect",{x:"4",y:"6",width:"16",height:"12",rx:"2",stroke:"#FEFEFF",strokeWidth:"2"}),x.jsx("path",{d:"M4 8L12 13L20 8",stroke:"#FEFEFF",strokeWidth:"2"})]})}),x.jsx("a",{className:"contact-email",href:"mailto:coxphr@gmail.com",children:"coxphr@gmail.com"})]})]}),x.jsxs("div",{className:"footer-nav",children:[x.jsx("span",{className:"group-title",style:{marginBottom:"16px",display:"block"},children:"Navigation"}),x.jsx("ul",{className:"nav-list",children:jw.filter(i=>i.href!=="#/").map(i=>x.jsxs("li",{className:"nav-item",children:[x.jsx("div",{className:"nav-bullet"}),x.jsx("a",{href:i.href,className:"nav-link",children:i.label})]},i.href))})]})]})]}),x.jsxs("div",{className:"footer-concept-note",children:[x.jsx("span",{children:"Design concept by Websmith for Cox Plumbing and Home Repair, LLC. Not the official site."}),x.jsx("span",{children:"Job photos, logo and service list from Cox’s Facebook page. Room and pipe photos are Unsplash stock, shown for mood only."})]})]});var Qy="1.3.32";function Nw(i,e,n){return Math.max(i,Math.min(e,n))}function j4(i,e,n){return(1-n)*i+n*e}function N4(i,e,n,r){return j4(i,e,1-Math.exp(-n*r))}function Zy(i,e){return(i%e+e)%e}const F4=.05;var M4=class{constructor(){ne(this,"isRunning",!1);ne(this,"value",0);ne(this,"from",0);ne(this,"to",0);ne(this,"currentTime",0);ne(this,"lerp");ne(this,"duration");ne(this,"easing");ne(this,"onUpdate")}advance(i){var n;if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=i;const r=Nw(0,this.currentTime/this.duration,1);e=r>=1;const o=e?1:this.easing(r);this.value=this.from+(this.to-this.from)*o}else this.lerp?(this.value=N4(this.value,this.to,this.lerp*60,i),Math.abs(this.to-this.value)<F4&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),(n=this.onUpdate)==null||n.call(this,this.value,e)}stop(){this.isRunning=!1}fromTo(i,e,{lerp:n,duration:r,easing:o,onStart:l,onUpdate:u}){this.from=this.value=i,this.to=e,this.lerp=n,this.duration=r,this.easing=o,this.currentTime=0,this.isRunning=!0,l==null||l(),this.onUpdate=u}};function D4(i,e){let n;return function(...r){clearTimeout(n),n=setTimeout(()=>{n=void 0,i.apply(this,r)},e)}}var R4=class{constructor(i,e,{autoResize:n=!0,debounce:r=250}={}){ne(this,"wrapper");ne(this,"content");ne(this,"width",0);ne(this,"height",0);ne(this,"scrollHeight",0);ne(this,"scrollWidth",0);ne(this,"debouncedResize");ne(this,"wrapperResizeObserver");ne(this,"contentResizeObserver");ne(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});ne(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});ne(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=i,this.content=e,n&&(this.debouncedResize=D4(this.resize,r),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var i,e;(i=this.wrapperResizeObserver)==null||i.disconnect(),(e=this.contentResizeObserver)==null||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Fw=class{constructor(){ne(this,"events",{})}emit(i,...e){var r;const n=this.events[i]||[];for(let o=0,l=n.length;o<l;o++)(r=n[o])==null||r.call(n,...e)}on(i,e){return this.events[i]?this.events[i].push(e):this.events[i]=[e],()=>{var n;this.events[i]=(n=this.events[i])==null?void 0:n.filter(r=>e!==r)}}off(i,e){var n;this.events[i]=(n=this.events[i])==null?void 0:n.filter(r=>e!==r)}destroy(){this.events={}}};const Jy=40,L4=.875,A4=new Set(["button","checkbox","image","reset","submit"]);function z4(i,e){return i instanceof HTMLElement?i.matches("button, summary")||i instanceof HTMLInputElement&&A4.has(i.type)?e===" ":i.isContentEditable||i.matches("input, textarea, select, video, audio, embed, object")||i.localName.includes("-")&&!i.shadowRoot:!1}function O4({key:i,shiftKey:e},n,r,o){if(e&&i!==" ")return;const l=n*L4;if(i==="ArrowUp")return{deltaX:0,deltaY:-40};if(i==="ArrowDown")return{deltaX:0,deltaY:Jy};if(i==="ArrowLeft")return{deltaX:-40,deltaY:0};if(i==="ArrowRight")return{deltaX:Jy,deltaY:0};if(i==="PageUp")return{deltaX:0,deltaY:-l};if(i==="PageDown")return{deltaX:0,deltaY:l};if(i===" ")return{deltaX:0,deltaY:e?-l:l};if(i==="Home")return{deltaX:0,deltaY:-r};if(i==="End")return{deltaX:0,deltaY:o-r}}const I4=100/6,es={passive:!1};function ev(i,e){return i===1?I4:i===2?e:1}var V4=class{constructor(i,e={wheelMultiplier:1,touchMultiplier:1}){ne(this,"element");ne(this,"options");ne(this,"touchStart",{x:0,y:0});ne(this,"lastDelta",{x:0,y:0});ne(this,"window",{width:0,height:0});ne(this,"emitter",new Fw);ne(this,"onTouchStart",i=>{const{clientX:e,clientY:n}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=e,this.touchStart.y=n,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})});ne(this,"onTouchMove",i=>{const{clientX:e,clientY:n}=i.targetTouches?i.targetTouches[0]:i,r=-(e-this.touchStart.x)*this.options.touchMultiplier,o=-(n-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=n,this.lastDelta={x:r,y:o},this.emitter.emit("scroll",{deltaX:r,deltaY:o,event:i})});ne(this,"onTouchEnd",i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})});ne(this,"onWheel",i=>{const{deltaMode:e}=i;let{deltaX:n,deltaY:r}=i;const o=ev(e,this.window.width),l=ev(e,this.window.height);n*=o,r*=l,n*=this.options.wheelMultiplier,r*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:n,deltaY:r,event:i})});ne(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=i,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,es),this.element.addEventListener("touchstart",this.onTouchStart,es),this.element.addEventListener("touchmove",this.onTouchMove,es),this.element.addEventListener("touchend",this.onTouchEnd,es)}on(i,e){return this.emitter.on(i,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,es),this.element.removeEventListener("touchstart",this.onTouchStart,es),this.element.removeEventListener("touchmove",this.onTouchMove,es),this.element.removeEventListener("touchend",this.onTouchEnd,es)}};const tv=i=>Math.min(1,1.001-2**(-10*i)),Ja=new WeakMap;var B4=class Mw{constructor({wrapper:e=window,content:n=document.documentElement,eventsTarget:r=e,smoothWheel:o=!0,syncTouch:l=!1,syncTouchLerp:u=.075,touchInertiaExponent:c=1.7,duration:d,easing:p,lerp:m=.1,infinite:y=!1,orientation:v="vertical",gestureOrientation:w=v==="horizontal"?"both":"vertical",touchMultiplier:S=1,wheelMultiplier:b=1,autoResize:k=!0,prevent:C,virtualScroll:j,overscroll:N=!0,autoRaf:P=!1,anchors:L=!1,autoToggle:O=!1,allowNestedScroll:R=!1,__experimental__naiveDimensions:I=!1,naiveDimensions:H=I,stopInertiaOnNavigate:z=!1,respectReducedMotion:J=!0,smoothKeyboard:Y=!1}={}){ne(this,"_isScrolling",!1);ne(this,"_isStopped",!1);ne(this,"_isLocked",!1);ne(this,"_isManuallyLocked",!1);ne(this,"_preventNextNativeScrollEvent",!1);ne(this,"_resetVelocityTimeout",null);ne(this,"_rafId",null);ne(this,"_isDraggingSelection",!1);ne(this,"_pressedNode",null);ne(this,"nestedInstances",new Set);ne(this,"_nestedSweepFrame",0);ne(this,"_adopter",null);ne(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));ne(this,"isTouching");ne(this,"isIos");ne(this,"time",0);ne(this,"userData",{});ne(this,"lastVelocity",0);ne(this,"velocity",0);ne(this,"direction",0);ne(this,"options");ne(this,"targetScroll");ne(this,"animatedScroll");ne(this,"animate",new M4);ne(this,"emitter",new Fw);ne(this,"dimensions");ne(this,"virtualScroll");ne(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});ne(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});ne(this,"onTransitionEnd",e=>{var n;(n=e.propertyName)!=null&&n.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});ne(this,"onClick",e=>{const n=e.composedPath().flatMap(o=>{if(!(o instanceof HTMLAnchorElement&&o.href))return[];try{return[new URL(o.href)]}catch{return[]}}),r=new URL(window.location.href);if(this.options.anchors){const o=n.find(l=>r.host===l.host&&r.pathname===l.pathname&&l.hash);if(o){const l=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:u}=o,c=document.getElementById(u.slice(1))?u:u.replace(/(?:%[\da-f]{2})+/gi,d=>{try{return decodeURIComponent(d)}catch{return d}});this.scrollTo(c,l);return}}if(this.options.stopInertiaOnNavigate&&n.some(o=>r.host===o.host&&r.pathname!==o.pathname)){this.internalReset();return}});ne(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});ne(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});ne(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});ne(this,"onKeyDown",e=>{var l;if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let n=e.composedPath();if(z4(n[0],e.key))return;const r=(l=this._pressedNode)==null?void 0:l.deref();if(n[0]===document.body&&(r!=null&&r.isConnected)){n=[];for(let u=r;u;u=u.parentNode??u.host??null)n.push(u)}if(!n.includes(this.rootElement)||this.prefersReducedMotion)return;const o=O4(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Zy(this.targetScroll,this.limit):this.targetScroll,this.limit);o&&this.onVirtualScroll({...o,event:e},n)});ne(this,"onVirtualScroll",(e,n=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:r,deltaY:o,event:l}=e;if(this.emitter.emit("virtual-scroll",{deltaX:r,deltaY:o,event:l}),l.ctrlKey||l.lenisStopPropagation)return;const u=l.type.includes("touch"),c=l.type.includes("wheel"),d=l.type==="keydown";if(u&&this.isIos&&(l.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(l)),this._isDraggingSelection)){l.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=l.type==="touchstart"||l.type==="touchmove";const p=r===0&&o===0;if(this.options.syncTouch&&u&&l.type==="touchstart"&&p&&!this.isStopped&&!this.isLocked){this.internalReset();return}const m=this.options.gestureOrientation==="vertical"&&o===0||this.options.gestureOrientation==="horizontal"&&r===0,y=this.options.allowNestedScroll==="smooth";if(p||m&&!y)return;const v=Math.abs(r)>=Math.abs(o)?"horizontal":"vertical";if(this._adopter&&v!==(this.isHorizontal?"horizontal":"vertical"))return;const w=n.slice(0,n.indexOf(this.rootElement)),S=this.options.prevent,b=O=>{var R,I,H,z,J,Y;return typeof S=="function"&&(S==null?void 0:S(O))||((R=O.hasAttribute)==null?void 0:R.call(O,"data-lenis-prevent"))||v==="vertical"&&((I=O.hasAttribute)==null?void 0:I.call(O,"data-lenis-prevent-vertical"))||v==="horizontal"&&((H=O.hasAttribute)==null?void 0:H.call(O,"data-lenis-prevent-horizontal"))||u&&((z=O.hasAttribute)==null?void 0:z.call(O,"data-lenis-prevent-touch"))||c&&((J=O.hasAttribute)==null?void 0:J.call(O,"data-lenis-prevent-wheel"))||d&&((Y=O.hasAttribute)==null?void 0:Y.call(O,"data-lenis-prevent-keyboard"))},k=w.find(O=>O instanceof HTMLElement&&(b(O)||(this.options.allowNestedScroll||d)&&this.hasNestedScroll(O,{deltaX:r,deltaY:o})));if(k){y&&(c&&this.options.smoothWheel||u&&this.options.syncTouch)&&!w.slice(w.indexOf(k)).some(O=>O instanceof HTMLElement&&b(O))&&this.isNestedAdoptable(k)&&this.adoptNestedScroller(k,e);return}if(m)return;const C=this.options.syncTouch&&u||this.options.smoothWheel&&c||d,j=!C&&l.type==="touchmove"&&!l.cancelable;if(this.isStopped||this.isLocked&&!j){l.cancelable&&l.preventDefault();return}if(!C){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),l.lenisStopPropagation=!0;return}let N=o;this.options.gestureOrientation==="both"?N=Math.abs(o)>Math.abs(r)?o:r:this.options.gestureOrientation==="horizontal"&&(N=r),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?N:o)>0||this.animatedScroll===this.limit&&(this._adopter?N:o)<0))&&(l.lenisStopPropagation=!0),l.cancelable&&l.preventDefault();const P=u&&this.options.syncTouch,L=u&&l.type==="touchend";L&&(N=Math.sign(N)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+N,{programmatic:!1,...P?{lerp:L?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});ne(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});ne(this,"raf",e=>{const n=this.time||e;if(this.time=e,this.animate.advance((e-n)*.001),this.nestedInstances.size>0){for(const r of this.nestedInstances)r.time=n,r.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=Qy,window.lenis||(window.lenis={}),window.lenis.version=Qy,v==="horizontal"&&(window.lenis.horizontal=!0),l===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof d=="number"&&typeof p!="function"?p=tv:typeof p=="function"&&typeof d!="number"&&(d=1),this.options={wrapper:e,content:n,eventsTarget:r,smoothWheel:o,syncTouch:l,syncTouchLerp:u,touchInertiaExponent:c,duration:d,easing:p,lerp:m,infinite:y,gestureOrientation:w,orientation:v,touchMultiplier:S,wheelMultiplier:b,autoResize:k,prevent:C,virtualScroll:j,overscroll:N,autoRaf:P,anchors:L,autoToggle:O,allowNestedScroll:R,naiveDimensions:H,stopInertiaOnNavigate:z,respectReducedMotion:J,smoothKeyboard:Y},this.dimensions=new R4(e,n,{autoResize:k}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new V4(r,{touchMultiplier:S,wheelMultiplier:b}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Ja.set(this.rootElement,this)}static get(e){return Ja.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),Ja.get(this.rootElement)===this&&Ja.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,n){return this.emitter.on(e,n)}off(e,n){return this.emitter.off(e,n)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const n=window.getSelection();if(!n||n.isCollapsed||n.rangeCount===0)return!1;const r=e.targetTouches[0]??e.changedTouches[0];if(!r)return!1;const o=n.getRangeAt(0).getClientRects();if(o.length===0)return!1;const l=o[0],u=o[o.length-1],c=40,d=Math.hypot(r.clientX-l.left,r.clientY-l.top)<=c,p=Math.hypot(r.clientX-u.right,r.clientY-u.bottom)<=c;return d||p}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:n=0,immediate:r=!1,lock:o=!1,programmatic:l=!0,lerp:u=l?this.options.lerp:void 0,duration:c=l?this.options.duration:void 0,easing:d=l?this.options.easing:void 0,onStart:p,onComplete:m,force:y=!1,userData:v}={}){if(this.prefersReducedMotion&&(l?r=!0:(u=1,c=void 0,d=void 0)),(this.isStopped||this._isLocked)&&!y)return;let w=e,S=n;if(typeof w=="string"&&["top","left","start","#"].includes(w))w=0;else if(typeof w=="string"&&["bottom","right","end"].includes(w))w=this.limit;else{let b=null;if(typeof w=="string"?(b=w.startsWith("#")?document.getElementById(w.slice(1)):document.querySelector(w),b||(w==="#top"?w=0:console.warn("Lenis: Target not found",w))):w instanceof Element&&(b=w),b){if(this.options.wrapper!==window){const L=this.rootElement.getBoundingClientRect();S-=this.isHorizontal?L.left:L.top}const k=b.getBoundingClientRect(),C=getComputedStyle(b),j=this.isHorizontal?Number.parseFloat(C.scrollMarginLeft):Number.parseFloat(C.scrollMarginTop),N=getComputedStyle(this.rootElement),P=this.isHorizontal?Number.parseFloat(N.scrollPaddingLeft):Number.parseFloat(N.scrollPaddingTop);w=(this.isHorizontal?k.left:k.top)+this.animatedScroll-(Number.isNaN(j)?0:j)-(Number.isNaN(P)?0:P)}}if(typeof w=="number"){if(w+=S,this.options.infinite){if(l){this.targetScroll=this.animatedScroll=this.scroll;const b=w-this.animatedScroll;b>this.limit/2?w-=this.limit:b<-this.limit/2&&(w+=this.limit)}}else w=Nw(0,w,this.limit);if(w===this.targetScroll){p==null||p(this),m==null||m(this);return}if(this.userData=v??{},r){this.animatedScroll=this.targetScroll=w,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),m==null||m(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}l||(this.targetScroll=w),typeof c=="number"&&typeof d!="function"?d=tv:typeof d=="function"&&typeof c!="number"&&(c=1),this.animate.fromTo(this.animatedScroll,w,{duration:c,easing:d,lerp:u,onStart:()=>{o&&(this.isLocked=!0),this.isScrolling="smooth",p==null||p(this)},onUpdate:(b,k)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=b-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=b,this.setScroll(this.scroll),l&&(this.targetScroll=b),k||this.emit(),k&&(this.internalReset(),this.emit(),m==null||m(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(Ja.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,n){var p;const r=getComputedStyle(e),o=["auto","overlay","scroll"].includes(r.overflowX)&&e.scrollWidth>e.clientWidth,l=["auto","overlay","scroll"].includes(r.overflowY)&&e.scrollHeight>e.clientHeight,u=o&&!l?"horizontal":"vertical",c=(p=window.lenis)==null?void 0:p.horizontal,d=new Mw({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:u,gestureOrientation:u,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});d._adopter=this,window.lenis&&(window.lenis.horizontal=c),this.nestedInstances.add(d),n.event.type.includes("touch")&&(d.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,d.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,d.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,d.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),d.onVirtualScroll(n)}hasNestedScroll(e,{deltaX:n,deltaY:r}){const o=Date.now();e._lenis||(e._lenis={});const l=e._lenis;let u,c,d,p,m,y,v,w,S,b;if(o-(l.time??0)>2e3){l.time=Date.now();const R=window.getComputedStyle(e);if(l.computedStyle=R,u=["auto","overlay","scroll"].includes(R.overflowX),c=["auto","overlay","scroll"].includes(R.overflowY),m=["auto"].includes(R.overscrollBehaviorX),y=["auto"].includes(R.overscrollBehaviorY),l.hasOverflowX=u,l.hasOverflowY=c,!(u||c))return!1;v=e.scrollWidth,w=e.scrollHeight,S=e.clientWidth,b=e.clientHeight,d=v>S,p=w>b,l.isScrollableX=d,l.isScrollableY=p,l.scrollWidth=v,l.scrollHeight=w,l.clientWidth=S,l.clientHeight=b,l.hasOverscrollBehaviorX=m,l.hasOverscrollBehaviorY=y}else d=l.isScrollableX,p=l.isScrollableY,u=l.hasOverflowX,c=l.hasOverflowY,v=l.scrollWidth,w=l.scrollHeight,S=l.clientWidth,b=l.clientHeight,m=l.hasOverscrollBehaviorX,y=l.hasOverscrollBehaviorY;if(!(u&&d||c&&p))return!1;const k=Math.abs(n)>=Math.abs(r)?"horizontal":"vertical";let C,j,N,P,L,O;if(k==="horizontal")C=Math.round(e.scrollLeft),j=v-S,N=n,P=u,L=d,O=m;else if(k==="vertical")C=Math.round(e.scrollTop),j=w-b,N=r,P=c,L=p,O=y;else return!1;return!O&&(C>=j||C<=0)?!0:(N>0?C<j:C>0)&&P&&L}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?Zy(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};function Er(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function Dw(i,e){i.prototype=Object.create(e.prototype),i.prototype.constructor=i,i.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ui={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Rl={duration:.5,overwrite:!1,delay:0},gm,en,at,Ti=1e8,Ke=1/Ti,mp=Math.PI*2,H4=mp/4,W4=0,Rw=Math.sqrt,U4=Math.cos,$4=Math.sin,Kt=function(e){return typeof e=="string"},vt=function(e){return typeof e=="function"},Fr=function(e){return typeof e=="number"},xm=function(e){return typeof e>"u"},hr=function(e){return typeof e=="object"},Hn=function(e){return e!==!1},ym=function(){return typeof window<"u"},uc=function(e){return vt(e)||Kt(e)},Lw=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},hn=Array.isArray,Y4=/random\([^)]+\)/g,X4=/,\s*/g,nv=/(?:-?\.?\d|\.)+/gi,Aw=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ko=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Ph=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,zw=/[+-]=-?[.\d]+/,K4=/[^,'"\[\]\s]+/gi,G4=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,dt,sr,gp,vm,ci={},Gc={},Ow,Iw=function(e){return(Gc=la(e,ci))&&Yn},wm=function(e,n){return console.warn("Invalid property",e,"set to",n,"Missing plugin? gsap.registerPlugin()")},Ll=function(e,n){return!n&&console.warn(e)},Vw=function(e,n){return e&&(ci[e]=n)&&Gc&&(Gc[e]=n)||ci},Al=function(){return 0},q4={suppressEvents:!0,isStart:!0,kill:!1},jc={suppressEvents:!0,kill:!1},Q4={suppressEvents:!0},_m={},us=[],xp={},Bw,ii={},jh={},iv=30,Nc=[],bm="",Sm=function(e){var n=e[0],r,o;if(hr(n)||vt(n)||(e=[e]),!(r=(n._gsap||{}).harness)){for(o=Nc.length;o--&&!Nc[o].targetTest(n););r=Nc[o]}for(o=e.length;o--;)e[o]&&(e[o]._gsap||(e[o]._gsap=new u_(e[o],r)))||e.splice(o,1);return e},qs=function(e){return e._gsap||Sm(Ci(e))[0]._gsap},Hw=function(e,n,r){return(r=e[n])&&vt(r)?e[n]():xm(r)&&e.getAttribute&&e.getAttribute(n)||r},Wn=function(e,n){return(e=e.split(",")).forEach(n)||e},kt=function(e){return Math.round(e*1e5)/1e5||0},ft=function(e){return Math.round(e*1e7)/1e7||0},Qo=function(e,n){var r=n.charAt(0),o=parseFloat(n.substr(2));return e=parseFloat(e),r==="+"?e+o:r==="-"?e-o:r==="*"?e*o:e/o},Z4=function(e,n){for(var r=n.length,o=0;e.indexOf(n[o])<0&&++o<r;);return o<r},qc=function(){var e=us.length,n=us.slice(0),r,o;for(xp={},us.length=0,r=0;r<e;r++)o=n[r],o&&o._lazy&&(o.render(o._lazy[0],o._lazy[1],!0)._lazy=0)},km=function(e){return!!(e._initted||e._startAt||e.add)},Ww=function(e,n,r,o){us.length&&!en&&qc(),e.render(n,r,!!(en&&n<0&&km(e))),us.length&&!en&&qc()},Uw=function(e){var n=parseFloat(e);return(n||n===0)&&(e+"").match(K4).length<2?n:Kt(e)?e.trim():e},$w=function(e){return e},fi=function(e,n){for(var r in n)r in e||(e[r]=n[r]);return e},J4=function(e){return function(n,r){for(var o in r)o in n||o==="duration"&&e||o==="ease"||(n[o]=r[o])}},la=function(e,n){for(var r in n)e[r]=n[r];return e},rv=function i(e,n){for(var r in n)r!=="__proto__"&&r!=="constructor"&&r!=="prototype"&&(e[r]=hr(n[r])?i(e[r]||(e[r]={}),n[r]):n[r]);return e},Qc=function(e,n){var r={},o;for(o in e)o in n||(r[o]=e[o]);return r},wl=function(e){var n=e.parent||dt,r=e.keyframes?J4(hn(e.keyframes)):fi;if(Hn(e.inherit))for(;n;)r(e,n.vars.defaults),n=n.parent||n._dp;return e},e5=function(e,n){for(var r=e.length,o=r===n.length;o&&r--&&e[r]===n[r];);return r<0},Yw=function(e,n,r,o,l){var u=e[o],c;if(l)for(c=n[l];u&&u[l]>c;)u=u._prev;return u?(n._next=u._next,u._next=n):(n._next=e[r],e[r]=n),n._next?n._next._prev=n:e[o]=n,n._prev=u,n.parent=n._dp=e,n},xf=function(e,n,r,o){r===void 0&&(r="_first"),o===void 0&&(o="_last");var l=n._prev,u=n._next;l?l._next=u:e[r]===n&&(e[r]=u),u?u._prev=l:e[o]===n&&(e[o]=l),n._next=n._prev=n.parent=null},ps=function(e,n){e.parent&&(!n||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Qs=function(e,n){if(e&&(!n||n._end>e._dur||n._start<0))for(var r=e;r;)r._dirty=1,r=r.parent;return e},t5=function(e){for(var n=e.parent;n&&n.parent;)n._dirty=1,n.totalDuration(),n=n.parent;return e},yp=function(e,n,r,o){return e._startAt&&(en?e._startAt.revert(jc):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(n,!0,o))},n5=function i(e){return!e||e._ts&&i(e.parent)},sv=function(e){return e._repeat?ua(e._tTime,e=e.duration()+e._rDelay)*e:0},ua=function(e,n){var r=Math.floor(e=ft(e/n));return e&&r===e?r-1:r},Zc=function(e,n){return(e-n._start)*n._ts+(n._ts>=0?0:n._dirty?n.totalDuration():n._tDur)},yf=function(e){return e._end=ft(e._start+(e._tDur/Math.abs(e._ts||e._rts||Ke)||0))},vf=function(e,n){var r=e._dp;return r&&r.smoothChildTiming&&e._ts&&(e._start=ft(r._time-(e._ts>0?n/e._ts:((e._dirty?e.totalDuration():e._tDur)-n)/-e._ts)),yf(e),r._dirty||Qs(r,e)),e},Xw=function(e,n){var r;if((n._time||!n._dur&&n._initted||n._start<e._time&&(n._dur||!n.add))&&(r=Zc(e.rawTime(),n),(!n._dur||ql(0,n.totalDuration(),r)-n._tTime>Ke)&&n.render(r,!0)),Qs(e,n)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(r=e;r._dp;)r.rawTime()>=0&&r.totalTime(r._tTime),r=r._dp;e._zTime=-Ke}},lr=function(e,n,r,o){return n.parent&&ps(n),n._start=ft((Fr(r)?r:!r&&Jc(n)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:r||e!==dt?_i(e,r,n):e._time)+n._delay),n._end=ft(n._start+(n.totalDuration()/Math.abs(n.timeScale())||0)),Yw(e,n,"_first","_last",e._sort?"_start":0),Jc(n)||(e._recent=n),o||Xw(e,n),e._ts<0&&vf(e,e._tTime),e},Kw=function(e,n){return(ci.ScrollTrigger||wm("scrollTrigger",n))&&ci.ScrollTrigger.create(n,e)},Gw=function(e,n,r,o,l){if(Tm(e,n,l),!e._initted)return 1;if(!r&&e._pt&&!en&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Bw!==si.frame)return us.push(e),e._lazy=[l,o],1},i5=function i(e){var n=e.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||i(n))},Jc=function(e){var n=e.data;return n==="isFromStart"||n==="isStart"},r5=function(e,n,r,o){var l=e.ratio,u=n<0||!n&&(!e._start&&i5(e)&&!(!e._initted&&Jc(e))||(e._ts<0||e._dp._ts<0)&&!Jc(e))?0:1,c=e._rDelay,d=0,p,m,y;if(c&&e._repeat&&(d=ql(0,e._tDur,n),m=ua(d,c),e._yoyo&&m&1&&(u=1-u),m!==ua(e._tTime,c)&&(l=1-u,e.vars.repeatRefresh&&e._initted&&e.invalidate())),u!==l||en||o||e._zTime===Ke||!n&&e._zTime){if(!e._initted&&Gw(e,n,o,r,d))return;for(y=e._zTime,e._zTime=n||(r?Ke:0),r||(r=n&&!y),e.ratio=u,e._from&&(u=1-u),e._time=0,e._tTime=d,p=e._pt;p;)p.r(u,p.d),p=p._next;n<0&&yp(e,n,r,!0),e._onUpdate&&!r&&oi(e,"onUpdate"),d&&e._repeat&&!r&&e.parent&&oi(e,"onRepeat"),(n>=e._tDur||n<0)&&e.ratio===u&&(u&&ps(e,1),!r&&!en&&(oi(e,u?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=n)},s5=function(e,n,r){var o;if(r>n)for(o=e._first;o&&o._start<=r;){if(o.data==="isPause"&&o._start>n)return o;o=o._next}else for(o=e._last;o&&o._start>=r;){if(o.data==="isPause"&&o._start<n)return o;o=o._prev}},ca=function(e,n,r,o){var l=e._repeat,u=ft(n)||0,c=e._tTime/e._tDur;return c&&!o&&(e._time*=u/e._dur),e._dur=u,e._tDur=l?l<0?1e10:ft(u*(l+1)+e._rDelay*l):u,c>0&&!o&&vf(e,e._tTime=e._tDur*c),e.parent&&yf(e),r||Qs(e.parent,e),e},ov=function(e){return e instanceof In?Qs(e):ca(e,e._dur)},o5={_start:0,endTime:Al,totalDuration:Al},_i=function i(e,n,r){var o=e.labels,l=e._recent||o5,u=e.duration()>=Ti?l.endTime(!1):e._dur,c,d,p;return Kt(n)&&(isNaN(n)||n in o)?(d=n.charAt(0),p=n.substr(-1)==="%",c=n.indexOf("="),d==="<"||d===">"?(c>=0&&(n=n.replace(/=/,"")),(d==="<"?l._start:l.endTime(l._repeat>=0))+(parseFloat(n.substr(1))||0)*(p?(c<0?l:r).totalDuration()/100:1)):c<0?(n in o||(o[n]=u),o[n]):(d=parseFloat(n.charAt(c-1)+n.substr(c+1)),p&&r&&(d=d/100*(hn(r)?r[0]:r).totalDuration()),c>1?i(e,n.substr(0,c-1),r)+d:u+d)):n==null?u:+n},_l=function(e,n,r){var o=Fr(n[1]),l=(o?2:1)+(e<2?0:1),u=n[l],c,d;if(o&&(u.duration=n[1]),u.parent=r,e){for(c=u,d=r;d&&!("immediateRender"in c);)c=d.vars.defaults||{},d=Hn(d.vars.inherit)&&d.parent;u.immediateRender=Hn(c.immediateRender),e<2?u.runBackwards=1:u.startAt=n[l-1]}return new Ft(n[0],u,n[l+1])},vs=function(e,n){return e||e===0?n(e):n},ql=function(e,n,r){return r<e?e:r>n?n:r},fn=function(e,n){return!Kt(e)||!(n=G4.exec(e))?"":n[1]},a5=function(e,n,r){return vs(r,function(o){return ql(e,n,o)})},vp=[].slice,qw=function(e,n){return e&&hr(e)&&"length"in e&&(!n&&!e.length||e.length-1 in e&&hr(e[0]))&&!e.nodeType&&e!==sr},l5=function(e,n,r){return r===void 0&&(r=[]),e.forEach(function(o){var l;return Kt(o)&&!n||qw(o,1)?(l=r).push.apply(l,Ci(o)):r.push(o)})||r},Ci=function(e,n,r){return at&&!n&&at.selector?at.selector(e):Kt(e)&&!r&&(gp||!fa())?vp.call((n||vm).querySelectorAll(e),0):hn(e)?l5(e,r):qw(e)?vp.call(e,0):e?[e]:[]},wp=function(e){return e=Ci(e)[0]||Ll("Invalid scope")||{},function(n){var r=e.current||e.nativeElement||e;return Ci(n,r.querySelectorAll?r:r===e?Ll("Invalid scope")||vm.createElement("div"):e)}},Qw=function(e){return e.sort(function(){return .5-Math.random()})},Zw=function(e){if(vt(e))return e;var n=hr(e)?e:{each:e},r=Zs(n.ease),o=n.from||0,l=parseFloat(n.base)||0,u={},c=o>0&&o<1,d=isNaN(o)||c,p=n.axis,m=o,y=o;return Kt(o)?m=y={center:.5,edges:.5,end:1}[o]||0:!c&&d&&(m=o[0],y=o[1]),function(v,w,S){var b=(S||n).length,k=u[b],C,j,N,P,L,O,R,I,H;if(!k){if(H=n.grid==="auto"?0:(n.grid||[1,Ti])[1],!H){for(R=-Ti;R<(R=S[H++].getBoundingClientRect().left)&&H<b;);H<b&&H--}for(k=u[b]=[],C=d?Math.min(H,b)*m-.5:o%H,j=H===Ti?0:d?b*y/H-.5:o/H|0,R=0,I=Ti,O=0;O<b;O++)N=O%H-C,P=j-(O/H|0),k[O]=L=p?Math.abs(p==="y"?P:N):Rw(N*N+P*P),L>R&&(R=L),L<I&&(I=L);o==="random"&&Qw(k),k.max=R-I,k.min=I,k.v=b=(parseFloat(n.amount)||parseFloat(n.each)*(H>b?b-1:p?p==="y"?b/H:H:Math.max(H,b/H))||0)*(o==="edges"?-1:1),k.b=b<0?l-b:l,k.u=fn(n.amount||n.each)||0,r=r&&b<0?_5(r):r}return b=(k[v]-k.min)/k.max||0,ft(k.b+(r?r(b):b)*k.v)+k.u}},_p=function(e){var n=Math.pow(10,((e+"").split(".")[1]||"").length);return function(r){var o=ft(Math.round(parseFloat(r)/e)*e*n);return(o-o%1)/n+(Fr(r)?0:fn(r))}},Jw=function(e,n){var r=hn(e),o,l;return!r&&hr(e)&&(o=r=e.radius||Ti,e.values?(e=Ci(e.values),(l=!Fr(e[0]))&&(o*=o)):e=_p(e.increment)),vs(n,r?vt(e)?function(u){return l=e(u),Math.abs(l-u)<=o?l:u}:function(u){for(var c=parseFloat(l?u.x:u),d=parseFloat(l?u.y:0),p=Ti,m=0,y=e.length,v,w;y--;)l?(v=e[y].x-c,w=e[y].y-d,v=v*v+w*w):v=Math.abs(e[y]-c),v<p&&(p=v,m=y);return m=!o||p<=o?e[m]:u,l||m===u||Fr(u)?m:m+fn(u)}:_p(e))},e_=function(e,n,r,o){return vs(hn(e)?!n:r===!0?!!(r=0):!o,function(){return hn(e)?e[~~(Math.random()*e.length)]:(r=r||1e-5)&&(o=r<1?Math.pow(10,(r+"").length-2):1)&&Math.floor(Math.round((e-r/2+Math.random()*(n-e+r*.99))/r)*r*o)/o})},u5=function(){for(var e=arguments.length,n=new Array(e),r=0;r<e;r++)n[r]=arguments[r];return function(o){return n.reduce(function(l,u){return u(l)},o)}},c5=function(e,n){return function(r){return e(parseFloat(r))+(n||fn(r))}},f5=function(e,n,r){return n_(e,n,0,1,r)},t_=function(e,n,r){return vs(r,function(o){return e[~~n(o)]})},d5=function i(e,n,r){var o=n-e;return hn(e)?t_(e,i(0,e.length),n):vs(r,function(l){return(o+(l-e)%o)%o+e})},h5=function i(e,n,r){var o=n-e,l=o*2;return hn(e)?t_(e,i(0,e.length-1),n):vs(r,function(u){return u=(l+(u-e)%l)%l||0,e+(u>o?l-u:u)})},zl=function(e){return e.replace(Y4,function(n){var r=n.indexOf("[")+1,o=n.substring(r||7,r?n.indexOf("]"):n.length-1).split(X4);return e_(r?o:+o[0],r?0:+o[1],+o[2]||1e-5)})},n_=function(e,n,r,o,l){var u=n-e,c=o-r;return vs(l,function(d){return r+((d-e)/u*c||0)})},p5=function i(e,n,r,o){var l=isNaN(e+n)?0:function(w){return(1-w)*e+w*n};if(!l){var u=Kt(e),c={},d,p,m,y,v;if(r===!0&&(o=1)&&(r=null),u)e={p:e},n={p:n};else if(hn(e)&&!hn(n)){for(m=[],y=e.length,v=y-2,p=1;p<y;p++)m.push(i(e[p-1],e[p]));y--,l=function(S){S*=y;var b=Math.min(v,~~S);return m[b](S-b)},r=n}else o||(e=la(hn(e)?[]:{},e));if(!m){for(d in n)Em.call(c,e,d,"get",n[d]);l=function(S){return jm(S,c)||(u?e.p:e)}}}return vs(r,l)},av=function(e,n,r){var o=e.labels,l=Ti,u,c,d;for(u in o)c=o[u]-n,c<0==!!r&&c&&l>(c=Math.abs(c))&&(d=u,l=c);return d},oi=function(e,n,r){var o=e.vars,l=o[n],u=at,c=e._ctx,d,p,m;if(l)return d=o[n+"Params"],p=o.callbackScope||e,r&&us.length&&qc(),c&&(at=c),m=d?l.apply(p,d):l.call(p),at=u,m},ol=function(e){return ps(e),e.scrollTrigger&&e.scrollTrigger.kill(!!en),e.progress()<1&&oi(e,"onInterrupt"),e},Go,i_=[],r_=function(e){if(e)if(e=!e.name&&e.default||e,ym()||e.headless){var n=e.name,r=vt(e),o=n&&!r&&e.init?function(){this._props=[]}:e,l={init:Al,render:jm,add:Em,kill:F5,modifier:N5,rawVars:0},u={targetTest:0,get:0,getSetter:Pm,aliases:{},register:0};if(fa(),e!==o){if(ii[n])return;fi(o,fi(Qc(e,l),u)),la(o.prototype,la(l,Qc(e,u))),ii[o.prop=n]=o,e.targetTest&&(Nc.push(o),_m[n]=1),n=(n==="css"?"CSS":n.charAt(0).toUpperCase()+n.substr(1))+"Plugin"}Vw(n,o),e.register&&e.register(Yn,o,Un)}else i_.push(e)},Ge=255,al={aqua:[0,Ge,Ge],lime:[0,Ge,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ge],navy:[0,0,128],white:[Ge,Ge,Ge],olive:[128,128,0],yellow:[Ge,Ge,0],orange:[Ge,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ge,0,0],pink:[Ge,192,203],cyan:[0,Ge,Ge],transparent:[Ge,Ge,Ge,0]},Nh=function(e,n,r){return e+=e<0?1:e>1?-1:0,(e*6<1?n+(r-n)*e*6:e<.5?r:e*3<2?n+(r-n)*(2/3-e)*6:n)*Ge+.5|0},s_=function(e,n,r){var o=e?Fr(e)?[e>>16,e>>8&Ge,e&Ge]:0:al.black,l,u,c,d,p,m,y,v,w,S;if(!o){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),al[e])o=al[e];else if(e.charAt(0)==="#"){if(e.length<6&&(l=e.charAt(1),u=e.charAt(2),c=e.charAt(3),e="#"+l+l+u+u+c+c+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return o=parseInt(e.substr(1,6),16),[o>>16,o>>8&Ge,o&Ge,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),o=[e>>16,e>>8&Ge,e&Ge]}else if(e.substr(0,3)==="hsl"){if(o=S=e.match(nv),!n)d=+o[0]%360/360,p=+o[1]/100,m=+o[2]/100,u=m<=.5?m*(p+1):m+p-m*p,l=m*2-u,o.length>3&&(o[3]*=1),o[0]=Nh(d+1/3,l,u),o[1]=Nh(d,l,u),o[2]=Nh(d-1/3,l,u);else if(~e.indexOf("="))return o=e.match(Aw),r&&o.length<4&&(o[3]=1),o}else o=e.match(nv)||al.transparent;o=o.map(Number)}return n&&!S&&(l=o[0]/Ge,u=o[1]/Ge,c=o[2]/Ge,y=Math.max(l,u,c),v=Math.min(l,u,c),m=(y+v)/2,y===v?d=p=0:(w=y-v,p=m>.5?w/(2-y-v):w/(y+v),d=y===l?(u-c)/w+(u<c?6:0):y===u?(c-l)/w+2:(l-u)/w+4,d*=60),o[0]=~~(d+.5),o[1]=~~(p*100+.5),o[2]=~~(m*100+.5)),r&&o.length<4&&(o[3]=1),o},o_=function(e){var n=[],r=[],o=-1;return e.split(cs).forEach(function(l){var u=l.match(Ko)||[];n.push.apply(n,u),r.push(o+=u.length+1)}),n.c=r,n},lv=function(e,n,r){var o="",l=(e+o).match(cs),u=n?"hsla(":"rgba(",c=0,d,p,m,y;if(!l)return e;if(l=l.map(function(v){return(v=s_(v,n,1))&&u+(n?v[0]+","+v[1]+"%,"+v[2]+"%,"+v[3]:v.join(","))+")"}),r&&(m=o_(e),d=r.c,d.join(o)!==m.c.join(o)))for(p=e.replace(cs,"1").split(Ko),y=p.length-1;c<y;c++)o+=p[c]+(~d.indexOf(c)?l.shift()||u+"0,0,0,0)":(m.length?m:l.length?l:r).shift());if(!p)for(p=e.split(cs),y=p.length-1;c<y;c++)o+=p[c]+l[c];return o+p[y]},cs=(function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in al)i+="|"+e+"\\b";return new RegExp(i+")","gi")})(),m5=/hsl[a]?\(/,a_=function(e){var n=e.join(" "),r;if(cs.lastIndex=0,cs.test(n))return r=m5.test(n),e[1]=lv(e[1],r),e[0]=lv(e[0],r,o_(e[1])),!0},Ol,si=(function(){var i=Date.now,e=500,n=33,r=i(),o=r,l=1e3/240,u=l,c=[],d,p,m,y,v,w,S=function b(k){var C=i()-o,j=k===!0,N,P,L,O;if((C>e||C<0)&&(r+=C-n),o+=C,L=o-r,N=L-u,(N>0||j)&&(O=++y.frame,v=L-y.time*1e3,y.time=L=L/1e3,u+=N+(N>=l?0:l-N),P=1),j||(d=p(b)),P)for(w=0;w<c.length;w++)c[w](L,v,O,k)};return y={time:0,frame:0,tick:function(){S(!0)},deltaRatio:function(k){return v/(1e3/(k||60))},wake:function(){Ow&&(!gp&&ym()&&(sr=gp=window,vm=sr.document||{},ci.gsap=Yn,(sr.gsapVersions||(sr.gsapVersions=[])).push(Yn.version),Iw(Gc||sr.GreenSockGlobals||!sr.gsap&&sr||{}),i_.forEach(r_)),m=typeof requestAnimationFrame<"u"&&requestAnimationFrame,d&&y.sleep(),p=m||function(k){return setTimeout(k,u-y.time*1e3+1|0)},Ol=1,S(2))},sleep:function(){(m?cancelAnimationFrame:clearTimeout)(d),Ol=0,p=Al},lagSmoothing:function(k,C){e=k||1/0,n=Math.min(C||33,e)},fps:function(k){l=1e3/(k||240),u=y.time*1e3+l},add:function(k,C,j){var N=C?function(P,L,O,R){k(P,L,O,R),y.remove(N)}:k;return y.remove(k),c[j?"unshift":"push"](N),fa(),N},remove:function(k,C){~(C=c.indexOf(k))&&c.splice(C,1)&&w>=C&&w--},_listeners:c},y})(),fa=function(){return!Ol&&si.wake()},Ve={},g5=/^[\d.\-M][\d.\-,\s]/,x5=/["']/g,y5=function(e){for(var n={},r=e.substr(1,e.length-3).split(":"),o=r[0],l=1,u=r.length,c,d,p;l<u;l++)d=r[l],c=l!==u-1?d.lastIndexOf(","):d.length,p=d.substr(0,c),n[o]=isNaN(p)?p.replace(x5,"").trim():+p,o=d.substr(c+1).trim();return n},v5=function(e){var n=e.indexOf("(")+1,r=e.indexOf(")"),o=e.indexOf("(",n);return e.substring(n,~o&&o<r?e.indexOf(")",r+1):r)},w5=function(e){var n=(e+"").split("("),r=Ve[n[0]];return r&&n.length>1&&r.config?r.config.apply(null,~e.indexOf("{")?[y5(n[1])]:v5(e).split(",").map(Uw)):Ve._CE&&g5.test(e)?Ve._CE("",e):r},_5=function(e){return function(n){return 1-e(1-n)}},Zs=function(e,n){return e&&(vt(e)?e:Ve[e]||w5(e))||n},oo=function(e,n,r,o){r===void 0&&(r=function(d){return 1-n(1-d)}),o===void 0&&(o=function(d){return d<.5?n(d*2)/2:1-n((1-d)*2)/2});var l={easeIn:n,easeOut:r,easeInOut:o},u;return Wn(e,function(c){Ve[c]=ci[c]=l,Ve[u=c.toLowerCase()]=r;for(var d in l)Ve[u+(d==="easeIn"?".in":d==="easeOut"?".out":".inOut")]=Ve[c+"."+d]=l[d]}),l},l_=function(e){return function(n){return n<.5?(1-e(1-n*2))/2:.5+e((n-.5)*2)/2}},Fh=function i(e,n,r){var o=n>=1?n:1,l=(r||(e?.3:.45))/(n<1?n:1),u=l/mp*(Math.asin(1/o)||0),c=function(m){return m===1?1:o*Math.pow(2,-10*m)*$4((m-u)*l)+1},d=e==="out"?c:e==="in"?function(p){return 1-c(1-p)}:l_(c);return l=mp/l,d.config=function(p,m){return i(e,p,m)},d},Mh=function i(e,n){n===void 0&&(n=1.70158);var r=function(u){return u?--u*u*((n+1)*u+n)+1:0},o=e==="out"?r:e==="in"?function(l){return 1-r(1-l)}:l_(r);return o.config=function(l){return i(e,l)},o};Wn("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,e){var n=e<5?e+1:e;oo(i+",Power"+(n-1),e?function(r){return Math.pow(r,n)}:function(r){return r},function(r){return 1-Math.pow(1-r,n)},function(r){return r<.5?Math.pow(r*2,n)/2:1-Math.pow((1-r)*2,n)/2})});Ve.Linear.easeNone=Ve.none=Ve.Linear.easeIn;oo("Elastic",Fh("in"),Fh("out"),Fh());(function(i,e){var n=1/e,r=2*n,o=2.5*n,l=function(c){return c<n?i*c*c:c<r?i*Math.pow(c-1.5/e,2)+.75:c<o?i*(c-=2.25/e)*c+.9375:i*Math.pow(c-2.625/e,2)+.984375};oo("Bounce",function(u){return 1-l(1-u)},l)})(7.5625,2.75);oo("Expo",function(i){return Math.pow(2,10*(i-1))*i+i*i*i*i*i*i*(1-i)});oo("Circ",function(i){return-(Rw(1-i*i)-1)});oo("Sine",function(i){return i===1?1:-U4(i*H4)+1});oo("Back",Mh("in"),Mh("out"),Mh());Ve.SteppedEase=Ve.steps=ci.SteppedEase={config:function(e,n){e===void 0&&(e=1);var r=1/e,o=e+(n?0:1),l=n?1:0,u=1-Ke;return function(c){return((o*ql(0,u,c)|0)+l)*r}}};Rl.ease=Ve["quad.out"];Wn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return bm+=i+","+i+"Params,"});var u_=function(e,n){this.id=W4++,e._gsap=this,this.target=e,this.harness=n,this.get=n?n.get:Hw,this.set=n?n.getSetter:Pm},Il=(function(){function i(n){this.vars=n,this._delay=+n.delay||0,(this._repeat=n.repeat===1/0?-2:n.repeat||0)&&(this._rDelay=n.repeatDelay||0,this._yoyo=!!n.yoyo||!!n.yoyoEase),this._ts=1,ca(this,+n.duration,1,1),this.data=n.data,at&&(this._ctx=at,at.data.push(this)),Ol||si.wake()}var e=i.prototype;return e.delay=function(r){return r||r===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+r-this._delay),this._delay=r,this):this._delay},e.duration=function(r){return arguments.length?this.totalDuration(this._repeat>0?r+(r+this._rDelay)*this._repeat:r):this.totalDuration()&&this._dur},e.totalDuration=function(r){return arguments.length?(this._dirty=0,ca(this,this._repeat<0?r:(r-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(r,o){if(fa(),!arguments.length)return this._tTime;var l=this._dp;if(l&&l.smoothChildTiming&&this._ts){for(vf(this,r),!l._dp||l.parent||Xw(l,this);l&&l.parent;)l.parent._time!==l._start+(l._ts>=0?l._tTime/l._ts:(l.totalDuration()-l._tTime)/-l._ts)&&l.totalTime(l._tTime,!0),l=l.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&r<this._tDur||this._ts<0&&r>0||!this._tDur&&!r)&&lr(this._dp,this,this._start-this._delay)}return(this._tTime!==r||!this._dur&&!o||this._initted&&Math.abs(this._zTime)===Ke||!this._initted&&this._dur&&r||!r&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=r),Ww(this,r,o)),this},e.time=function(r,o){return arguments.length?this.totalTime(Math.min(this.totalDuration(),r+sv(this))%(this._dur+this._rDelay)||(r?this._dur:0),o):this._time},e.totalProgress=function(r,o){return arguments.length?this.totalTime(this.totalDuration()*r,o):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(r,o){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-r:r)+sv(this),o):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(r,o){var l=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(r-1)*l,o):this._repeat?ua(this._tTime,l)+1:1},e.timeScale=function(r,o){if(!arguments.length)return this._rts===-Ke?0:this._rts;if(this._rts===r)return this;var l=this.parent&&this._ts?Zc(this.parent._time,this):this._tTime,u=this._rts<0;this._rts=+r||0,this._ts=this._ps||r===-Ke?0:this._rts;var c=this.totalDuration();return(u!==this._rts<0||l>0&&l<c)&&this.totalTime(ql(-Math.abs(this._delay),c,l),o!==!1),yf(this),t5(this)},e.paused=function(r){if(!arguments.length)return this._ps;if(this._ps!==r)if(this._ps=r,r)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{fa(),this._ts=this._rts;var o=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,l=this.progress()===1&&Math.abs(this._zTime)!==Ke,u;if(l)for(this._tTime-=Ke,u=this._first;u;){if(!u._dur&&u._zTime<0&&u._ts&&u._start<=o+Ke){l=!1;break}u=u._next}this.totalTime(o,l)}return this},e.startTime=function(r){if(arguments.length){this._start=ft(r);var o=this.parent||this._dp;return o&&(o._sort||!this.parent)&&lr(o,this,this._start-this._delay),this}return this._start},e.endTime=function(r){return this._start+(Hn(r)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(r){var o=this.parent||this._dp;return o?r&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Zc(o.rawTime(r),this):this._tTime:this._tTime},e.revert=function(r){r===void 0&&(r=Q4);var o=en;return en=r,km(this)&&(this.timeline&&this.timeline.revert(r),this.totalTime(-.01,r.suppressEvents)),this.data!=="nested"&&r.kill!==!1&&this.kill(),en=o,this},e.globalTime=function(r){for(var o=this,l=arguments.length?r:o.rawTime();o;)l=o._start+l/(Math.abs(o._ts)||1),o=o._dp;return!this.parent&&this._sat?this._sat.globalTime(r):l},e.repeat=function(r){return arguments.length?(this._repeat=r===1/0?-2:r,ov(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(r){if(arguments.length){var o=this._time;return this._rDelay=r,ov(this),o?this.time(o):this}return this._rDelay},e.yoyo=function(r){return arguments.length?(this._yoyo=r,this):this._yoyo},e.seek=function(r,o){return this.totalTime(_i(this,r),Hn(o))},e.restart=function(r,o){return this.play().totalTime(r?-this._delay:0,Hn(o)),this._dur||(this._zTime=-Ke),this},e.play=function(r,o){return r!=null&&this.seek(r,o),this.reversed(!1).paused(!1)},e.reverse=function(r,o){return r!=null&&this.seek(r||this.totalDuration(),o),this.reversed(!0).paused(!1)},e.pause=function(r,o){return r!=null&&this.seek(r,o),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(r){return arguments.length?(!!r!==this.reversed()&&this.timeScale(-this._rts||(r?-Ke:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ke,this},e.isActive=function(){var r=this.parent||this._dp,o=this._start,l;return!!(!r||this._ts&&this._initted&&r.isActive()&&(l=r.rawTime(!0))>=o&&l<this.endTime(!0)-Ke)},e.eventCallback=function(r,o,l){var u=this.vars;return arguments.length>1?(o?(u[r]=o,l&&(u[r+"Params"]=l),r==="onUpdate"&&(this._onUpdate=o)):delete u[r],this):u[r]},e.then=function(r){var o=this,l=o._prom;return new Promise(function(u){var c=vt(r)?r:$w,d=function(){var m=o.then;o.then=null,l&&l(),vt(c)&&(c=c(o))&&(c.then||c===o)&&(o.then=m),u(c),o.then=m};o._initted&&o.totalProgress()===1&&o._ts>=0||!o._tTime&&o._ts<0?d():o._prom=d})},e.kill=function(){ol(this)},i})();fi(Il.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ke,_prom:0,_ps:!1,_rts:1});var In=(function(i){Dw(e,i);function e(r,o){var l;return r===void 0&&(r={}),l=i.call(this,r)||this,l.labels={},l.smoothChildTiming=!!r.smoothChildTiming,l.autoRemoveChildren=!!r.autoRemoveChildren,l._sort=Hn(r.sortChildren),dt&&lr(r.parent||dt,Er(l),o),r.reversed&&l.reverse(),r.paused&&l.paused(!0),r.scrollTrigger&&Kw(Er(l),r.scrollTrigger),l}var n=e.prototype;return n.to=function(o,l,u){return _l(0,arguments,this),this},n.from=function(o,l,u){return _l(1,arguments,this),this},n.fromTo=function(o,l,u,c){return _l(2,arguments,this),this},n.set=function(o,l,u){return l.duration=0,l.parent=this,wl(l).repeatDelay||(l.repeat=0),l.immediateRender=!!l.immediateRender,new Ft(o,l,_i(this,u),1),this},n.call=function(o,l,u){return lr(this,Ft.delayedCall(0,o,l),u)},n.staggerTo=function(o,l,u,c,d,p,m){return u.duration=l,u.stagger=u.stagger||c,u.onComplete=p,u.onCompleteParams=m,u.parent=this,new Ft(o,u,_i(this,d)),this},n.staggerFrom=function(o,l,u,c,d,p,m){return u.runBackwards=1,wl(u).immediateRender=Hn(u.immediateRender),this.staggerTo(o,l,u,c,d,p,m)},n.staggerFromTo=function(o,l,u,c,d,p,m,y){return c.startAt=u,wl(c).immediateRender=Hn(c.immediateRender),this.staggerTo(o,l,c,d,p,m,y)},n.render=function(o,l,u){var c=this._time,d=this._dirty?this.totalDuration():this._tDur,p=this._dur,m=o<=0?0:ft(o),y=this._zTime<0!=o<0&&(this._initted||!p),v,w,S,b,k,C,j,N,P,L,O,R;if(this!==dt&&m>d&&o>=0&&(m=d),m!==this._tTime||u||y){if(c!==this._time&&p&&(m+=this._time-c,o+=this._time-c),v=m,P=this._start,N=this._ts,C=!N,y&&(p||(c=this._zTime),(o||!l)&&(this._zTime=o)),this._repeat){if(O=this._yoyo,k=p+this._rDelay,this._repeat<-1&&o<0)return this.totalTime(k*100+o,l,u);if(v=ft(m%k),m===d?(b=this._repeat,v=p):(L=ft(m/k),b=~~L,b&&b===L&&(v=p,b--),v>p&&(v=p)),L=ua(this._tTime,k),!c&&this._tTime&&L!==b&&this._tTime-L*k-this._dur<=0&&(L=b),O&&b&1&&(v=p-v,R=1),b!==L&&!this._lock){var I=O&&L&1,H=I===(O&&b&1);if(b<L&&(I=!I),c=I?0:m%p?p:m,this._lock=1,this.render(c||(R?0:ft(b*k)),l,!p)._lock=0,this._tTime=m,!l&&this.parent&&oi(this,"onRepeat"),this.vars.repeatRefresh&&!R&&(this.invalidate()._lock=1,L=b),c&&c!==this._time||C!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(p=this._dur,d=this._tDur,H&&(this._lock=2,c=I?p:-1e-4,this.render(c,!0),this.vars.repeatRefresh&&!R&&this.invalidate()),this._lock=0,!this._ts&&!C)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(j=s5(this,ft(c),ft(v)),j&&(m-=v-(v=j._start))),this._tTime=m,this._time=v,this._act=!!N,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=o,c=0),!c&&m&&p&&!l&&!L&&(oi(this,"onStart"),this._tTime!==m))return this;if(v>=c&&o>=0)for(w=this._first;w;){if(S=w._next,(w._act||v>=w._start)&&w._ts&&j!==w){if(w.parent!==this)return this.render(o,l,u);if(w.render(w._ts>0?(v-w._start)*w._ts:(w._dirty?w.totalDuration():w._tDur)+(v-w._start)*w._ts,l,u),v!==this._time||!this._ts&&!C){j=0,S&&(m+=this._zTime=-Ke);break}}w=S}else{w=this._last;for(var z=o<0?o:v;w;){if(S=w._prev,(w._act||z<=w._end)&&w._ts&&j!==w){if(w.parent!==this)return this.render(o,l,u);if(w.render(w._ts>0?(z-w._start)*w._ts:(w._dirty?w.totalDuration():w._tDur)+(z-w._start)*w._ts,l,u||en&&km(w)),v!==this._time||!this._ts&&!C){j=0,S&&(m+=this._zTime=z?-Ke:Ke);break}}w=S}}if(j&&!l&&(this.pause(),j.render(v>=c?0:-Ke)._zTime=v>=c?1:-1,this._ts))return this._start=P,yf(this),this.render(o,l,u);this._onUpdate&&!l&&oi(this,"onUpdate",!0),(m===d&&this._tTime>=this.totalDuration()||!m&&c)&&(P===this._start||Math.abs(N)!==Math.abs(this._ts))&&(this._lock||((o||!p)&&(m===d&&this._ts>0||!m&&this._ts<0)&&ps(this,1),!l&&!(o<0&&!c)&&(m||c||!d)&&(oi(this,m===d&&o>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(m<d&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(o,l){var u=this;if(Fr(l)||(l=_i(this,l,o)),!(o instanceof Il)){if(hn(o))return o.forEach(function(c){return u.add(c,l)}),this;if(Kt(o))return this.addLabel(o,l);if(vt(o))o=Ft.delayedCall(0,o);else return this}return this!==o?lr(this,o,l):this},n.getChildren=function(o,l,u,c){o===void 0&&(o=!0),l===void 0&&(l=!0),u===void 0&&(u=!0),c===void 0&&(c=-Ti);for(var d=[],p=this._first;p;)p._start>=c&&(p instanceof Ft?l&&d.push(p):(u&&d.push(p),o&&d.push.apply(d,p.getChildren(!0,l,u)))),p=p._next;return d},n.getById=function(o){for(var l=this.getChildren(1,1,1),u=l.length;u--;)if(l[u].vars.id===o)return l[u]},n.remove=function(o){return Kt(o)?this.removeLabel(o):vt(o)?this.killTweensOf(o):(o.parent===this&&xf(this,o),o===this._recent&&(this._recent=this._last),Qs(this))},n.totalTime=function(o,l){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=ft(si.time-(this._ts>0?o/this._ts:(this.totalDuration()-o)/-this._ts))),i.prototype.totalTime.call(this,o,l),this._forcing=0,this):this._tTime},n.addLabel=function(o,l){return this.labels[o]=_i(this,l),this},n.removeLabel=function(o){return delete this.labels[o],this},n.addPause=function(o,l,u){var c=Ft.delayedCall(0,l||Al,u);return c.data="isPause",this._hasPause=1,lr(this,c,_i(this,o))},n.removePause=function(o){var l=this._first;for(o=_i(this,o);l;)l._start===o&&l.data==="isPause"&&ps(l),l=l._next},n.killTweensOf=function(o,l,u){for(var c=this.getTweensOf(o,u),d=c.length;d--;)rs!==c[d]&&c[d].kill(o,l);return this},n.getTweensOf=function(o,l){for(var u=[],c=Ci(o),d=this._first,p=Fr(l),m;d;)d instanceof Ft?Z4(d._targets,c)&&(p?(!rs||d._initted&&d._ts)&&d.globalTime(0)<=l&&d.globalTime(d.totalDuration())>l:!l||d.isActive())&&u.push(d):(m=d.getTweensOf(c,l)).length&&u.push.apply(u,m),d=d._next;return u},n.tweenTo=function(o,l){l=l||{};var u=this,c=_i(u,o),d=l,p=d.startAt,m=d.onStart,y=d.onStartParams,v=d.immediateRender,w,S=Ft.to(u,fi({ease:l.ease||"none",lazy:!1,immediateRender:!1,time:c,overwrite:"auto",duration:l.duration||Math.abs((c-(p&&"time"in p?p.time:u._time))/u.timeScale())||Ke,onStart:function(){if(u.pause(),!w){var k=l.duration||Math.abs((c-(p&&"time"in p?p.time:u._time))/u.timeScale());S._dur!==k&&ca(S,k,0,1).render(S._time,!0,!0),w=1}m&&m.apply(S,y||[])}},l));return v?S.render(0):S},n.tweenFromTo=function(o,l,u){return this.tweenTo(l,fi({startAt:{time:_i(this,o)}},u))},n.recent=function(){return this._recent},n.nextLabel=function(o){return o===void 0&&(o=this._time),av(this,_i(this,o))},n.previousLabel=function(o){return o===void 0&&(o=this._time),av(this,_i(this,o),1)},n.currentLabel=function(o){return arguments.length?this.seek(o,!0):this.previousLabel(this._time+Ke)},n.shiftChildren=function(o,l,u){u===void 0&&(u=0);var c=this._first,d=this.labels,p;for(o=ft(o);c;)c._start>=u&&(c._start+=o,c._end+=o),c=c._next;if(l)for(p in d)d[p]>=u&&(d[p]+=o);return Qs(this)},n.invalidate=function(o){var l=this._first;for(this._lock=0;l;)l.invalidate(o),l=l._next;return i.prototype.invalidate.call(this,o)},n.clear=function(o){o===void 0&&(o=!0);for(var l=this._first,u;l;)u=l._next,this.remove(l),l=u;return this._dp&&(this._time=this._tTime=this._pTime=0),o&&(this.labels={}),Qs(this)},n.totalDuration=function(o){var l=0,u=this,c=u._last,d=Ti,p,m,y;if(arguments.length)return u.timeScale((u._repeat<0?u.duration():u.totalDuration())/(u.reversed()?-o:o));if(u._dirty){for(y=u.parent;c;)p=c._prev,c._dirty&&c.totalDuration(),m=c._start,m>d&&u._sort&&c._ts&&!u._lock?(u._lock=1,lr(u,c,m-c._delay,1)._lock=0):d=m,m<0&&c._ts&&(l-=m,(!y&&!u._dp||y&&y.smoothChildTiming)&&(u._start+=ft(m/u._ts),u._time-=m,u._tTime-=m),u.shiftChildren(-m,!1,-1/0),d=0),c._end>l&&c._ts&&(l=c._end),c=p;ca(u,u===dt&&u._time>l?u._time:l,1,1),u._dirty=0}return u._tDur},e.updateRoot=function(o){if(dt._ts&&(Ww(dt,Zc(o,dt)),Bw=si.frame),si.frame>=iv){iv+=ui.autoSleep||120;var l=dt._first;if((!l||!l._ts)&&ui.autoSleep&&si._listeners.length<2){for(;l&&!l._ts;)l=l._next;l||si.sleep()}}},e})(Il);fi(In.prototype,{_lock:0,_hasPause:0,_forcing:0});var b5=function(e,n,r,o,l,u,c){var d=new Un(this._pt,e,n,0,1,p_,null,l),p=0,m=0,y,v,w,S,b,k,C,j;for(d.b=r,d.e=o,r+="",o+="",(C=~o.indexOf("random("))&&(o=zl(o)),u&&(j=[r,o],u(j,e,n),r=j[0],o=j[1]),v=r.match(Ph)||[];y=Ph.exec(o);)S=y[0],b=o.substring(p,y.index),w?w=(w+1)%5:b.substr(-5)==="rgba("&&(w=1),S!==v[m++]&&(k=parseFloat(v[m-1])||0,d._pt={_next:d._pt,p:b||m===1?b:",",s:k,c:S.charAt(1)==="="?Qo(k,S)-k:parseFloat(S)-k,m:w&&w<4?Math.round:0},p=Ph.lastIndex);return d.c=p<o.length?o.substring(p,o.length):"",d.fp=c,(zw.test(o)||C)&&(d.e=0),this._pt=d,d},Em=function(e,n,r,o,l,u,c,d,p,m){vt(o)&&(o=o(l||0,e,u));var y=e[n],v=r!=="get"?r:vt(y)?p?e[n.indexOf("set")||!vt(e["get"+n.substr(3)])?n:"get"+n.substr(3)](p):e[n]():y,w=vt(y)?p?C5:d_:Cm,S;if(Kt(o)&&(~o.indexOf("random(")&&(o=zl(o)),o.charAt(1)==="="&&(S=Qo(v,o)+(fn(v)||0),(S||S===0)&&(o=S))),!m||v!==o||bp)return!isNaN(v*o)&&o!==""?(S=new Un(this._pt,e,n,+v||0,o-(v||0),typeof y=="boolean"?j5:h_,0,w),p&&(S.fp=p),c&&S.modifier(c,this,e),this._pt=S):(!y&&!(n in e)&&wm(n,o),b5.call(this,e,n,v,o,w,d||ui.stringFilter,p))},S5=function(e,n,r,o,l){if(vt(e)&&(e=bl(e,l,n,r,o)),!hr(e)||e.style&&e.nodeType||hn(e)||Lw(e))return Kt(e)?bl(e,l,n,r,o):e;var u={},c;for(c in e)u[c]=bl(e[c],l,n,r,o);return u},c_=function(e,n,r,o,l,u){var c,d,p,m;if(ii[e]&&(c=new ii[e]).init(l,c.rawVars?n[e]:S5(n[e],o,l,u,r),r,o,u)!==!1&&(r._pt=d=new Un(r._pt,l,e,0,1,c.render,c,0,c.priority),r!==Go))for(p=r._ptLookup[r._targets.indexOf(l)],m=c._props.length;m--;)p[c._props[m]]=d;return c},rs,bp,Tm=function i(e,n,r){var o=e.vars,l=o.ease,u=o.startAt,c=o.immediateRender,d=o.lazy,p=o.onUpdate,m=o.runBackwards,y=o.yoyoEase,v=o.keyframes,w=o.autoRevert,S=e._dur,b=e._startAt,k=e._targets,C=e.parent,j=C&&C.data==="nested"?C.vars.targets:k,N=e._overwrite==="auto"&&!gm,P=e.timeline,L=o.easeReverse||y,O,R,I,H,z,J,Y,he,se,pe,ce,te,U;if(P&&(!v||!l)&&(l="none"),e._ease=Zs(l,Rl.ease),e._rEase=L&&(Zs(L)||e._ease),e._from=!P&&!!o.runBackwards,e._from&&(e.ratio=1),!P||v&&!o.stagger){if(he=k[0]?qs(k[0]).harness:0,te=he&&o[he.prop],O=Qc(o,_m),b&&(b._zTime<0&&b.progress(1),n<0&&m&&c&&!w?b.render(-1,!0):b.revert(m&&S?jc:q4),b._lazy=0),u){if(ps(e._startAt=Ft.set(k,fi({data:"isStart",overwrite:!1,parent:C,immediateRender:!0,lazy:!b&&Hn(d),startAt:null,delay:0,onUpdate:p&&function(){return oi(e,"onUpdate")},stagger:0},u))),e._startAt._dp=0,e._startAt._sat=e,n<0&&(en||!c&&!w)&&e._startAt.revert(jc),c&&S&&n<=0&&r<=0){n&&(e._zTime=n);return}}else if(m&&S&&!b){if(n&&(c=!1),I=fi({overwrite:!1,data:"isFromStart",lazy:c&&!b&&Hn(d),immediateRender:c,stagger:0,parent:C},O),te&&(I[he.prop]=te),ps(e._startAt=Ft.set(k,I)),e._startAt._dp=0,e._startAt._sat=e,n<0&&(en?e._startAt.revert(jc):e._startAt.render(-1,!0)),e._zTime=n,!c)i(e._startAt,Ke,Ke);else if(!n)return}for(e._pt=e._ptCache=0,d=S&&Hn(d)||d&&!S,R=0;R<k.length;R++){if(z=k[R],Y=z._gsap||Sm(k)[R]._gsap,e._ptLookup[R]=pe={},xp[Y.id]&&us.length&&qc(),ce=j===k?R:j.indexOf(z),he&&(se=new he).init(z,te||O,e,ce,j)!==!1&&(e._pt=H=new Un(e._pt,z,se.name,0,1,se.render,se,0,se.priority),se._props.forEach(function(Q){pe[Q]=H}),se.priority&&(J=1)),!he||te)for(I in O)ii[I]&&(se=c_(I,O,e,ce,z,j))?se.priority&&(J=1):pe[I]=H=Em.call(e,z,I,"get",O[I],ce,j,0,o.stringFilter);e._op&&e._op[R]&&e.kill(z,e._op[R]),N&&e._pt&&(rs=e,dt.killTweensOf(z,pe,e.globalTime(n)),U=!e.parent,rs=0),e._pt&&d&&(xp[Y.id]=1)}J&&m_(e),e._onInit&&e._onInit(e)}e._onUpdate=p,e._initted=(!e._op||e._pt)&&!U,v&&n<=0&&P.render(Ti,!0,!0)},k5=function(e,n,r,o,l,u,c,d){var p=(e._pt&&e._ptCache||(e._ptCache={}))[n],m,y,v,w;if(!p)for(p=e._ptCache[n]=[],v=e._ptLookup,w=e._targets.length;w--;){if(m=v[w][n],m&&m.d&&m.d._pt)for(m=m.d._pt;m&&m.p!==n&&m.fp!==n;)m=m._next;if(!m)return bp=1,e.vars[n]="+=0",Tm(e,c),bp=0,d?Ll(n+" not eligible for reset. Try splitting into individual properties"):1;p.push(m)}for(w=p.length;w--;)y=p[w],m=y._pt||y,m.s=(o||o===0)&&!l?o:m.s+(o||0)+u*m.c,m.c=r-m.s,y.e&&(y.e=kt(r)+fn(y.e)),y.b&&(y.b=m.s+fn(y.b))},E5=function(e,n){var r=e[0]?qs(e[0]).harness:0,o=r&&r.aliases,l,u,c,d;if(!o)return n;l=la({},n);for(u in o)if(u in l)for(d=o[u].split(","),c=d.length;c--;)l[d[c]]=l[u];return l},T5=function(e,n,r,o){var l=n.ease||o||"power1.inOut",u,c;if(hn(n))c=r[e]||(r[e]=[]),n.forEach(function(d,p){return c.push({t:p/(n.length-1)*100,v:d,e:l})});else for(u in n)c=r[u]||(r[u]=[]),u==="ease"||c.push({t:parseFloat(e),v:n[u],e:l})},bl=function(e,n,r,o,l){return vt(e)?e.call(n,r,o,l):Kt(e)&&~e.indexOf("random(")?zl(e):e},ef=bm+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",f_={};Wn(ef+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return f_[i]=1});ef=ef.split(",");var Ft=(function(i){Dw(e,i);function e(r,o,l,u){var c;typeof o=="number"&&(l.duration=o,o=l,l=null),c=i.call(this,u?o:wl(o))||this;var d=c.vars,p=d.duration,m=d.delay,y=d.immediateRender,v=d.stagger,w=d.overwrite,S=d.keyframes,b=d.defaults,k=d.scrollTrigger,C=o.parent||dt,j=(hn(r)||Lw(r)?Fr(r[0]):"length"in o)?[r]:Ci(r),N,P,L,O,R,I,H,z;if(c._targets=j.length?Sm(j):Ll("GSAP target "+r+" not found. https://gsap.com",!ui.nullTargetWarn)||[],c._ptLookup=[],c._overwrite=w,S||v||uc(p)||uc(m)){o=c.vars;var J=o.easeReverse||o.yoyoEase;if(N=c.timeline=new In({data:"nested",defaults:b||{},targets:C&&C.data==="nested"?C.vars.targets:j}),N.kill(),N.parent=N._dp=Er(c),N._start=0,v||uc(p)||uc(m)){if(O=j.length,H=v&&Zw(v),hr(v))for(R in v)~ef.indexOf(R)&&(z||(z={}),z[R]=v[R]);for(P=0;P<O;P++)L=Qc(o,f_),L.stagger=0,J&&(L.easeReverse=J),z&&la(L,z),I=j[P],L.duration=+bl(p,Er(c),P,I,j),L.delay=(+bl(m,Er(c),P,I,j)||0)-c._delay,!v&&O===1&&L.delay&&(c._delay=m=L.delay,c._start+=m,L.delay=0),N.to(I,L,H?H(P,I,j):0),N._ease=Ve.none;N.duration()?p=m=0:c.timeline=0}else if(S){wl(fi(N.vars.defaults,{ease:"none"})),N._ease=Zs(S.ease||o.ease||"none");var Y=0,he,se,pe;if(hn(S))S.forEach(function(ce){return N.to(j,ce,">")}),N.duration();else{L={};for(R in S)R==="ease"||R==="easeEach"||T5(R,S[R],L,S.easeEach);for(R in L)for(he=L[R].sort(function(ce,te){return ce.t-te.t}),Y=0,P=0;P<he.length;P++)se=he[P],pe={ease:se.e,duration:(se.t-(P?he[P-1].t:0))/100*p},pe[R]=se.v,N.to(j,pe,Y),Y+=pe.duration;N.duration()<p&&N.to({},{duration:p-N.duration()})}}p||c.duration(p=N.duration())}else c.timeline=0;return w===!0&&!gm&&(rs=Er(c),dt.killTweensOf(j),rs=0),lr(C,Er(c),l),o.reversed&&c.reverse(),o.paused&&c.paused(!0),(y||!p&&!S&&c._start===ft(C._time)&&Hn(y)&&n5(Er(c))&&C.data!=="nested")&&(c._tTime=-Ke,c.render(Math.max(0,-m)||0)),k&&Kw(Er(c),k),c}var n=e.prototype;return n.render=function(o,l,u){var c=this._time,d=this._tDur,p=this._dur,m=o<0,y=o>d-Ke&&!m?d:o<Ke?0:o,v,w,S,b,k,C,j,N;if(!p)r5(this,o,l,u);else if(y!==this._tTime||!o||u||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==m||this._lazy){if(v=y,N=this.timeline,this._repeat){if(b=p+this._rDelay,this._repeat<-1&&m)return this.totalTime(b*100+o,l,u);if(v=ft(y%b),y===d?(S=this._repeat,v=p):(k=ft(y/b),S=~~k,S&&S===k?(v=p,S--):v>p&&(v=p)),C=this._yoyo&&S&1,C&&(v=p-v),k=ua(this._tTime,b),v===c&&!u&&this._initted&&S===k)return this._tTime=y,this;S!==k&&this.vars.repeatRefresh&&!C&&!this._lock&&v!==b&&this._initted&&(this._lock=u=1,this.render(ft(b*S),!0).invalidate()._lock=0)}if(!this._initted){if(Gw(this,m?o:v,u,l,y))return this._tTime=0,this;if(c!==this._time&&!(u&&this.vars.repeatRefresh&&S!==k))return this;if(p!==this._dur)return this.render(o,l,u)}if(this._rEase){var P=v<c;if(P!==this._inv){var L=P?c:p-c;this._inv=P,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=c,this._invRecip=L?(P?-1:1)/L:0,this._invScale=P?-this.ratio:1-this.ratio,this._invEase=P?this._rEase:this._ease}this.ratio=j=this._invRatio+this._invScale*this._invEase((v-this._invTime)*this._invRecip)}else this.ratio=j=this._ease(v/p);if(this._from&&(this.ratio=j=1-j),this._tTime=y,this._time=v,!this._act&&this._ts&&(this._act=1,this._lazy=0),!c&&y&&!l&&!k&&(oi(this,"onStart"),this._tTime!==y))return this;for(w=this._pt;w;)w.r(j,w.d),w=w._next;N&&N.render(o<0?o:N._dur*N._ease(v/this._dur),l,u)||this._startAt&&(this._zTime=o),this._onUpdate&&!l&&(m&&yp(this,o,l,u),oi(this,"onUpdate")),this._repeat&&S!==k&&this.vars.onRepeat&&!l&&this.parent&&oi(this,"onRepeat"),(y===this._tDur||!y)&&this._tTime===y&&(m&&!this._onUpdate&&yp(this,o,!0,!0),(o||!p)&&(y===this._tDur&&this._ts>0||!y&&this._ts<0)&&ps(this,1),!l&&!(m&&!c)&&(y||c||C)&&(oi(this,y===d?"onComplete":"onReverseComplete",!0),this._prom&&!(y<d&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(o){return(!o||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(o),i.prototype.invalidate.call(this,o)},n.resetTo=function(o,l,u,c,d){Ol||si.wake(),this._ts||this.play();var p=Math.min(this._dur,(this._dp._time-this._start)*this._ts),m;return this._initted||Tm(this,p),m=this._ease(p/this._dur),k5(this,o,l,u,c,m,p,d)?this.resetTo(o,l,u,c,1):(vf(this,0),this.parent||Yw(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},n.kill=function(o,l){if(l===void 0&&(l="all"),!o&&(!l||l==="all"))return this._lazy=this._pt=0,this.parent?ol(this):this.scrollTrigger&&this.scrollTrigger.kill(!!en),this;if(this.timeline){var u=this.timeline.totalDuration();return this.timeline.killTweensOf(o,l,rs&&rs.vars.overwrite!==!0)._first||ol(this),this.parent&&u!==this.timeline.totalDuration()&&ca(this,this._dur*this.timeline._tDur/u,0,1),this}var c=this._targets,d=o?Ci(o):c,p=this._ptLookup,m=this._pt,y,v,w,S,b,k,C;if((!l||l==="all")&&e5(c,d))return l==="all"&&(this._pt=0),ol(this);for(y=this._op=this._op||[],l!=="all"&&(Kt(l)&&(b={},Wn(l,function(j){return b[j]=1}),l=b),l=E5(c,l)),C=c.length;C--;)if(~d.indexOf(c[C])){v=p[C],l==="all"?(y[C]=l,S=v,w={}):(w=y[C]=y[C]||{},S=l);for(b in S)k=v&&v[b],k&&((!("kill"in k.d)||k.d.kill(b)===!0)&&xf(this,k,"_pt"),delete v[b]),w!=="all"&&(w[b]=1)}return this._initted&&!this._pt&&m&&ol(this),this},e.to=function(o,l){return new e(o,l,arguments[2])},e.from=function(o,l){return _l(1,arguments)},e.delayedCall=function(o,l,u,c){return new e(l,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:o,onComplete:l,onReverseComplete:l,onCompleteParams:u,onReverseCompleteParams:u,callbackScope:c})},e.fromTo=function(o,l,u){return _l(2,arguments)},e.set=function(o,l){return l.duration=0,l.repeatDelay||(l.repeat=0),new e(o,l)},e.killTweensOf=function(o,l,u){return dt.killTweensOf(o,l,u)},e})(Il);fi(Ft.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Wn("staggerTo,staggerFrom,staggerFromTo",function(i){Ft[i]=function(){var e=new In,n=vp.call(arguments,0);return n.splice(i==="staggerFromTo"?5:4,0,0),e[i].apply(e,n)}});var Cm=function(e,n,r){return e[n]=r},d_=function(e,n,r){return e[n](r)},C5=function(e,n,r,o){return e[n](o.fp,r)},P5=function(e,n,r){return e.setAttribute(n,r)},Pm=function(e,n){return vt(e[n])?d_:xm(e[n])&&e.setAttribute?P5:Cm},h_=function(e,n){return n.set(n.t,n.p,Math.round((n.s+n.c*e)*1e6)/1e6,n)},j5=function(e,n){return n.set(n.t,n.p,!!(n.s+n.c*e),n)},p_=function(e,n){var r=n._pt,o="";if(!e&&n.b)o=n.b;else if(e===1&&n.e)o=n.e;else{for(;r;)o=r.p+(r.m?r.m(r.s+r.c*e):Math.round((r.s+r.c*e)*1e4)/1e4)+o,r=r._next;o+=n.c}n.set(n.t,n.p,o,n)},jm=function(e,n){for(var r=n._pt;r;)r.r(e,r.d),r=r._next},N5=function(e,n,r,o){for(var l=this._pt,u;l;)u=l._next,l.p===o&&l.modifier(e,n,r),l=u},F5=function(e){for(var n=this._pt,r,o;n;)o=n._next,n.p===e&&!n.op||n.op===e?xf(this,n,"_pt"):n.dep||(r=1),n=o;return!r},M5=function(e,n,r,o){o.mSet(e,n,o.m.call(o.tween,r,o.mt),o)},m_=function(e){for(var n=e._pt,r,o,l,u;n;){for(r=n._next,o=l;o&&o.pr>n.pr;)o=o._next;(n._prev=o?o._prev:u)?n._prev._next=n:l=n,(n._next=o)?o._prev=n:u=n,n=r}e._pt=l},Un=(function(){function i(n,r,o,l,u,c,d,p,m){this.t=r,this.s=l,this.c=u,this.p=o,this.r=c||h_,this.d=d||this,this.set=p||Cm,this.pr=m||0,this._next=n,n&&(n._prev=this)}var e=i.prototype;return e.modifier=function(r,o,l){this.mSet=this.mSet||this.set,this.set=M5,this.m=r,this.mt=l,this.tween=o},i})();Wn(bm+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(i){return _m[i]=1});ci.TweenMax=ci.TweenLite=Ft;ci.TimelineLite=ci.TimelineMax=In;dt=new In({sortChildren:!1,defaults:Rl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ui.stringFilter=a_;var Js=[],Fc={},D5=[],uv=0,R5=0,Dh=function(e){return(Fc[e]||D5).map(function(n){return n()})},Vl=function(){var e=Date.now(),n=[];e-uv>2&&(Dh("matchMediaInit"),Js.forEach(function(r){var o=r.queries,l=r.conditions,u,c,d,p;for(c in o)u=sr.matchMedia(o[c]).matches,u&&(d=1),u!==l[c]&&(l[c]=u,p=1);p&&(r.revert(),d&&n.push(r))}),Dh("matchMediaRevert"),n.forEach(function(r){return r.onMatch(r,function(o){return r.add(null,o)})}),uv=e,Dh("matchMedia"))},g_=(function(){function i(n,r){this.selector=r&&wp(r),this.data=[],this._r=[],this.isReverted=!1,this.id=R5++,n&&this.add(n)}var e=i.prototype;return e.add=function(r,o,l){vt(r)&&(l=o,o=r,r=vt);var u=this,c=function(){var p=at,m=u.selector,y;return p&&p!==u&&p.data.push(u),l&&(u.selector=wp(l)),at=u,y=o.apply(u,arguments),vt(y)&&u._r.push(y),at=p,u.selector=m,u.isReverted=!1,y};return u.last=c,r===vt?c(u,function(d){return u.add(null,d)}):r?u[r]=c:c},e.ignore=function(r){var o=at;at=null,r(this),at=o},e.getTweens=function(){var r=[];return this.data.forEach(function(o){return o instanceof i?r.push.apply(r,o.getTweens()):o instanceof Ft&&!(o.parent&&o.parent.data==="nested")&&r.push(o)}),r},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(r,o){var l=this;if(r?(function(){for(var c=l.getTweens(),d=l.data.length,p;d--;)p=l.data[d],p.data==="isFlip"&&(p.revert(),p.getChildren(!0,!0,!1).forEach(function(m){return c.splice(c.indexOf(m),1)}));for(c.map(function(m){return{g:m._dur||m._delay||m._sat&&!m._sat.vars.immediateRender?m.globalTime(0):-1/0,t:m}}).sort(function(m,y){return y.g-m.g||-1/0}).forEach(function(m){return m.t.revert(r)}),d=l.data.length;d--;)p=l.data[d],p instanceof In?p.data!=="nested"&&(p.scrollTrigger&&p.scrollTrigger.revert(),p.kill()):!(p instanceof Ft)&&p.revert&&p.revert(r);l._r.forEach(function(m){return m(r,l)}),l.isReverted=!0})():this.data.forEach(function(c){return c.kill&&c.kill()}),this.clear(),o){for(var u=Js.length;u--;)Js[u].id===this.id&&Js.splice(u,1);this._mqs&&this._mqs.forEach(function(c){return c.removeListener?c.removeListener(Vl):c.removeEventListener("change",Vl)}),this._mqs=null}},e.revert=function(r){this.kill(r||{})},i})(),L5=(function(){function i(n){this.contexts=[],this.scope=n,at&&at.data.push(this)}var e=i.prototype;return e.add=function(r,o,l){hr(r)||(r={matches:r});var u=new g_(0,l||this.scope),c=u.conditions={},d,p,m;at&&!u.selector&&(u.selector=at.selector),this.contexts.push(u),o=u.add("onMatch",o),u.queries=r;for(p in r)p==="all"?m=1:(d=sr.matchMedia(r[p]),d&&(Js.indexOf(u)<0&&Js.push(u),(c[p]=d.matches)&&(m=1),d.addListener?d.addListener(Vl):d.addEventListener("change",Vl),(u._mqs||(u._mqs=[])).push(d)));return m&&o(u,function(y){return u.add(null,y)}),this},e.revert=function(r){this.kill(r||{})},e.kill=function(r){this.contexts.forEach(function(o){return o.kill(r,!0)})},i})(),tf={registerPlugin:function(){for(var e=arguments.length,n=new Array(e),r=0;r<e;r++)n[r]=arguments[r];n.forEach(function(o){return r_(o)})},timeline:function(e){return new In(e)},getTweensOf:function(e,n){return dt.getTweensOf(e,n)},getProperty:function(e,n,r,o){Kt(e)&&(e=Ci(e)[0]);var l=qs(e||{}).get,u=r?$w:Uw;return r==="native"&&(r=""),e&&(n?u((ii[n]&&ii[n].get||l)(e,n,r,o)):function(c,d,p){return u((ii[c]&&ii[c].get||l)(e,c,d,p))})},quickSetter:function(e,n,r){if(e=Ci(e),e.length>1){var o=e.map(function(m){return Yn.quickSetter(m,n,r)}),l=o.length;return function(m){for(var y=l;y--;)o[y](m)}}e=e[0]||{};var u=ii[n],c=qs(e),d=c.harness&&(c.harness.aliases||{})[n]||n,p=u?function(m){var y=new u;Go._pt=0,y.init(e,r?m+r:m,Go,0,[e]),y.render(1,y),Go._pt&&jm(1,Go)}:c.set(e,d);return u?p:function(m){return p(e,d,r?m+r:m,c,1)}},quickTo:function(e,n,r){var o,l=Yn.to(e,fi((o={},o[n]="+=0.1",o.paused=!0,o.stagger=0,o),r||{})),u=function(d,p,m){return l.resetTo(n,d,p,m)};return u.tween=l,u},isTweening:function(e){return dt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Zs(e.ease,Rl.ease)),rv(Rl,e||{})},config:function(e){return rv(ui,e||{})},registerEffect:function(e){var n=e.name,r=e.effect,o=e.plugins,l=e.defaults,u=e.extendTimeline;(o||"").split(",").forEach(function(c){return c&&!ii[c]&&!ci[c]&&Ll(n+" effect requires "+c+" plugin.")}),jh[n]=function(c,d,p){return r(Ci(c),fi(d||{},l),p)},u&&(In.prototype[n]=function(c,d,p){return this.add(jh[n](c,hr(d)?d:(p=d)&&{},this),p)})},registerEase:function(e,n){Ve[e]=Zs(n)},parseEase:function(e,n){return arguments.length?Zs(e,n):Ve},getById:function(e){return dt.getById(e)},exportRoot:function(e,n){e===void 0&&(e={});var r=new In(e),o,l;for(r.smoothChildTiming=Hn(e.smoothChildTiming),dt.remove(r),r._dp=0,r._time=r._tTime=dt._time,o=dt._first;o;)l=o._next,(n||!(!o._dur&&o instanceof Ft&&o.vars.onComplete===o._targets[0]))&&lr(r,o,o._start-o._delay),o=l;return lr(dt,r,0),r},context:function(e,n){return e?new g_(e,n):at},matchMedia:function(e){return new L5(e)},matchMediaRefresh:function(){return Js.forEach(function(e){var n=e.conditions,r,o;for(o in n)n[o]&&(n[o]=!1,r=1);r&&e.revert()})||Vl()},addEventListener:function(e,n){var r=Fc[e]||(Fc[e]=[]);~r.indexOf(n)||r.push(n)},removeEventListener:function(e,n){var r=Fc[e],o=r&&r.indexOf(n);o>=0&&r.splice(o,1)},utils:{wrap:d5,wrapYoyo:h5,distribute:Zw,random:e_,snap:Jw,normalize:f5,getUnit:fn,clamp:a5,splitColor:s_,toArray:Ci,selector:wp,mapRange:n_,pipe:u5,unitize:c5,interpolate:p5,shuffle:Qw},install:Iw,effects:jh,ticker:si,updateRoot:In.updateRoot,plugins:ii,globalTimeline:dt,core:{PropTween:Un,globals:Vw,Tween:Ft,Timeline:In,Animation:Il,getCache:qs,_removeLinkedListItem:xf,reverting:function(){return en},context:function(e){return e&&at&&(at.data.push(e),e._ctx=at),at},suppressOverwrites:function(e){return gm=e}}};Wn("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return tf[i]=Ft[i]});si.add(In.updateRoot);Go=tf.to({},{duration:0});var A5=function(e,n){for(var r=e._pt;r&&r.p!==n&&r.op!==n&&r.fp!==n;)r=r._next;return r},z5=function(e,n){var r=e._targets,o,l,u;for(o in n)for(l=r.length;l--;)u=e._ptLookup[l][o],u&&(u=u.d)&&(u._pt&&(u=A5(u,o)),u&&u.modifier&&u.modifier(n[o],e,r[l],o))},Rh=function(e,n){return{name:e,headless:1,rawVars:1,init:function(o,l,u){u._onInit=function(c){var d,p;if(Kt(l)&&(d={},Wn(l,function(m){return d[m]=1}),l=d),n){d={};for(p in l)d[p]=n(l[p]);l=d}z5(c,l)}}}},Yn=tf.registerPlugin({name:"attr",init:function(e,n,r,o,l){var u,c,d;this.tween=r;for(u in n)d=e.getAttribute(u)||"",c=this.add(e,"setAttribute",(d||0)+"",n[u],o,l,0,0,u),c.op=u,c.b=d,this._props.push(u)},render:function(e,n){for(var r=n._pt;r;)en?r.set(r.t,r.p,r.b,r):r.r(e,r.d),r=r._next}},{name:"endArray",headless:1,init:function(e,n){for(var r=n.length;r--;)this.add(e,r,e[r]||0,n[r],0,0,0,0,0,1)}},Rh("roundProps",_p),Rh("modifiers"),Rh("snap",Jw))||tf;Ft.version=In.version=Yn.version="3.15.1";Ow=1;ym()&&fa();Ve.Power0;Ve.Power1;Ve.Power2;Ve.Power3;Ve.Power4;Ve.Linear;Ve.Quad;Ve.Cubic;Ve.Quart;Ve.Quint;Ve.Strong;Ve.Elastic;Ve.Back;Ve.SteppedEase;Ve.Bounce;Ve.Sine;Ve.Expo;Ve.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var cv,ss,Zo,Nm,Ys,fv,Fm,O5=function(){return typeof window<"u"},Mr={},Vs=180/Math.PI,Jo=Math.PI/180,zo=Math.atan2,dv=1e8,Mm=/([A-Z])/g,I5=/(left|right|width|margin|padding|x)/i,V5=/[\s,\(]\S/,ur={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Sp=function(e,n){return n.set(n.t,n.p,Math.round((n.s+n.c*e)*1e4)/1e4+n.u,n)},B5=function(e,n){return n.set(n.t,n.p,e===1?n.e:Math.round((n.s+n.c*e)*1e4)/1e4+n.u,n)},H5=function(e,n){return n.set(n.t,n.p,e?Math.round((n.s+n.c*e)*1e4)/1e4+n.u:n.b,n)},W5=function(e,n){return n.set(n.t,n.p,e===1?n.e:e?Math.round((n.s+n.c*e)*1e4)/1e4+n.u:n.b,n)},U5=function(e,n){var r=n.s+n.c*e;n.set(n.t,n.p,~~(r+(r<0?-.5:.5))+n.u,n)},x_=function(e,n){return n.set(n.t,n.p,e?n.e:n.b,n)},y_=function(e,n){return n.set(n.t,n.p,e!==1?n.b:n.e,n)},$5=function(e,n,r){return e.style[n]=r},Y5=function(e,n,r){return e.style.setProperty(n,r)},X5=function(e,n,r){return e._gsap[n]=r},K5=function(e,n,r){return e._gsap.scaleX=e._gsap.scaleY=r},G5=function(e,n,r,o,l){var u=e._gsap;u.scaleX=u.scaleY=r,u.renderTransform(l,u)},q5=function(e,n,r,o,l){var u=e._gsap;u[n]=r,u.renderTransform(l,u)},ht="transform",$n=ht+"Origin",Q5=function i(e,n){var r=this,o=this.target,l=o.style,u=o._gsap;if(e in Mr&&l){if(this.tfm=this.tfm||{},e!=="transform")e=ur[e]||e,~e.indexOf(",")?e.split(",").forEach(function(c){return r.tfm[c]=Tr(o,c)}):this.tfm[e]=u.x?u[e]:Tr(o,e),e===$n&&(this.tfm.zOrigin=u.zOrigin);else return ur.transform.split(",").forEach(function(c){return i.call(r,c,n)});if(this.props.indexOf(ht)>=0)return;u.svg&&(this.svgo=o.getAttribute("data-svg-origin"),this.props.push($n,n,"")),e=ht}(l||n)&&this.props.push(e,n,l[e])},v_=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Z5=function(){var e=this.props,n=this.target,r=n.style,o=n._gsap,l,u;for(l=0;l<e.length;l+=3)e[l+1]?e[l+1]===2?n[e[l]](e[l+2]):n[e[l]]=e[l+2]:e[l+2]?r[e[l]]=e[l+2]:r.removeProperty(e[l].substr(0,2)==="--"?e[l]:e[l].replace(Mm,"-$1").toLowerCase());if(this.tfm){for(u in this.tfm)o[u]=this.tfm[u];o.svg&&(o.renderTransform(),n.setAttribute("data-svg-origin",this.svgo||"")),l=Fm(),(!l||!l.isStart)&&!r[ht]&&(v_(r),o.zOrigin&&r[$n]&&(r[$n]+=" "+o.zOrigin+"px",o.zOrigin=0,o.renderTransform()),o.uncache=1)}},w_=function(e,n){var r={target:e,props:[],revert:Z5,save:Q5};return e._gsap||Yn.core.getCache(e),n&&e.style&&e.nodeType&&n.split(",").forEach(function(o){return r.save(o)}),r},__,kp=function(e,n){var r=ss.createElementNS?ss.createElementNS((n||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):ss.createElement(e);return r&&r.style?r:ss.createElement(e)},ai=function i(e,n,r){var o=getComputedStyle(e);return o[n]||o.getPropertyValue(n.replace(Mm,"-$1").toLowerCase())||o.getPropertyValue(n)||!r&&i(e,da(n)||n,1)||""},hv="O,Moz,ms,Ms,Webkit".split(","),da=function(e,n,r){var o=n||Ys,l=o.style,u=5;if(e in l&&!r)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);u--&&!(hv[u]+e in l););return u<0?null:(u===3?"ms":u>=0?hv[u]:"")+e},Ep=function(){O5()&&window.document&&(cv=window,ss=cv.document,Zo=ss.documentElement,Ys=kp("div")||{style:{}},kp("div"),ht=da(ht),$n=ht+"Origin",Ys.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",__=!!da("perspective"),Fm=Yn.core.reverting,Nm=1)},pv=function(e){var n=e.ownerSVGElement,r=kp("svg",n&&n.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),o=e.cloneNode(!0),l;o.style.display="block",r.appendChild(o),Zo.appendChild(r);try{l=o.getBBox()}catch{}return r.removeChild(o),Zo.removeChild(r),l},mv=function(e,n){for(var r=n.length;r--;)if(e.hasAttribute(n[r]))return e.getAttribute(n[r])},b_=function(e){var n,r;try{n=e.getBBox()}catch{n=pv(e),r=1}return n&&(n.width||n.height)||r||(n=pv(e)),n&&!n.width&&!n.x&&!n.y?{x:+mv(e,["x","cx","x1"])||0,y:+mv(e,["y","cy","y1"])||0,width:0,height:0}:n},S_=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&b_(e))},ms=function(e,n){if(n){var r=e.style,o;n in Mr&&n!==$n&&(n=ht),r.removeProperty?(o=n.substr(0,2),(o==="ms"||n.substr(0,6)==="webkit")&&(n="-"+n),r.removeProperty(o==="--"?n:n.replace(Mm,"-$1").toLowerCase())):r.removeAttribute(n)}},os=function(e,n,r,o,l,u){var c=new Un(e._pt,n,r,0,1,u?y_:x_);return e._pt=c,c.b=o,c.e=l,e._props.push(r),c},gv={deg:1,rad:1,turn:1},J5={grid:1,flex:1},gs=function i(e,n,r,o){var l=parseFloat(r)||0,u=(r+"").trim().substr((l+"").length)||"px",c=Ys.style,d=I5.test(n),p=e.tagName.toLowerCase()==="svg",m=(p?"client":"offset")+(d?"Width":"Height"),y=100,v=o==="px",w=o==="%",S,b,k,C;if(o===u||!l||gv[o]||gv[u])return l;if(u!=="px"&&!v&&(l=i(e,n,r,"px")),C=e.getCTM&&S_(e),(w||u==="%")&&(Mr[n]||~n.indexOf("adius")))return S=C?e.getBBox()[d?"width":"height"]:e[m],kt(w?l/S*y:l/100*S);if(c[d?"width":"height"]=y+(v?u:o),b=o!=="rem"&&~n.indexOf("adius")||o==="em"&&e.appendChild&&!p?e:e.parentNode,C&&(b=(e.ownerSVGElement||{}).parentNode),(!b||b===ss||!b.appendChild)&&(b=ss.body),k=b._gsap,k&&w&&k.width&&d&&k.time===si.time&&!k.uncache)return kt(l/k.width*y);if(w&&(n==="height"||n==="width")){var j=e.style[n];e.style[n]=y+o,S=e[m],j?e.style[n]=j:ms(e,n)}else(w||u==="%")&&!J5[ai(b,"display")]&&(c.position=ai(e,"position")),b===e&&(c.position="static"),b.appendChild(Ys),S=Ys[m],b.removeChild(Ys),c.position="absolute";return d&&w&&(k=qs(b),k.time=si.time,k.width=b[m]),kt(v?S*l/y:S&&l?y/S*l:0)},Tr=function(e,n,r,o){var l;return Nm||Ep(),n in ur&&n!=="transform"&&(n=ur[n],~n.indexOf(",")&&(n=n.split(",")[0])),Mr[n]&&n!=="transform"?(l=Hl(e,o),l=n!=="transformOrigin"?l[n]:l.svg?l.origin:rf(ai(e,$n))+" "+l.zOrigin+"px"):(l=e.style[n],(!l||l==="auto"||o||~(l+"").indexOf("calc("))&&(l=nf[n]&&nf[n](e,n,r)||ai(e,n)||Hw(e,n)||(n==="opacity"?1:0))),r&&!~(l+"").trim().indexOf(" ")?gs(e,n,l,r)+r:l},e3=function(e,n,r,o){if(!r||r==="none"){var l=da(n,e,1),u=l&&ai(e,l,1);u&&u!==r?(n=l,r=u):n==="borderColor"&&(r=ai(e,"borderTopColor"))}var c=new Un(this._pt,e.style,n,0,1,p_),d=0,p=0,m,y,v,w,S,b,k,C,j,N,P,L;if(c.b=r,c.e=o,r+="",o+="",o.substring(0,6)==="var(--"&&(o=ai(e,o.substring(4,o.indexOf(")")))),o==="auto"&&(b=e.style[n],e.style[n]=o,o=ai(e,n)||o,b?e.style[n]=b:ms(e,n)),m=[r,o],a_(m),r=m[0],o=m[1],v=r.match(Ko)||[],L=o.match(Ko)||[],L.length){for(;y=Ko.exec(o);)k=y[0],j=o.substring(d,y.index),S?S=(S+1)%5:(j.substr(-5)==="rgba("||j.substr(-5)==="hsla(")&&(S=1),k!==(b=v[p++]||"")&&(w=parseFloat(b)||0,P=b.substr((w+"").length),k.charAt(1)==="="&&(k=Qo(w,k)+P),C=parseFloat(k),N=k.substr((C+"").length),d=Ko.lastIndex-N.length,N||(N=N||ui.units[n]||P,d===o.length&&(o+=N,c.e+=N)),P!==N&&(w=gs(e,n,b,N)||0),c._pt={_next:c._pt,p:j||p===1?j:",",s:w,c:C-w,m:S&&S<4||n==="zIndex"?Math.round:0});c.c=d<o.length?o.substring(d,o.length):""}else c.r=n==="display"&&o==="none"?y_:x_;return zw.test(o)&&(c.e=0),this._pt=c,c},xv={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},t3=function(e){var n=e.split(" "),r=n[0],o=n[1]||"50%";return(r==="top"||r==="bottom"||o==="left"||o==="right")&&(e=r,r=o,o=e),n[0]=xv[r]||r,n[1]=xv[o]||o,n.join(" ")},n3=function(e,n){if(n.tween&&n.tween._time===n.tween._dur){var r=n.t,o=r.style,l=n.u,u=r._gsap,c,d,p;if(l==="all"||l===!0)o.cssText="",d=1;else for(l=l.split(","),p=l.length;--p>-1;)c=l[p],Mr[c]&&(d=1,c=c==="transformOrigin"?$n:ht),ms(r,c);d&&(ms(r,ht),u&&(u.svg&&r.removeAttribute("transform"),o.scale=o.rotate=o.translate="none",Hl(r,1),u.uncache=1,v_(o)))}},nf={clearProps:function(e,n,r,o,l){if(l.data!=="isFromStart"){var u=e._pt=new Un(e._pt,n,r,0,0,n3);return u.u=o,u.pr=-10,u.tween=l,e._props.push(r),1}}},Bl=[1,0,0,1,0,0],k_={},E_=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},yv=function(e){var n=ai(e,ht);return E_(n)?Bl:n.substr(7).match(Aw).map(kt)},Dm=function(e,n){var r=e._gsap||qs(e),o=e.style,l=yv(e),u,c,d,p;return r.svg&&e.getAttribute("transform")?(d=e.transform.baseVal.consolidate().matrix,l=[d.a,d.b,d.c,d.d,d.e,d.f],l.join(",")==="1,0,0,1,0,0"?Bl:l):(l===Bl&&!e.offsetParent&&e!==Zo&&!r.svg&&(d=o.display,o.display="block",u=e.parentNode,(!u||!e.offsetParent&&!e.getBoundingClientRect().width)&&(p=1,c=e.nextElementSibling,Zo.appendChild(e)),l=yv(e),d?o.display=d:ms(e,"display"),p&&(c?u.insertBefore(e,c):u?u.appendChild(e):Zo.removeChild(e))),n&&l.length>6?[l[0],l[1],l[4],l[5],l[12],l[13]]:l)},Tp=function(e,n,r,o,l,u){var c=e._gsap,d=l||Dm(e,!0),p=c.xOrigin||0,m=c.yOrigin||0,y=c.xOffset||0,v=c.yOffset||0,w=d[0],S=d[1],b=d[2],k=d[3],C=d[4],j=d[5],N=n.split(" "),P=parseFloat(N[0])||0,L=parseFloat(N[1])||0,O,R,I,H;r?d!==Bl&&(R=w*k-S*b)&&(I=P*(k/R)+L*(-b/R)+(b*j-k*C)/R,H=P*(-S/R)+L*(w/R)-(w*j-S*C)/R,P=I,L=H):(O=b_(e),P=O.x+(~N[0].indexOf("%")?P/100*O.width:P),L=O.y+(~(N[1]||N[0]).indexOf("%")?L/100*O.height:L)),o||o!==!1&&c.smooth?(C=P-p,j=L-m,c.xOffset=y+(C*w+j*b)-C,c.yOffset=v+(C*S+j*k)-j):c.xOffset=c.yOffset=0,c.xOrigin=P,c.yOrigin=L,c.smooth=!!o,c.origin=n,c.originIsAbsolute=!!r,e.style[$n]="0px 0px",u&&(os(u,c,"xOrigin",p,P),os(u,c,"yOrigin",m,L),os(u,c,"xOffset",y,c.xOffset),os(u,c,"yOffset",v,c.yOffset)),e.setAttribute("data-svg-origin",P+" "+L)},Hl=function(e,n){var r=e._gsap||new u_(e);if("x"in r&&!n&&!r.uncache)return r;var o=e.style,l=r.scaleX<0,u="px",c="deg",d=getComputedStyle(e),p=ai(e,$n)||"0",m,y,v,w,S,b,k,C,j,N,P,L,O,R,I,H,z,J,Y,he,se,pe,ce,te,U,Q,T,M,$,ve,fe,we;return m=y=v=b=k=C=j=N=P=0,w=S=1,r.svg=!!(e.getCTM&&S_(e)),d.translate&&((d.translate!=="none"||d.scale!=="none"||d.rotate!=="none")&&(o[ht]=(d.translate!=="none"?"translate3d("+(d.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(d.rotate!=="none"?"rotate("+d.rotate+") ":"")+(d.scale!=="none"?"scale("+d.scale.split(" ").join(",")+") ":"")+(d[ht]!=="none"?d[ht]:"")),o.scale=o.rotate=o.translate="none"),R=Dm(e,r.svg),r.svg&&(r.uncache?(U=e.getBBox(),p=r.xOrigin-U.x+"px "+(r.yOrigin-U.y)+"px",te=""):te=!n&&e.getAttribute("data-svg-origin"),Tp(e,te||p,!!te||r.originIsAbsolute,r.smooth!==!1,R)),L=r.xOrigin||0,O=r.yOrigin||0,R!==Bl&&(J=R[0],Y=R[1],he=R[2],se=R[3],m=pe=R[4],y=ce=R[5],R.length===6?(w=Math.sqrt(J*J+Y*Y),S=Math.sqrt(se*se+he*he),b=J||Y?zo(Y,J)*Vs:0,j=he||se?zo(he,se)*Vs+b:0,j&&(S*=Math.abs(Math.cos(j*Jo))),r.svg&&(m-=L-(L*J+O*he),y-=O-(L*Y+O*se))):(we=R[6],ve=R[7],T=R[8],M=R[9],$=R[10],fe=R[11],m=R[12],y=R[13],v=R[14],I=zo(we,$),k=I*Vs,I&&(H=Math.cos(-I),z=Math.sin(-I),te=pe*H+T*z,U=ce*H+M*z,Q=we*H+$*z,T=pe*-z+T*H,M=ce*-z+M*H,$=we*-z+$*H,fe=ve*-z+fe*H,pe=te,ce=U,we=Q),I=zo(-he,$),C=I*Vs,I&&(H=Math.cos(-I),z=Math.sin(-I),te=J*H-T*z,U=Y*H-M*z,Q=he*H-$*z,fe=se*z+fe*H,J=te,Y=U,he=Q),I=zo(Y,J),b=I*Vs,I&&(H=Math.cos(I),z=Math.sin(I),te=J*H+Y*z,U=pe*H+ce*z,Y=Y*H-J*z,ce=ce*H-pe*z,J=te,pe=U),k&&Math.abs(k)+Math.abs(b)>359.9&&(k=b=0,C=180-C),w=kt(Math.sqrt(J*J+Y*Y+he*he)),S=kt(Math.sqrt(ce*ce+we*we)),I=zo(pe,ce),j=Math.abs(I)>2e-4?I*Vs:0,P=fe?1/(fe<0?-fe:fe):0),r.svg&&(te=e.getAttribute("transform"),r.forceCSS=e.setAttribute("transform","")||!E_(ai(e,ht)),te&&e.setAttribute("transform",te))),Math.abs(j)>90&&Math.abs(j)<270&&(l?(w*=-1,j+=b<=0?180:-180,b+=b<=0?180:-180):(S*=-1,j+=j<=0?180:-180)),n=n||r.uncache,r.x=m-((r.xPercent=m&&(!n&&r.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-m)?-50:0)))?e.offsetWidth*r.xPercent/100:0)+u,r.y=y-((r.yPercent=y&&(!n&&r.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-y)?-50:0)))?e.offsetHeight*r.yPercent/100:0)+u,r.z=v+u,r.scaleX=kt(w),r.scaleY=kt(S),r.rotation=kt(b)+c,r.rotationX=kt(k)+c,r.rotationY=kt(C)+c,r.skewX=j+c,r.skewY=N+c,r.transformPerspective=P+u,(r.zOrigin=parseFloat(p.split(" ")[2])||!n&&r.zOrigin||0)&&(o[$n]=rf(p)),r.xOffset=r.yOffset=0,r.force3D=ui.force3D,r.renderTransform=r.svg?r3:__?T_:i3,r.uncache=0,r},rf=function(e){return(e=e.split(" "))[0]+" "+e[1]},Lh=function(e,n,r){var o=fn(n);return kt(parseFloat(n)+parseFloat(gs(e,"x",r+"px",o)))+o},i3=function(e,n){n.z="0px",n.rotationY=n.rotationX="0deg",n.force3D=0,T_(e,n)},As="0deg",el="0px",zs=") ",T_=function(e,n){var r=n||this,o=r.xPercent,l=r.yPercent,u=r.x,c=r.y,d=r.z,p=r.rotation,m=r.rotationY,y=r.rotationX,v=r.skewX,w=r.skewY,S=r.scaleX,b=r.scaleY,k=r.transformPerspective,C=r.force3D,j=r.target,N=r.zOrigin,P="",L=C==="auto"&&e&&e!==1||C===!0;if(N&&(y!==As||m!==As)){var O=parseFloat(m)*Jo,R=Math.sin(O),I=Math.cos(O),H;O=parseFloat(y)*Jo,H=Math.cos(O),u=Lh(j,u,R*H*-N),c=Lh(j,c,-Math.sin(O)*-N),d=Lh(j,d,I*H*-N+N)}k!==el&&(P+="perspective("+k+zs),(o||l)&&(P+="translate("+o+"%, "+l+"%) "),(L||u!==el||c!==el||d!==el)&&(P+=d!==el||L?"translate3d("+u+", "+c+", "+d+") ":"translate("+u+", "+c+zs),p!==As&&(P+="rotate("+p+zs),m!==As&&(P+="rotateY("+m+zs),y!==As&&(P+="rotateX("+y+zs),(v!==As||w!==As)&&(P+="skew("+v+", "+w+zs),(S!==1||b!==1)&&(P+="scale("+S+", "+b+zs),j.style[ht]=P||"translate(0, 0)"},r3=function(e,n){var r=n||this,o=r.xPercent,l=r.yPercent,u=r.x,c=r.y,d=r.rotation,p=r.skewX,m=r.skewY,y=r.scaleX,v=r.scaleY,w=r.target,S=r.xOrigin,b=r.yOrigin,k=r.xOffset,C=r.yOffset,j=r.forceCSS,N=parseFloat(u),P=parseFloat(c),L,O,R,I,H;d=parseFloat(d),p=parseFloat(p),m=parseFloat(m),m&&(m=parseFloat(m),p+=m,d+=m),d||p?(d*=Jo,p*=Jo,L=Math.cos(d)*y,O=Math.sin(d)*y,R=Math.sin(d-p)*-v,I=Math.cos(d-p)*v,p&&(m*=Jo,H=Math.tan(p-m),H=Math.sqrt(1+H*H),R*=H,I*=H,m&&(H=Math.tan(m),H=Math.sqrt(1+H*H),L*=H,O*=H)),L=kt(L),O=kt(O),R=kt(R),I=kt(I)):(L=y,I=v,O=R=0),(N&&!~(u+"").indexOf("px")||P&&!~(c+"").indexOf("px"))&&(N=gs(w,"x",u,"px"),P=gs(w,"y",c,"px")),(S||b||k||C)&&(N=kt(N+S-(S*L+b*R)+k),P=kt(P+b-(S*O+b*I)+C)),(o||l)&&(H=w.getBBox(),N=kt(N+o/100*H.width),P=kt(P+l/100*H.height)),H="matrix("+L+","+O+","+R+","+I+","+N+","+P+")",w.setAttribute("transform",H),j&&(w.style[ht]=H)},s3=function(e,n,r,o,l){var u=360,c=Kt(l),d=parseFloat(l)*(c&&~l.indexOf("rad")?Vs:1),p=d-o,m=o+p+"deg",y,v;return c&&(y=l.split("_")[1],y==="short"&&(p%=u,p!==p%(u/2)&&(p+=p<0?u:-u)),y==="cw"&&p<0?p=(p+u*dv)%u-~~(p/u)*u:y==="ccw"&&p>0&&(p=(p-u*dv)%u-~~(p/u)*u)),e._pt=v=new Un(e._pt,n,r,o,p,B5),v.e=m,v.u="deg",e._props.push(r),v},vv=function(e,n){for(var r in n)e[r]=n[r];return e},o3=function(e,n,r){var o=vv({},r._gsap),l="perspective,force3D,transformOrigin,svgOrigin",u=r.style,c,d,p,m,y,v,w,S;o.svg?(p=r.getAttribute("transform"),r.setAttribute("transform",""),u[ht]=n,c=Hl(r,1),ms(r,ht),r.setAttribute("transform",p)):(p=getComputedStyle(r)[ht],u[ht]=n,c=Hl(r,1),u[ht]=p);for(d in Mr)p=o[d],m=c[d],p!==m&&l.indexOf(d)<0&&(w=fn(p),S=fn(m),y=w!==S?gs(r,d,p,S):parseFloat(p),v=parseFloat(m),e._pt=new Un(e._pt,c,d,y,v-y,Sp),e._pt.u=S||0,e._props.push(d));vv(c,o)};Wn("padding,margin,Width,Radius",function(i,e){var n="Top",r="Right",o="Bottom",l="Left",u=(e<3?[n,r,o,l]:[n+l,n+r,o+r,o+l]).map(function(c){return e<2?i+c:"border"+c+i});nf[e>1?"border"+i:i]=function(c,d,p,m,y){var v,w;if(arguments.length<4)return v=u.map(function(S){return Tr(c,S,p)}),w=v.join(" "),w.split(v[0]).length===5?v[0]:w;v=(m+"").split(" "),w={},u.forEach(function(S,b){return w[S]=v[b]=v[b]||v[(b-1)/2|0]}),c.init(d,w,y)}});var C_={name:"css",register:Ep,targetTest:function(e){return e.style&&e.nodeType},init:function(e,n,r,o,l){var u=this._props,c=e.style,d=r.vars.startAt,p,m,y,v,w,S,b,k,C,j,N,P,L,O,R,I,H;Nm||Ep(),this.styles=this.styles||w_(e),I=this.styles.props,this.tween=r;for(b in n)if(b!=="autoRound"&&(m=n[b],!(ii[b]&&c_(b,n,r,o,e,l)))){if(w=typeof m,S=nf[b],w==="function"&&(m=m.call(r,o,e,l),w=typeof m),w==="string"&&~m.indexOf("random(")&&(m=zl(m)),S)S(this,e,b,m,r)&&(R=1);else if(b.substr(0,2)==="--")p=(getComputedStyle(e).getPropertyValue(b)+"").trim(),m+="",cs.lastIndex=0,cs.test(p)||(k=fn(p),C=fn(m),C?k!==C&&(p=gs(e,b,p,C)+C):k&&(m+=k)),this.add(c,"setProperty",p,m,o,l,0,0,b),u.push(b),I.push(b,0,c[b]);else if(w!=="undefined"){if(d&&b in d?(p=typeof d[b]=="function"?d[b].call(r,o,e,l):d[b],Kt(p)&&~p.indexOf("random(")&&(p=zl(p)),fn(p+"")||p==="auto"||(p+=ui.units[b]||fn(Tr(e,b))||""),(p+"").charAt(1)==="="&&(p=Tr(e,b))):p=Tr(e,b),v=parseFloat(p),j=w==="string"&&m.charAt(1)==="="&&m.substr(0,2),j&&(m=m.substr(2)),y=parseFloat(m),b in ur&&(b==="autoAlpha"&&(v===1&&Tr(e,"visibility")==="hidden"&&y&&(v=0),I.push("visibility",0,c.visibility),os(this,c,"visibility",v?"inherit":"hidden",y?"inherit":"hidden",!y)),b!=="scale"&&b!=="transform"&&(b=ur[b],~b.indexOf(",")&&(b=b.split(",")[0]))),N=b in Mr,N){if(this.styles.save(b),H=m,w==="string"&&m.substring(0,6)==="var(--"){if(m=ai(e,m.substring(4,m.indexOf(")"))),m.substring(0,5)==="calc("){var z=e.style.perspective;e.style.perspective=m,m=ai(e,"perspective"),z?e.style.perspective=z:ms(e,"perspective")}y=parseFloat(m)}if(P||(L=e._gsap,L.renderTransform&&!n.parseTransform||Hl(e,n.parseTransform),O=n.smoothOrigin!==!1&&L.smooth,P=this._pt=new Un(this._pt,c,ht,0,1,L.renderTransform,L,0,-1),P.dep=1),b==="scale")this._pt=new Un(this._pt,L,"scaleY",L.scaleY,(j?Qo(L.scaleY,j+y):y)-L.scaleY||0,Sp),this._pt.u=0,u.push("scaleY",b),b+="X";else if(b==="transformOrigin"){I.push($n,0,c[$n]),m=t3(m),L.svg?Tp(e,m,0,O,0,this):(C=parseFloat(m.split(" ")[2])||0,C!==L.zOrigin&&os(this,L,"zOrigin",L.zOrigin,C),os(this,c,b,rf(p),rf(m)));continue}else if(b==="svgOrigin"){Tp(e,m,1,O,0,this);continue}else if(b in k_){s3(this,L,b,v,j?Qo(v,j+m):m);continue}else if(b==="smoothOrigin"){os(this,L,"smooth",L.smooth,m);continue}else if(b==="force3D"){L[b]=m;continue}else if(b==="transform"){o3(this,m,e);continue}}else b in c||(b=da(b)||b);if(N||(y||y===0)&&(v||v===0)&&!V5.test(m)&&b in c)k=(p+"").substr((v+"").length),y||(y=0),C=fn(m)||(b in ui.units?ui.units[b]:k),k!==C&&(v=gs(e,b,p,C)),this._pt=new Un(this._pt,N?L:c,b,v,(j?Qo(v,j+y):y)-v,!N&&(C==="px"||b==="zIndex")&&n.autoRound!==!1?U5:Sp),this._pt.u=C||0,N&&H!==m?(this._pt.b=p,this._pt.e=H,this._pt.r=W5):k!==C&&C!=="%"&&(this._pt.b=p,this._pt.r=H5);else if(b in c)e3.call(this,e,b,p,j?j+m:m);else if(b in e)this.add(e,b,p||e[b],j?j+m:m,o,l);else if(b!=="parseTransform"){wm(b,m);continue}N||(b in c?I.push(b,0,c[b]):typeof e[b]=="function"?I.push(b,2,e[b]()):I.push(b,1,p||e[b])),u.push(b)}}R&&m_(this)},render:function(e,n){if(n.tween._time||!Fm())for(var r=n._pt;r;)r.r(e,r.d),r=r._next;else n.styles.revert()},get:Tr,aliases:ur,getSetter:function(e,n,r){var o=ur[n];return o&&o.indexOf(",")<0&&(n=o),n in Mr&&n!==$n&&(e._gsap.x||Tr(e,"x"))?r&&fv===r?n==="scale"?K5:X5:(fv=r||{})&&(n==="scale"?G5:q5):e.style&&!xm(e.style[n])?$5:~n.indexOf("-")?Y5:Pm(e,n)},core:{_removeProperty:ms,_getMatrix:Dm}};Yn.utils.checkPrefix=da;Yn.core.getStyleSaver=w_;(function(i,e,n,r){var o=Wn(i+","+e+","+n,function(l){Mr[l]=1});Wn(e,function(l){ui.units[l]="deg",k_[l]=1}),ur[o[13]]=i+","+e,Wn(r,function(l){var u=l.split(":");ur[u[1]]=o[u[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Wn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){ui.units[i]="px"});Yn.registerPlugin(C_);var ll=Yn.registerPlugin(C_)||Yn;ll.core.Tween;function a3(i,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(i,r.key,r)}}function l3(i,e,n){return e&&a3(i.prototype,e),i}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Jt,Mc,Vn,as,ls,ea,P_,Bs,ta,j_,Pr,Wi,N_,F_=function(){return Jt||typeof window<"u"&&(Jt=window.gsap)&&Jt.registerPlugin&&Jt},M_=1,qo=[],Re=[],dr=[],Sl=Date.now,Cp=function(e,n){return n},u3=function(){var e=ta.core,n=e.bridge||{},r=e._scrollers,o=e._proxies;r.push.apply(r,Re),o.push.apply(o,dr),Re=r,dr=o,Cp=function(u,c){return n[u](c)}},fs=function(e,n){return~dr.indexOf(e)&&dr[dr.indexOf(e)+1][n]},kl=function(e){return!!~j_.indexOf(e)},_n=function(e,n,r,o,l){return e.addEventListener(n,r,{passive:o!==!1,capture:!!l})},wn=function(e,n,r,o){return e.removeEventListener(n,r,!!o)},cc="scrollLeft",fc="scrollTop",Pp=function(){return Pr&&Pr.isPressed||Re.cache++},sf=function(e,n){var r=function o(l){if(l||l===0){M_&&Vn.history.scrollRestoration!=="manual"&&(Vn.history.scrollRestoration="manual");var u=Pr&&Pr.isPressed;l=o.v=Math.round(l)||(Pr&&Pr.iOS?1:0),e(l),o.cacheID=Re.cache,u&&Cp("ss",l)}else(n||Re.cache!==o.cacheID||Cp("ref"))&&(o.cacheID=Re.cache,o.v=e());return o.v+o.offset};return r.offset=0,e&&r},En={s:cc,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:sf(function(i){return arguments.length?Vn.scrollTo(i,zt.sc()):Vn.pageXOffset||as[cc]||ls[cc]||ea[cc]||0})},zt={s:fc,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:En,sc:sf(function(i){return arguments.length?Vn.scrollTo(En.sc(),i):Vn.pageYOffset||as[fc]||ls[fc]||ea[fc]||0})},On=function(e,n){return(n&&n._ctx&&n._ctx.selector||Jt.utils.toArray)(e)[0]||(typeof e=="string"&&Jt.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},c3=function(e,n){for(var r=n.length;r--;)if(n[r]===e||n[r].contains(e))return!0;return!1},xs=function(e,n){var r=n.s,o=n.sc;kl(e)&&(e=as.scrollingElement||ls);var l=Re.indexOf(e),u=o===zt.sc?1:2;!~l&&(l=Re.push(e)-1),Re[l+u]||_n(e,"scroll",Pp);var c=Re[l+u],d=c||(Re[l+u]=sf(fs(e,r),!0)||(kl(e)?o:sf(function(p){return arguments.length?e[r]=p:e[r]})));return d.target=e,c||(d.smooth=Jt.getProperty(e,"scrollBehavior")==="smooth"),d},jp=function(e,n,r){var o=e,l=e,u=Sl(),c=u,d=n||50,p=Math.max(500,d*3),m=function(S,b){var k=Sl();b||k-u>d?(l=o,o=S,c=u,u=k):r?o+=S:o=l+(S-l)/(k-c)*(u-c)},y=function(){l=o=r?0:o,c=u=0},v=function(S){var b=c,k=l,C=Sl();return(S||S===0)&&S!==o&&m(S),u===c||C-c>p?0:(o+(r?k:-k))/((r?C:u)-b)*1e3};return{update:m,reset:y,getVelocity:v}},tl=function(e,n){return n&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},wv=function(e){var n=Math.max.apply(Math,e),r=Math.min.apply(Math,e);return Math.abs(n)>=Math.abs(r)?n:r},D_=function(){ta=Jt.core.globals().ScrollTrigger,ta&&ta.core&&u3()},R_=function(e){return Jt=e||F_(),!Mc&&Jt&&typeof document<"u"&&document.body&&(Vn=window,as=document,ls=as.documentElement,ea=as.body,j_=[Vn,as,ls,ea],Jt.utils.clamp,N_=Jt.core.context||function(){},Bs="onpointerenter"in ea?"pointer":"mouse",P_=Et.isTouch=Vn.matchMedia&&Vn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Vn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Wi=Et.eventTypes=("ontouchstart"in ls?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in ls?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return M_=0},500),Mc=1),ta||D_(),Mc};En.op=zt;Re.cache=0;var Et=(function(){function i(n){this.init(n)}var e=i.prototype;return e.init=function(r){Mc||R_(Jt)||console.warn("Please gsap.registerPlugin(Observer)"),ta||D_();var o=r.tolerance,l=r.dragMinimum,u=r.type,c=r.target,d=r.lineHeight,p=r.debounce,m=r.preventDefault,y=r.onStop,v=r.onStopDelay,w=r.ignore,S=r.wheelSpeed,b=r.event,k=r.onDragStart,C=r.onDragEnd,j=r.onDrag,N=r.onPress,P=r.onRelease,L=r.onRight,O=r.onLeft,R=r.onUp,I=r.onDown,H=r.onChangeX,z=r.onChangeY,J=r.onChange,Y=r.onToggleX,he=r.onToggleY,se=r.onHover,pe=r.onHoverEnd,ce=r.onMove,te=r.ignoreCheck,U=r.isNormalizer,Q=r.onGestureStart,T=r.onGestureEnd,M=r.onWheel,$=r.onEnable,ve=r.onDisable,fe=r.onClick,we=r.scrollSpeed,_e=r.capture,be=r.allowClicks,Ce=r.lockAxis,Pe=r.onLockAxis;this.target=c=On(c)||ls,this.vars=r,w&&(w=Jt.utils.toArray(w)),o=o||1e-9,l=l||0,S=S||1,we=we||1,u=u||"wheel,touch,pointer",p=p!==!1,d||(d=parseFloat(Vn.getComputedStyle(ea).lineHeight)||22);var pt,wt,Ot,Le,et,Gt,tn,W=this,nn=0,Xn=0,Pn=r.passive||!m&&r.passive!==!1,$e=xs(c,En),Kn=xs(c,zt),Ni=$e(),Gi=Kn(),_t=~u.indexOf("touch")&&!~u.indexOf("pointer")&&Wi[0]==="pointerdown",Fi=kl(c),tt=c.ownerDocument||as,rn=[0,0,0],pn=[0,0,0],mn=0,Mi=function(){return mn=Sl()},mt=function(ge,Oe){return(W.event=ge)&&w&&c3(ge.target,w)||Oe&&_t&&ge.pointerType!=="touch"||te&&te(ge,Oe)},ws=function(){W._vx.reset(),W._vy.reset(),wt.pause(),y&&y(W)},di=function(){var ge=W.deltaX=wv(rn),Oe=W.deltaY=wv(pn),ee=Math.abs(ge)>=o,Se=Math.abs(Oe)>=o;J&&(ee||Se)&&J(W,ge,Oe,rn,pn),ee&&(L&&W.deltaX>0&&L(W),O&&W.deltaX<0&&O(W),H&&H(W),Y&&W.deltaX<0!=nn<0&&Y(W),nn=W.deltaX,rn[0]=rn[1]=rn[2]=0),Se&&(I&&W.deltaY>0&&I(W),R&&W.deltaY<0&&R(W),z&&z(W),he&&W.deltaY<0!=Xn<0&&he(W),Xn=W.deltaY,pn[0]=pn[1]=pn[2]=0),(Le||Ot)&&(ce&&ce(W),Ot&&(k&&Ot===1&&k(W),j&&j(W),Ot=0),Le=!1),Gt&&!(Gt=!1)&&Pe&&Pe(W),et&&(M(W),et=!1),pt=0},Dr=function(ge,Oe,ee){rn[ee]+=ge,pn[ee]+=Oe,W._vx.update(ge),W._vy.update(Oe),p?pt||(pt=requestAnimationFrame(di)):di()},qi=function(ge,Oe){Ce&&!tn&&(W.axis=tn=Math.abs(ge)>Math.abs(Oe)?"x":"y",Gt=!0),tn!=="y"&&(rn[2]+=ge,W._vx.update(ge,!0)),tn!=="x"&&(pn[2]+=Oe,W._vy.update(Oe,!0)),p?pt||(pt=requestAnimationFrame(di)):di()},hi=function(ge){if(!mt(ge,1)){ge=tl(ge,m);var Oe=ge.clientX,ee=ge.clientY,Se=Oe-W.x,me=ee-W.y,ke=W.isDragging;W.x=Oe,W.y=ee,(ke||(Se||me)&&(Math.abs(W.startX-Oe)>=l||Math.abs(W.startY-ee)>=l))&&(Ot||(Ot=ke?2:1),ke||(W.isDragging=!0),qi(Se,me))}},Di=W.onPress=function(Te){mt(Te,1)||Te&&Te.button||(W.axis=tn=null,wt.pause(),W.isPressed=!0,Te=tl(Te),nn=Xn=0,W.startX=W.x=Te.clientX,W.startY=W.y=Te.clientY,W._vx.reset(),W._vy.reset(),_n(U?c:tt,Wi[1],hi,Pn,!0),W.deltaX=W.deltaY=0,N&&N(W))},je=W.onRelease=function(Te){if(!mt(Te,1)){wn(U?c:tt,Wi[1],hi,!0);var ge=!isNaN(W.y-W.startY),Oe=W.isDragging,ee=Oe&&(Math.abs(W.x-W.startX)>3||Math.abs(W.y-W.startY)>3),Se=tl(Te);!ee&&ge&&(W._vx.reset(),W._vy.reset(),m&&be&&Jt.delayedCall(.08,function(){if(Sl()-mn>300&&!Te.defaultPrevented){if(Te.target.click)Te.target.click();else if(tt.createEvent){var me=tt.createEvent("MouseEvents");me.initMouseEvent("click",!0,!0,Vn,1,Se.screenX,Se.screenY,Se.clientX,Se.clientY,!1,!1,!1,!1,0,null),Te.target.dispatchEvent(me)}}})),W.isDragging=W.isGesturing=W.isPressed=!1,y&&Oe&&!U&&wt.restart(!0),Ot&&di(),C&&Oe&&C(W),P&&P(W,ee)}},Ri=function(ge){return ge.touches&&ge.touches.length>1&&(W.isGesturing=!0)&&Q(ge,W.isDragging)},It=function(){return(W.isGesturing=!1)||T(W)},Vt=function(ge){if(!mt(ge)){var Oe=$e(),ee=Kn();Dr((Oe-Ni)*we,(ee-Gi)*we,1),Ni=Oe,Gi=ee,y&&wt.restart(!0)}},jn=function(ge){if(!mt(ge)){ge=tl(ge,m),M&&(et=!0);var Oe=(ge.deltaMode===1?d:ge.deltaMode===2?Vn.innerHeight:1)*S;Dr(ge.deltaX*Oe,ge.deltaY*Oe,0),y&&!U&&wt.restart(!0)}},Qi=function(ge){if(!mt(ge)){var Oe=ge.clientX,ee=ge.clientY,Se=Oe-W.x,me=ee-W.y;W.x=Oe,W.y=ee,Le=!0,y&&wt.restart(!0),(Se||me)&&qi(Se,me)}},pr=function(ge){W.event=ge,se(W)},pi=function(ge){W.event=ge,pe(W)},Rr=function(ge){return mt(ge)||tl(ge,m)&&fe(W)};wt=W._dc=Jt.delayedCall(v||.25,ws).pause(),W.deltaX=W.deltaY=0,W._vx=jp(0,50,!0),W._vy=jp(0,50,!0),W.scrollX=$e,W.scrollY=Kn,W.isDragging=W.isGesturing=W.isPressed=!1,N_(this),W.enable=function(Te){return W.isEnabled||(_n(Fi?tt:c,"scroll",Pp),u.indexOf("scroll")>=0&&_n(Fi?tt:c,"scroll",Vt,Pn,_e),u.indexOf("wheel")>=0&&_n(c,"wheel",jn,Pn,_e),(u.indexOf("touch")>=0&&P_||u.indexOf("pointer")>=0)&&(_n(c,Wi[0],Di,Pn,_e),_n(tt,Wi[2],je),_n(tt,Wi[3],je),be&&_n(c,"click",Mi,!0,!0),fe&&_n(c,"click",Rr),Q&&_n(tt,"gesturestart",Ri),T&&_n(tt,"gestureend",It),se&&_n(c,Bs+"enter",pr),pe&&_n(c,Bs+"leave",pi),ce&&_n(c,Bs+"move",Qi)),W.isEnabled=!0,W.isDragging=W.isGesturing=W.isPressed=Le=Ot=!1,W._vx.reset(),W._vy.reset(),Ni=$e(),Gi=Kn(),Te&&Te.type&&Di(Te),$&&$(W)),W},W.disable=function(){W.isEnabled&&(qo.filter(function(Te){return Te!==W&&kl(Te.target)}).length||wn(Fi?tt:c,"scroll",Pp),W.isPressed&&(W._vx.reset(),W._vy.reset(),wn(U?c:tt,Wi[1],hi,!0)),wn(Fi?tt:c,"scroll",Vt,_e),wn(c,"wheel",jn,_e),wn(c,Wi[0],Di,_e),wn(tt,Wi[2],je),wn(tt,Wi[3],je),wn(c,"click",Mi,!0),wn(c,"click",Rr),wn(tt,"gesturestart",Ri),wn(tt,"gestureend",It),wn(c,Bs+"enter",pr),wn(c,Bs+"leave",pi),wn(c,Bs+"move",Qi),W.isEnabled=W.isPressed=W.isDragging=!1,ve&&ve(W))},W.kill=W.revert=function(){W.disable();var Te=qo.indexOf(W);Te>=0&&qo.splice(Te,1),Pr===W&&(Pr=0)},qo.push(W),U&&kl(c)&&(Pr=W),W.enable(b)},l3(i,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),i})();Et.version="3.15.1";Et.create=function(i){return new Et(i)};Et.register=R_;Et.getAll=function(){return qo.slice()};Et.getById=function(i){return qo.filter(function(e){return e.vars.id===i})[0]};F_()&&Jt.registerPlugin(Et);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var oe,Ho,De,Xe,ri,Ue,Rm,of,Wl,El,ul,dc,un,wf,Np,Sn,_v,bv,Wo,L_,Ah,A_,bn,Fp,z_,O_,ns,Mp,Lm,na,Am,ds,Dp,zh,hc=1,cn=Date.now,Oh=cn(),Pi=0,cl=0,Sv=function(e,n,r){var o=ni(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return r["_"+n+"Clamp"]=o,o?e.substr(6,e.length-7):e},kv=function(e,n){return n&&(!ni(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},f3=function i(){return cl&&requestAnimationFrame(i)},Ev=function(){return wf=1},Tv=function(){return wf=0},or=function(e){return e},fl=function(e){return Math.round(e*1e5)/1e5||0},I_=function(){return typeof window<"u"},V_=function(){return oe||I_()&&(oe=window.gsap)&&oe.registerPlugin&&oe},io=function(e){return!!~Rm.indexOf(e)},B_=function(e){return(e==="Height"?Am:De["inner"+e])||ri["client"+e]||Ue["client"+e]},H_=function(e){return fs(e,"getBoundingClientRect")||(io(e)?function(){return zc.width=De.innerWidth,zc.height=Am,zc}:function(){return Cr(e)})},d3=function(e,n,r){var o=r.d,l=r.d2,u=r.a;return(u=fs(e,"getBoundingClientRect"))?function(){return u()[o]}:function(){return(n?B_(l):e["client"+l])||0}},h3=function(e,n){return!n||~dr.indexOf(e)?H_(e):function(){return zc}},cr=function(e,n){var r=n.s,o=n.d2,l=n.d,u=n.a;return Math.max(0,(r="scroll"+o)&&(u=fs(e,r))?u()-H_(e)()[l]:io(e)?(ri[r]||Ue[r])-B_(o):e[r]-e["offset"+o])},pc=function(e,n){for(var r=0;r<Wo.length;r+=3)(!n||~n.indexOf(Wo[r+1]))&&e(Wo[r],Wo[r+1],Wo[r+2])},ni=function(e){return typeof e=="string"},dn=function(e){return typeof e=="function"},dl=function(e){return typeof e=="number"},Hs=function(e){return typeof e=="object"},nl=function(e,n,r){return e&&e.progress(n?0:1)&&r&&e.pause()},Oo=function(e,n,r){if(e.enabled){var o=e._ctx?e._ctx.add(function(){return n(e,r)}):n(e,r);o&&o.totalTime&&(e.callbackAnimation=o)}},Io=Math.abs,W_="left",U_="top",zm="right",Om="bottom",eo="width",to="height",Tl="Right",Cl="Left",Pl="Top",jl="Bottom",jt="padding",bi="margin",ha="Width",Im="Height",Lt="px",Si=function(e){return De.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},p3=function(e){var n=Si(e).position;e.style.position=n==="absolute"||n==="fixed"?n:"relative"},Cv=function(e,n){for(var r in n)r in e||(e[r]=n[r]);return e},Cr=function(e,n){var r=n&&Si(e)[Np]!=="matrix(1, 0, 0, 1, 0, 0)"&&oe.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),o=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return r&&r.progress(0).kill(),o},af=function(e,n){var r=n.d2;return e["offset"+r]||e["client"+r]||0},$_=function(e){var n=[],r=e.labels,o=e.duration(),l;for(l in r)n.push(r[l]/o);return n},m3=function(e){return function(n){return oe.utils.snap($_(e),n)}},Vm=function(e){var n=oe.utils.snap(e),r=Array.isArray(e)&&e.slice(0).sort(function(o,l){return o-l});return r?function(o,l,u){u===void 0&&(u=.001);var c;if(!l)return n(o);if(l>0){for(o-=u,c=0;c<r.length;c++)if(r[c]>=o)return r[c];return r[c-1]}else for(c=r.length,o+=u;c--;)if(r[c]<=o)return r[c];return r[0]}:function(o,l,u){u===void 0&&(u=.001);var c=n(o);return!l||Math.abs(c-o)<u||c-o<0==l<0?c:n(l<0?o-e:o+e)}},g3=function(e){return function(n,r){return Vm($_(e))(n,r.direction)}},mc=function(e,n,r,o){return r.split(",").forEach(function(l){return e(n,l,o)})},Yt=function(e,n,r,o,l){return e.addEventListener(n,r,{passive:!o,capture:!!l})},$t=function(e,n,r,o){return e.removeEventListener(n,r,!!o)},gc=function(e,n,r){r=r&&r.wheelHandler,r&&(e(n,"wheel",r),e(n,"touchmove",r))},Pv={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},xc={toggleActions:"play",anticipatePin:0},lf={top:0,left:0,center:.5,bottom:1,right:1},Dc=function(e,n){if(ni(e)){var r=e.indexOf("="),o=~r?+(e.charAt(r-1)+1)*parseFloat(e.substr(r+1)):0;~r&&(e.indexOf("%")>r&&(o*=n/100),e=e.substr(0,r-1)),e=o+(e in lf?lf[e]*n:~e.indexOf("%")?parseFloat(e)*n/100:parseFloat(e)||0)}return e},yc=function(e,n,r,o,l,u,c,d){var p=l.startColor,m=l.endColor,y=l.fontSize,v=l.indent,w=l.fontWeight,S=Xe.createElement("div"),b=io(r)||fs(r,"pinType")==="fixed",k=e.indexOf("scroller")!==-1,C=b?Ue:r.tagName==="IFRAME"?r.contentDocument.body:r,j=e.indexOf("start")!==-1,N=j?p:m,P="border-color:"+N+";font-size:"+y+";color:"+N+";font-weight:"+w+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return P+="position:"+((k||d)&&b?"fixed;":"absolute;"),(k||d||!b)&&(P+=(o===zt?zm:Om)+":"+(u+parseFloat(v))+"px;"),c&&(P+="box-sizing:border-box;text-align:left;width:"+c.offsetWidth+"px;"),S._isStart=j,S.setAttribute("class","gsap-marker-"+e+(n?" marker-"+n:"")),S.style.cssText=P,S.innerText=n||n===0?e+"-"+n:e,C.children[0]?C.insertBefore(S,C.children[0]):C.appendChild(S),S._offset=S["offset"+o.op.d2],Rc(S,0,o,j),S},Rc=function(e,n,r,o){var l={display:"block"},u=r[o?"os2":"p2"],c=r[o?"p2":"os2"];e._isFlipped=o,l[r.a+"Percent"]=o?-100:0,l[r.a]=o?"1px":0,l["border"+u+ha]=1,l["border"+c+ha]=0,l[r.p]=n+"px",oe.set(e,l)},Me=[],Rp={},Ul,jv=function(){return cn()-Pi>34&&(Ul||(Ul=requestAnimationFrame(jr)))},Vo=function(){(!bn||!bn.isPressed||bn.startX>Ue.clientWidth)&&(Re.cache++,bn?Ul||(Ul=requestAnimationFrame(jr)):jr(),Pi||so("scrollStart"),Pi=cn())},Ih=function(){O_=De.innerWidth,z_=De.innerHeight},hl=function(e){Re.cache++,(e===!0||!un&&!A_&&!Xe.fullscreenElement&&!Xe.webkitFullscreenElement&&(!Fp||O_!==De.innerWidth||Math.abs(De.innerHeight-z_)>De.innerHeight*.25))&&of.restart(!0)},ro={},x3=[],Y_=function i(){return $t(Ne,"scrollEnd",i)||Xs(!0)},so=function(e){return ro[e]&&ro[e].map(function(n){return n()})||x3},ti=[],X_=function(e){for(var n=0;n<ti.length;n+=5)(!e||ti[n+4]&&ti[n+4].query===e)&&(ti[n].style.cssText=ti[n+1],ti[n].getBBox&&ti[n].setAttribute("transform",ti[n+2]||""),ti[n+3].uncache=1)},K_=function(){Re.cache++,Re.forEach(function(e){return dn(e)&&(e.rec=e())})},Bm=function(e,n){var r;for(Sn=0;Sn<Me.length;Sn++)r=Me[Sn],r&&(!n||r._ctx===n)&&(e?r.kill(1):r.revert(!0,!0));ds=!0,n&&X_(n),n||so("revert")},G_=function(e,n){Re.cache++,(n||!kn)&&Re.forEach(function(r){return dn(r)&&r.cacheID++&&(r.rec=0)}),ni(e)&&(Lm=e,De.history.scrollRestoration!==e&&(De.history.scrollRestoration=e))},kn,no=0,Nv,y3=function(){if(Nv!==no){var e=Nv=no;requestAnimationFrame(function(){return e===no&&Xs(!0)})}},q_=function(){Ue.appendChild(na),Am=!bn&&na.offsetHeight||De.innerHeight,Ue.removeChild(na)},Fv=function(e){return Wl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(n){return n.style.display=e?"none":"block"})},Xs=function(e,n){if(ri=Xe.documentElement,Ue=Xe.body,Rm=[De,Xe,ri,Ue],Pi&&!e&&!ds){Yt(Ne,"scrollEnd",Y_);return}q_(),kn=Ne.isRefreshing=!0,ds||K_();var r=so("refreshInit");L_&&Ne.sort(),n||Bm(),Re.forEach(function(o){dn(o)&&(o.smooth&&(o.target.style.scrollBehavior="auto"),o(0))}),Me.slice(0).forEach(function(o){return o.refresh()}),ds=!1,Me.forEach(function(o){if(o._subPinOffset&&o.pin){var l=o.vars.horizontal?"offsetWidth":"offsetHeight",u=o.pin[l];o.revert(!0,1),o.adjustPinSpacing(o.pin[l]-u),o.refresh()}}),Dp=1,Fv(!0),Me.forEach(function(o){var l=cr(o.scroller,o._dir),u=o.vars.end==="max"||o._endClamp&&o.end>l,c=o._startClamp&&o.start>=l;(u||c)&&o.setPositions(c?l-1:o.start,u?Math.max(c?l:o.start+1,l):o.end,!0)}),Fv(!1),Dp=0,r.forEach(function(o){return o&&o.render&&o.render(-1)}),Re.forEach(function(o){dn(o)&&(o.smooth&&requestAnimationFrame(function(){return o.target.style.scrollBehavior="smooth"}),o.rec&&o(o.rec))}),G_(Lm,1),of.pause(),no++,kn=2,jr(2),Me.forEach(function(o){return dn(o.vars.onRefresh)&&o.vars.onRefresh(o)}),kn=Ne.isRefreshing=!1,so("refresh")},Lp=0,Lc=1,Nl,jr=function(e){if(e===2||!kn&&!ds){Ne.isUpdating=!0,Nl&&Nl.update(0);var n=Me.length,r=cn(),o=r-Oh>=50,l=n&&Me[0].scroll();if(Lc=Lp>l?-1:1,kn||(Lp=l),o&&(Pi&&!wf&&r-Pi>200&&(Pi=0,so("scrollEnd")),ul=Oh,Oh=r),Lc<0){for(Sn=n;Sn-- >0;)Me[Sn]&&Me[Sn].update(0,o);Lc=1}else for(Sn=0;Sn<n;Sn++)Me[Sn]&&Me[Sn].update(0,o);Ne.isUpdating=!1}Ul=0},Ap=[W_,U_,Om,zm,bi+jl,bi+Tl,bi+Pl,bi+Cl,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Ac=Ap.concat([eo,to,"boxSizing","max"+ha,"max"+Im,"position",bi,jt,jt+Pl,jt+Tl,jt+jl,jt+Cl]),v3=function(e,n,r){ia(r);var o=e._gsap;if(o.spacerIsNative)ia(o.spacerState);else if(e._gsap.swappedIn){var l=n.parentNode;l&&(l.insertBefore(e,n),l.removeChild(n))}e._gsap.swappedIn=!1},Vh=function(e,n,r,o){if(!e._gsap.swappedIn){for(var l=Ap.length,u=n.style,c=e.style,d;l--;)d=Ap[l],u[d]=r[d];u.position=r.position==="absolute"?"absolute":"relative",r.display==="inline"&&(u.display="inline-block"),c[Om]=c[zm]="auto",u.flexBasis=r.flexBasis||"auto",u.overflow="visible",u.boxSizing="border-box",u[eo]=af(e,En)+Lt,u[to]=af(e,zt)+Lt,u[jt]=c[bi]=c[U_]=c[W_]="0",ia(o),c[eo]=c["max"+ha]=r[eo],c[to]=c["max"+Im]=r[to],c[jt]=r[jt],e.parentNode!==n&&(e.parentNode.insertBefore(n,e),n.appendChild(e)),e._gsap.swappedIn=!0}},w3=/([A-Z])/g,ia=function(e){if(e){var n=e.t.style,r=e.length,o=0,l,u;for((e.t._gsap||oe.core.getCache(e.t)).uncache=1;o<r;o+=2)u=e[o+1],l=e[o],u?n[l]=u:n[l]&&n.removeProperty(l.replace(w3,"-$1").toLowerCase())}},vc=function(e){for(var n=Ac.length,r=e.style,o=[],l=0;l<n;l++)o.push(Ac[l],r[Ac[l]]);return o.t=e,o},_3=function(e,n,r){for(var o=[],l=e.length,u=r?8:0,c;u<l;u+=2)c=e[u],o.push(c,c in n?n[c]:e[u+1]);return o.t=e.t,o},zc={left:0,top:0},Mv=function(e,n,r,o,l,u,c,d,p,m,y,v,w,S){dn(e)&&(e=e(d)),ni(e)&&e.substr(0,3)==="max"&&(e=v+(e.charAt(4)==="="?Dc("0"+e.substr(3),r):0));var b=w?w.time():0,k,C,j;if(w&&w.seek(0),isNaN(e)||(e=+e),dl(e))w&&(e=oe.utils.mapRange(w.scrollTrigger.start,w.scrollTrigger.end,0,v,e)),c&&Rc(c,r,o,!0);else{dn(n)&&(n=n(d));var N=(e||"0").split(" "),P,L,O,R;j=On(n,d)||Ue,P=Cr(j)||{},(!P||!P.left&&!P.top)&&Si(j).display==="none"&&(R=j.style.display,j.style.display="block",P=Cr(j),R?j.style.display=R:j.style.removeProperty("display")),L=Dc(N[0],P[o.d]),O=Dc(N[1]||"0",r),e=P[o.p]-p[o.p]-m+L+l-O,c&&Rc(c,O,o,r-O<20||c._isStart&&O>20),r-=r-O}if(S&&(d[S]=e||-.001,e<0&&(e=0)),u){var I=e+r,H=u._isStart;k="scroll"+o.d2,Rc(u,I,o,H&&I>20||!H&&(y?Math.max(Ue[k],ri[k]):u.parentNode[k])<=I+1),y&&(p=Cr(c),y&&(u.style[o.op.p]=p[o.op.p]-o.op.m-u._offset+Lt))}return w&&j&&(k=Cr(j),w.seek(v),C=Cr(j),w._caScrollDist=k[o.p]-C[o.p],e=e/w._caScrollDist*v),w&&w.seek(b),w?e:Math.round(e)},b3=/(webkit|moz|length|cssText|inset)/i,Dv=function(e,n,r,o){if(e.parentNode!==n){var l=e.style,u,c;if(n===Ue){e._stOrig=l.cssText,c=Si(e);for(u in c)!+u&&!b3.test(u)&&c[u]&&typeof l[u]=="string"&&u!=="0"&&(l[u]=c[u]);l.top=r,l.left=o}else l.cssText=e._stOrig;oe.core.getCache(e).uncache=1,n.appendChild(e)}},Q_=function(e,n,r){var o=n,l=o;return function(u){var c=Math.round(e());return c!==o&&c!==l&&Math.abs(c-o)>3&&Math.abs(c-l)>3&&(u=c,r&&r()),l=o,o=Math.round(u),o}},wc=function(e,n,r){var o={};o[n.p]="+="+r,oe.set(e,o)},Rv=function(e,n){var r=xs(e,n),o="_scroll"+n.p2,l=function u(c,d,p,m,y){var v=u.tween,w=d.onComplete,S={};p=p||r();var b=Q_(r,p,function(){v.kill(),u.tween=0});return y=m&&y||0,m=m||c-p,v&&v.kill(),d[o]=c,d.inherit=!1,d.modifiers=S,S[o]=function(){return b(p+m*v.ratio+y*v.ratio*v.ratio)},d.onUpdate=function(){Re.cache++,u.tween&&jr()},d.onComplete=function(){u.tween=0,w&&w.call(v)},v=u.tween=oe.to(e,d),v};return e[o]=r,r.wheelHandler=function(){return l.tween&&l.tween.kill()&&(l.tween=0)},Yt(e,"wheel",r.wheelHandler),Ne.isTouch&&Yt(e,"touchmove",r.wheelHandler),l},Ne=(function(){function i(n,r){Ho||i.register(oe)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Mp(this),this.init(n,r)}var e=i.prototype;return e.init=function(r,o){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!cl){this.update=this.refresh=this.kill=or;return}r=Cv(ni(r)||dl(r)||r.nodeType?{trigger:r}:r,xc);var l=r,u=l.onUpdate,c=l.toggleClass,d=l.id,p=l.onToggle,m=l.onRefresh,y=l.scrub,v=l.trigger,w=l.pin,S=l.pinSpacing,b=l.invalidateOnRefresh,k=l.anticipatePin,C=l.onScrubComplete,j=l.onSnapComplete,N=l.once,P=l.snap,L=l.pinReparent,O=l.pinSpacer,R=l.containerAnimation,I=l.fastScrollEnd,H=l.preventOverlaps,z=r.horizontal||r.containerAnimation&&r.horizontal!==!1?En:zt,J=!y&&y!==0,Y=On(r.scroller||De),he=oe.core.getCache(Y),se=io(Y),pe=("pinType"in r?r.pinType:fs(Y,"pinType")||se&&"fixed")==="fixed",ce=[r.onEnter,r.onLeave,r.onEnterBack,r.onLeaveBack],te=J&&r.toggleActions.split(" "),U="markers"in r?r.markers:xc.markers,Q=se?0:parseFloat(Si(Y)["border"+z.p2+ha])||0,T=this,M=r.onRefreshInit&&function(){return r.onRefreshInit(T)},$=d3(Y,se,z),ve=h3(Y,se),fe=0,we=0,_e=0,be=xs(Y,z),Ce,Pe,pt,wt,Ot,Le,et,Gt,tn,W,nn,Xn,Pn,$e,Kn,Ni,Gi,_t,Fi,tt,rn,pn,mn,Mi,mt,ws,di,Dr,qi,hi,Di,je,Ri,It,Vt,jn,Qi,pr,pi;if(T._startClamp=T._endClamp=!1,T._dir=z,k*=45,T.scroller=Y,T.scroll=R?R.time.bind(R):be,wt=be(),ds&&be.rec==null&&(be.rec=wt),T.vars=r,o=o||r.animation,"refreshPriority"in r&&(L_=1,r.refreshPriority===-9999&&(Nl=T)),he.tweenScroll=he.tweenScroll||{top:Rv(Y,zt),left:Rv(Y,En)},T.tweenTo=Ce=he.tweenScroll[z.p],T.scrubDuration=function(ee){Ri=dl(ee)&&ee,Ri?je?je.duration(ee):je=oe.to(o,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Ri,paused:!0,onComplete:function(){return C&&C(T)}}):(je&&je.progress(1).kill(),je=0)},o&&(o.vars.lazy=!1,o._initted&&!T.isReverted||o.vars.immediateRender!==!1&&r.immediateRender!==!1&&o.duration()&&o.render(0,!0,!0),T.animation=o.pause(),o.scrollTrigger=T,T.scrubDuration(y),hi=0,d||(d=o.vars.id)),P&&((!Hs(P)||P.push)&&(P={snapTo:P}),"scrollBehavior"in Ue.style&&oe.set(se?[Ue,ri]:Y,{scrollBehavior:"auto"}),Re.forEach(function(ee){return dn(ee)&&ee.target===(se?Xe.scrollingElement||ri:Y)&&(ee.smooth=!1)}),pt=dn(P.snapTo)?P.snapTo:P.snapTo==="labels"?m3(o):P.snapTo==="labelsDirectional"?g3(o):P.directional!==!1?function(ee,Se){return Vm(P.snapTo)(ee,cn()-we<500?0:Se.direction)}:oe.utils.snap(P.snapTo),It=P.duration||{min:.1,max:2},It=Hs(It)?El(It.min,It.max):El(It,It),Vt=oe.delayedCall(P.delay||Ri/2||.1,function(){var ee=be(),Se=cn()-we<500,me=Ce.tween;if((Se||Math.abs(T.getVelocity())<10)&&!me&&!wf&&fe!==ee){var ke=(ee-Le)/$e,lt=o&&!J?o.totalProgress():ke,Fe=Se?0:(lt-Di)/(cn()-ul)*1e3||0,nt=oe.utils.clamp(-ke,1-ke,Io(Fe/2)*Fe/.185),Bt=ke+(P.inertia===!1?0:nt),st,Qe,Ie=P,Nn=Ie.onStart,Ze=Ie.onInterrupt,gn=Ie.onComplete;if(st=pt(Bt,T),dl(st)||(st=Bt),Qe=Math.max(0,Math.round(Le+st*$e)),ee<=et&&ee>=Le&&Qe!==ee){if(me&&!me._initted&&me.data<=Io(Qe-ee))return;P.inertia===!1&&(nt=st-ke),Ce(Qe,{duration:It(Io(Math.max(Io(Bt-lt),Io(st-lt))*.185/Fe/.05||0)),ease:P.ease||"power3",data:Io(Qe-ee),onInterrupt:function(){return Vt.restart(!0)&&Ze&&Oo(T,Ze)},onComplete:function(){T.update(),fe=be(),o&&!J&&(je?je.resetTo("totalProgress",st,o._tTime/o._tDur):o.progress(st)),hi=Di=o&&!J?o.totalProgress():T.progress,j&&j(T),gn&&Oo(T,gn)}},ee,nt*$e,Qe-ee-nt*$e),Nn&&Oo(T,Nn,Ce.tween)}}else T.isActive&&fe!==ee&&Vt.restart(!0)}).pause()),d&&(Rp[d]=T),v=T.trigger=On(v||w!==!0&&w),pi=v&&v._gsap&&v._gsap.stRevert,pi&&(pi=pi(T)),w=w===!0?v:On(w),ni(c)&&(c={targets:v,className:c}),w&&(S===!1||S===bi||(S=!S&&w.parentNode&&w.parentNode.style&&Si(w.parentNode).display==="flex"?!1:jt),T.pin=w,Pe=oe.core.getCache(w),Pe.spacer?Kn=Pe.pinState:(O&&(O=On(O),O&&!O.nodeType&&(O=O.current||O.nativeElement),Pe.spacerIsNative=!!O,O&&(Pe.spacerState=vc(O))),Pe.spacer=_t=O||Xe.createElement("div"),_t.classList.add("pin-spacer"),d&&_t.classList.add("pin-spacer-"+d),Pe.pinState=Kn=vc(w)),r.force3D!==!1&&oe.set(w,{force3D:!0}),T.spacer=_t=Pe.spacer,qi=Si(w),Mi=qi[S+z.os2],tt=oe.getProperty(w),rn=oe.quickSetter(w,z.a,Lt),Vh(w,_t,qi),Gi=vc(w)),U){Xn=Hs(U)?Cv(U,Pv):Pv,W=yc("scroller-start",d,Y,z,Xn,0),nn=yc("scroller-end",d,Y,z,Xn,0,W),Fi=W["offset"+z.op.d2];var Rr=On(fs(Y,"content")||Y);Gt=this.markerStart=yc("start",d,Rr,z,Xn,Fi,0,R),tn=this.markerEnd=yc("end",d,Rr,z,Xn,Fi,0,R),R&&(pr=oe.quickSetter([Gt,tn],z.a,Lt)),!pe&&!(dr.length&&fs(Y,"fixedMarkers")===!0)&&(p3(se?Ue:Y),oe.set([W,nn],{force3D:!0}),ws=oe.quickSetter(W,z.a,Lt),Dr=oe.quickSetter(nn,z.a,Lt))}if(R){var Te=R.vars.onUpdate,ge=R.vars.onUpdateParams;R.eventCallback("onUpdate",function(){T.update(0,0,1),Te&&Te.apply(R,ge||[])})}if(T.previous=function(){return Me[Me.indexOf(T)-1]},T.next=function(){return Me[Me.indexOf(T)+1]},T.revert=function(ee,Se){if(!Se)return T.kill(!0);var me=ee!==!1||!T.enabled,ke=un;me!==T.isReverted&&(me&&(jn=Math.max(be(),T.scroll.rec||0),_e=T.progress,Qi=o&&o.progress()),Gt&&[Gt,tn,W,nn].forEach(function(lt){return lt.style.display=me?"none":"block"}),me&&(un=T,T.update(me)),w&&(!L||!T.isActive)&&(me?v3(w,_t,Kn):Vh(w,_t,Si(w),mt)),me||T.update(me),un=ke,T.isReverted=me)},T.refresh=function(ee,Se,me,ke){if(!((un||!T.enabled)&&!Se)){if(w&&ee&&Pi){Yt(i,"scrollEnd",Y_);return}!kn&&M&&M(T),un=T,Ce.tween&&!me&&(Ce.tween.kill(),Ce.tween=0),je&&je.pause(),b&&o&&(o.revert({kill:!1}).invalidate(),o.getChildren?o.getChildren(!0,!0,!1).forEach(function(Ji){return Ji.vars.immediateRender&&Ji.render(0,!0,!0)}):o.vars.immediateRender&&o.render(0,!0,!0)),T.isReverted||T.revert(!0,!0),T._subPinOffset=!1;var lt=$(),Fe=ve(),nt=R?R.duration():cr(Y,z),Bt=$e<=.01||!$e,st=0,Qe=ke||0,Ie=Hs(me)?me.end:r.end,Nn=r.endTrigger||v,Ze=Hs(me)?me.start:r.start||(r.start===0||!v?0:w?"0 0":"0 100%"),gn=T.pinnedContainer=r.pinnedContainer&&On(r.pinnedContainer,T),Gn=v&&Math.max(0,Me.indexOf(T))||0,Tt=Gn,Ct,Mt,mr,ao,Ae,bt,Fn,lo,_s,bs,qn,Zi,xn;for(U&&Hs(me)&&(Zi=oe.getProperty(W,z.p),xn=oe.getProperty(nn,z.p));Tt-- >0;)bt=Me[Tt],bt.end||bt.refresh(0,1)||(un=T),Fn=bt.pin,Fn&&(Fn===v||Fn===w||Fn===gn)&&!bt.isReverted&&(bs||(bs=[]),bs.unshift(bt),bt.revert(!0,!0)),bt!==Me[Tt]&&(Gn--,Tt--);for(dn(Ze)&&(Ze=Ze(T)),Ze=Sv(Ze,"start",T),Le=Mv(Ze,v,lt,z,be(),Gt,W,T,Fe,Q,pe,nt,R,T._startClamp&&"_startClamp")||(w?-.001:0),dn(Ie)&&(Ie=Ie(T)),ni(Ie)&&!Ie.indexOf("+=")&&(~Ie.indexOf(" ")?Ie=(ni(Ze)?Ze.split(" ")[0]:"")+Ie:(st=Dc(Ie.substr(2),lt),Ie=ni(Ze)?Ze:(R?oe.utils.mapRange(0,R.duration(),R.scrollTrigger.start,R.scrollTrigger.end,Le):Le)+st,Nn=v)),Ie=Sv(Ie,"end",T),et=Math.max(Le,Mv(Ie||(Nn?"100% 0":nt),Nn,lt,z,be()+st,tn,nn,T,Fe,Q,pe,nt,R,T._endClamp&&"_endClamp"))||-.001,st=0,Tt=Gn;Tt--;)bt=Me[Tt]||{},Fn=bt.pin,Fn&&bt.start-bt._pinPush<=Le&&!R&&bt.end>0&&(Ct=bt.end-(T._startClamp?Math.max(0,bt.start):bt.start),(Fn===v&&bt.start-bt._pinPush<Le||Fn===gn)&&isNaN(Ze)&&(st+=Ct*(1-bt.progress)),Fn===w&&(Qe+=Ct));if(Le+=st,et+=st,T._startClamp&&(T._startClamp+=st),T._endClamp&&!kn&&(T._endClamp=et||-.001,et=Math.min(et,cr(Y,z))),$e=et-Le||(Le-=.01)&&.001,Bt&&(_e=oe.utils.clamp(0,1,oe.utils.normalize(Le,et,jn))),T._pinPush=Qe,Gt&&st&&(Ct={},Ct[z.a]="+="+st,gn&&(Ct[z.p]="-="+be()),oe.set([Gt,tn],Ct)),w&&!(Dp&&T.end>=cr(Y,z)))Ct=Si(w),ao=z===zt,mr=be(),pn=parseFloat(tt(z.a))+Qe,!nt&&et>1&&(qn=(se?Xe.scrollingElement||ri:Y).style,qn={style:qn,value:qn["overflow"+z.a.toUpperCase()]},se&&Si(Ue)["overflow"+z.a.toUpperCase()]!=="scroll"&&(qn.style["overflow"+z.a.toUpperCase()]="scroll")),Vh(w,_t,Ct),Gi=vc(w),Mt=Cr(w,!0),lo=pe&&xs(Y,ao?En:zt)(),S?(mt=[S+z.os2,$e+Qe+Lt],mt.t=_t,Tt=S===jt?af(w,z)+$e+Qe:0,Tt&&(mt.push(z.d,Tt+Lt),_t.style.flexBasis!=="auto"&&(_t.style.flexBasis=Tt+Lt)),ia(mt),gn&&Me.forEach(function(Ji){Ji.pin===gn&&Ji.vars.pinSpacing!==!1&&(Ji._subPinOffset=!0)}),pe&&be(jn)):(Tt=af(w,z),Tt&&_t.style.flexBasis!=="auto"&&(_t.style.flexBasis=Tt+Lt)),pe&&(Ae={top:Mt.top+(ao?mr-Le:lo)+Lt,left:Mt.left+(ao?lo:mr-Le)+Lt,boxSizing:"border-box",position:"fixed"},Ae[eo]=Ae["max"+ha]=Math.ceil(Mt.width)+Lt,Ae[to]=Ae["max"+Im]=Math.ceil(Mt.height)+Lt,Ae[bi]=Ae[bi+Pl]=Ae[bi+Tl]=Ae[bi+jl]=Ae[bi+Cl]="0",Ae[jt]=Ct[jt],Ae[jt+Pl]=Ct[jt+Pl],Ae[jt+Tl]=Ct[jt+Tl],Ae[jt+jl]=Ct[jt+jl],Ae[jt+Cl]=Ct[jt+Cl],Ni=_3(Kn,Ae,L),kn&&be(0)),o?(_s=o._initted,Ah(1),o.render(o.duration(),!0,!0),mn=tt(z.a)-pn+$e+Qe,di=Math.abs($e-mn)>1,pe&&di&&Ni.splice(Ni.length-2,2),o.render(0,!0,!0),_s||o.invalidate(!0),o.parent||o.totalTime(o.totalTime()),Ah(0)):mn=$e,qn&&(qn.value?qn.style["overflow"+z.a.toUpperCase()]=qn.value:qn.style.removeProperty("overflow-"+z.a));else if(v&&be()&&!R)for(Mt=v.parentNode;Mt&&Mt!==Ue;)Mt._pinOffset&&(Le-=Mt._pinOffset,et-=Mt._pinOffset),Mt=Mt.parentNode;bs&&bs.forEach(function(Ji){return Ji.revert(!1,!0)}),T.start=Le,T.end=et,wt=Ot=kn?jn:be(),!R&&!kn&&!ds&&(wt<jn&&be(jn),T.scroll.rec=0),T.revert(!1,!0),we=cn(),Vt&&(fe=-1,Vt.restart(!0)),un=0,o&&J&&(o._initted||Qi)&&o.progress()!==Qi&&o.progress(Qi||0,!0).render(o.time(),!0,!0),(Bt||_e!==T.progress||R||b||o&&!o._initted)&&(o&&!J&&(o._initted||_e||o.vars.immediateRender!==!1)&&o.totalProgress(R&&Le<-.001&&!_e?oe.utils.normalize(Le,et,0):_e,!0),T.progress=Bt||(wt-Le)/$e===_e?0:_e),w&&S&&(_t._pinOffset=Math.round(T.progress*mn)),je&&je.invalidate(),isNaN(Zi)||(Zi-=oe.getProperty(W,z.p),xn-=oe.getProperty(nn,z.p),wc(W,z,Zi),wc(Gt,z,Zi-(ke||0)),wc(nn,z,xn),wc(tn,z,xn-(ke||0))),Bt&&!kn&&T.update(),m&&!kn&&!Pn&&(Pn=!0,m(T),Pn=!1)}},T.getVelocity=function(){return(be()-Ot)/(cn()-ul)*1e3||0},T.endAnimation=function(){nl(T.callbackAnimation),o&&(je?je.progress(1):o.paused()?J||nl(o,T.direction<0,1):nl(o,o.reversed()))},T.labelToScroll=function(ee){return o&&o.labels&&(Le||T.refresh()||Le)+o.labels[ee]/o.duration()*$e||0},T.getTrailing=function(ee){var Se=Me.indexOf(T),me=T.direction>0?Me.slice(0,Se).reverse():Me.slice(Se+1);return(ni(ee)?me.filter(function(ke){return ke.vars.preventOverlaps===ee}):me).filter(function(ke){return T.direction>0?ke.end<=Le:ke.start>=et})},T.update=function(ee,Se,me){if(!(R&&!me&&!ee)){var ke=kn===!0?jn:T.scroll(),lt=ee?0:(ke-Le)/$e,Fe=lt<0?0:lt>1?1:lt||0,nt=T.progress,Bt,st,Qe,Ie,Nn,Ze,gn,Gn;if(Se&&(Ot=wt,wt=R?be():ke,P&&(Di=hi,hi=o&&!J?o.totalProgress():Fe)),k&&w&&!un&&!hc&&Pi&&(!Fe&&Le<ke+(ke-Ot)/(cn()-ul)*k?Fe=1e-4:Fe===1&&et>ke+(ke-Ot)/(cn()-ul)*k&&(Fe=.9999)),Fe!==nt&&T.enabled){if(Bt=T.isActive=!!Fe&&Fe<1,st=!!nt&&nt<1,Ze=Bt!==st,Nn=Ze||!!Fe!=!!nt,T.direction=Fe>nt?1:-1,T.progress=Fe,Nn&&!un&&(Qe=Fe&&!nt?0:Fe===1?1:nt===1?2:3,J&&(Ie=!Ze&&te[Qe+1]!=="none"&&te[Qe+1]||te[Qe],Gn=o&&(Ie==="complete"||Ie==="reset"||Ie in o))),H&&(Ze||Gn)&&(Gn||y||!o)&&(dn(H)?H(T):T.getTrailing(H).forEach(function(mr){return mr.endAnimation()})),J||(je&&!un&&!hc?(je._dp._time-je._start!==je._time&&je.render(je._dp._time-je._start),je.resetTo?je.resetTo("totalProgress",Fe,o._tTime/o._tDur):(je.vars.totalProgress=Fe,je.invalidate().restart())):o&&o.totalProgress(Fe,!!(un&&(we||ee)))),w){if(ee&&S&&(_t.style[S+z.os2]=Mi),!pe)rn(fl(pn+mn*Fe));else if(Nn){if(gn=!ee&&Fe>nt&&et+1>ke&&ke+1>=cr(Y,z),L)if(!ee&&(Bt||gn)){var Tt=Cr(w,!0),Ct=ke-Le;Dv(w,Ue,Tt.top+(z===zt?Ct:0)+Lt,Tt.left+(z===zt?0:Ct)+Lt)}else Dv(w,_t);ia(Bt||gn?Ni:Gi),di&&Fe<1&&Bt||rn(pn+(Fe===1&&!gn?mn:0))}}P&&!Ce.tween&&!un&&!hc&&Vt.restart(!0),c&&(Ze||N&&Fe&&(Fe<1||!zh))&&Wl(c.targets).forEach(function(mr){return mr.classList[Bt||N?"add":"remove"](c.className)}),u&&!J&&!ee&&u(T),Nn&&!un?(J&&(Gn&&(Ie==="complete"?o.pause().totalProgress(1):Ie==="reset"?o.restart(!0).pause():Ie==="restart"?o.restart(!0):o[Ie]()),u&&u(T)),(Ze||!zh)&&(p&&Ze&&Oo(T,p),ce[Qe]&&Oo(T,ce[Qe]),N&&(Fe===1?T.kill(!1,1):ce[Qe]=0),Ze||(Qe=Fe===1?1:3,ce[Qe]&&Oo(T,ce[Qe]))),I&&!Bt&&Math.abs(T.getVelocity())>(dl(I)?I:2500)&&(nl(T.callbackAnimation),je?je.progress(1):nl(o,Ie==="reverse"?1:!Fe,1))):J&&u&&!un&&u(T)}if(Dr){var Mt=R?ke/R.duration()*(R._caScrollDist||0):ke;ws(Mt+(W._isFlipped?1:0)),Dr(Mt)}pr&&pr(-ke/R.duration()*(R._caScrollDist||0))}},T.enable=function(ee,Se){T.enabled||(T.enabled=!0,Yt(Y,"resize",hl),se||Yt(Y,"scroll",Vo),M&&Yt(i,"refreshInit",M),ee!==!1&&(T.progress=_e=0,wt=Ot=fe=be()),Se!==!1&&T.refresh())},T.getTween=function(ee){return ee&&Ce?Ce.tween:je},T.setPositions=function(ee,Se,me,ke){if(R){var lt=R.scrollTrigger,Fe=R.duration(),nt=lt.end-lt.start;ee=lt.start+nt*ee/Fe,Se=lt.start+nt*Se/Fe}T.refresh(!1,!1,{start:kv(ee,me&&!!T._startClamp),end:kv(Se,me&&!!T._endClamp)},ke),T.update()},T.adjustPinSpacing=function(ee){if(mt&&ee){var Se=mt.indexOf(z.d)+1;mt[Se]=parseFloat(mt[Se])+ee+Lt,mt[1]=parseFloat(mt[1])+ee+Lt,ia(mt)}},T.disable=function(ee,Se){if(ee!==!1&&T.revert(!0,!0),T.enabled&&(T.enabled=T.isActive=!1,Se||je&&je.pause(),jn=0,Pe&&(Pe.uncache=1),M&&$t(i,"refreshInit",M),Vt&&(Vt.pause(),Ce.tween&&Ce.tween.kill()&&(Ce.tween=0)),!se)){for(var me=Me.length;me--;)if(Me[me].scroller===Y&&Me[me]!==T)return;$t(Y,"resize",hl),se||$t(Y,"scroll",Vo)}},T.kill=function(ee,Se){T.disable(ee,Se),je&&!Se&&je.kill(),d&&delete Rp[d];var me=Me.indexOf(T);me>=0&&Me.splice(me,1),me===Sn&&Lc>0&&Sn--,me=0,Me.forEach(function(ke){return ke.scroller===T.scroller&&(me=1)}),me||kn||ds||(T.scroll.rec=0),o&&(o.scrollTrigger=null,ee&&o.revert({kill:!1}),Se||o.kill()),Gt&&[Gt,tn,W,nn].forEach(function(ke){return ke.parentNode&&ke.parentNode.removeChild(ke)}),Nl===T&&(Nl=0),w&&(Pe&&(Pe.uncache=1),me=0,Me.forEach(function(ke){return ke.pin===w&&me++}),me||(Pe.spacer=0)),r.onKill&&r.onKill(T)},Me.push(T),T.enable(!1,!1),pi&&pi(T),o&&o.add&&!$e){var Oe=T.update;T.update=function(){T.update=Oe,Re.cache++,Le||et||T.refresh()},oe.delayedCall(.01,T.update),$e=.01,Le=et=0}else T.refresh();w&&y3()},i.register=function(r){return Ho||(oe=r||V_(),I_()&&window.document&&i.enable(),Ho=cl),Ho},i.defaults=function(r){if(r)for(var o in r)xc[o]=r[o];return xc},i.disable=function(r,o){cl=0,Me.forEach(function(u){return u[o?"kill":"disable"](r)}),$t(De,"wheel",Vo),$t(Xe,"scroll",Vo),clearInterval(dc),$t(Xe,"touchcancel",or),$t(Ue,"touchstart",or),mc($t,Xe,"pointerdown,touchstart,mousedown",Ev),mc($t,Xe,"pointerup,touchend,mouseup",Tv),of.kill(),pc($t);for(var l=0;l<Re.length;l+=3)gc($t,Re[l],Re[l+1]),gc($t,Re[l],Re[l+2])},i.enable=function(){if(De=window,Xe=document,ri=Xe.documentElement,Ue=Xe.body,oe){if(Wl=oe.utils.toArray,El=oe.utils.clamp,Mp=oe.core.context||or,Ah=oe.core.suppressOverwrites||or,Lm=De.history.scrollRestoration||"auto",Lp=De.pageYOffset||0,oe.core.globals("ScrollTrigger",i),Ue){cl=1,na=document.createElement("div"),na.style.height="100vh",na.style.position="absolute",q_(),f3(),Et.register(oe),i.isTouch=Et.isTouch,ns=Et.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Fp=Et.isTouch===1,Yt(De,"wheel",Vo),Rm=[De,Xe,ri,Ue],oe.matchMedia?(i.matchMedia=function(m){var y=oe.matchMedia(),v;for(v in m)y.add(v,m[v]);return y},oe.addEventListener("matchMediaInit",function(){K_(),Bm()}),oe.addEventListener("matchMediaRevert",function(){return X_()}),oe.addEventListener("matchMedia",function(){Xs(0,1),so("matchMedia")}),oe.matchMedia().add("(orientation: portrait)",function(){return Ih(),Ih})):console.warn("Requires GSAP 3.11.0 or later"),Ih(),Yt(Xe,"scroll",Vo);var r=Ue.hasAttribute("style"),o=Ue.style,l=o.borderTopStyle,u=oe.core.Animation.prototype,c,d;for(u.revert||Object.defineProperty(u,"revert",{value:function(){return this.time(-.01,!0)}}),o.borderTopStyle="solid",c=Cr(Ue),zt.m=Math.round(c.top+zt.sc())||0,En.m=Math.round(c.left+En.sc())||0,l?o.borderTopStyle=l:o.removeProperty("border-top-style"),r||(Ue.setAttribute("style",""),Ue.removeAttribute("style")),dc=setInterval(jv,250),oe.delayedCall(.5,function(){return hc=0}),Yt(Xe,"touchcancel",or),Yt(Ue,"touchstart",or),mc(Yt,Xe,"pointerdown,touchstart,mousedown",Ev),mc(Yt,Xe,"pointerup,touchend,mouseup",Tv),Np=oe.utils.checkPrefix("transform"),Ac.push(Np),Ho=cn(),of=oe.delayedCall(.2,Xs).pause(),Wo=[Xe,"visibilitychange",function(){var m=De.innerWidth,y=De.innerHeight;Xe.hidden?(_v=m,bv=y):(_v!==m||bv!==y)&&hl()},Xe,"DOMContentLoaded",Xs,De,"load",Xs,De,"resize",hl],pc(Yt),Me.forEach(function(m){return m.enable(0,1)}),d=0;d<Re.length;d+=3)gc($t,Re[d],Re[d+1]),gc($t,Re[d],Re[d+2])}else if(Xe){var p=function m(){i.enable(),Xe.removeEventListener("DOMContentLoaded",m)};Xe.addEventListener("DOMContentLoaded",p)}}},i.config=function(r){"limitCallbacks"in r&&(zh=!!r.limitCallbacks);var o=r.syncInterval;o&&clearInterval(dc)||(dc=o)&&setInterval(jv,o),"ignoreMobileResize"in r&&(Fp=i.isTouch===1&&r.ignoreMobileResize),"autoRefreshEvents"in r&&(pc($t)||pc(Yt,r.autoRefreshEvents||"none"),A_=(r.autoRefreshEvents+"").indexOf("resize")===-1)},i.scrollerProxy=function(r,o){var l=On(r),u=Re.indexOf(l),c=io(l);~u&&Re.splice(u,c?6:2),o&&(c?dr.unshift(De,o,Ue,o,ri,o):dr.unshift(l,o))},i.clearMatchMedia=function(r){Me.forEach(function(o){return o._ctx&&o._ctx.query===r&&o._ctx.kill(!0,!0)})},i.isInViewport=function(r,o,l){var u=(ni(r)?On(r):r).getBoundingClientRect(),c=u[l?eo:to]*o||0;return l?u.right-c>0&&u.left+c<De.innerWidth:u.bottom-c>0&&u.top+c<De.innerHeight},i.positionInViewport=function(r,o,l){ni(r)&&(r=On(r));var u=r.getBoundingClientRect(),c=u[l?eo:to],d=o==null?c/2:o in lf?lf[o]*c:~o.indexOf("%")?parseFloat(o)*c/100:parseFloat(o)||0;return l?(u.left+d)/De.innerWidth:(u.top+d)/De.innerHeight},i.killAll=function(r){if(Me.slice(0).forEach(function(l){return l.vars.id!=="ScrollSmoother"&&l.kill()}),r!==!0){var o=ro.killAll||[];ro={},o.forEach(function(l){return l()})}},i})();Ne.version="3.15.1";Ne.saveStyles=function(i){return i?Wl(i).forEach(function(e){if(e&&e.style){var n=ti.indexOf(e);n>=0&&ti.splice(n,5),ti.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),oe.core.getCache(e),Mp())}}):ti};Ne.revert=function(i,e){return Bm(!i,e)};Ne.create=function(i,e){return new Ne(i,e)};Ne.refresh=function(i){return i?hl(!0):(Ho||Ne.register())&&Xs(!0)};Ne.update=function(i){return++Re.cache&&jr(i===!0?2:0)};Ne.clearScrollMemory=G_;Ne.maxScroll=function(i,e){return cr(i,e?En:zt)};Ne.getScrollFunc=function(i,e){return xs(On(i),e?En:zt)};Ne.getById=function(i){return Rp[i]};Ne.getAll=function(){return Me.filter(function(i){return i.vars.id!=="ScrollSmoother"})};Ne.isScrolling=function(){return!!Pi};Ne.snapDirectional=Vm;Ne.addEventListener=function(i,e){var n=ro[i]||(ro[i]=[]);~n.indexOf(e)||n.push(e)};Ne.removeEventListener=function(i,e){var n=ro[i],r=n&&n.indexOf(e);r>=0&&n.splice(r,1)};Ne.batch=function(i,e){var n=[],r={},o=e.interval||.016,l=e.batchMax||1e9,u=function(p,m){var y=[],v=[],w=oe.delayedCall(o,function(){m(y,v),y=[],v=[]}).pause();return function(S){y.length||w.restart(!0),y.push(S.trigger),v.push(S),l<=y.length&&w.progress(1)}},c;for(c in e)r[c]=c.substr(0,2)==="on"&&dn(e[c])&&c!=="onRefreshInit"?u(c,e[c]):e[c];return dn(l)&&(l=l(),Yt(Ne,"refresh",function(){return l=e.batchMax()})),Wl(i).forEach(function(d){var p={};for(c in r)p[c]=r[c];p.trigger=d,n.push(Ne.create(p))}),n};var Lv=function(e,n,r,o){return n>o?e(o):n<0&&e(0),r>o?(o-n)/(r-n):r<0?n/(n-r):1},Bh=function i(e,n){n===!0?e.style.removeProperty("touch-action"):e.style.touchAction=n===!0?"auto":n?"pan-"+n+(Et.isTouch?" pinch-zoom":""):"none",e===ri&&i(Ue,n)},_c={auto:1,scroll:1},S3=function(e){var n=e.event,r=e.target,o=e.axis,l=(n.changedTouches?n.changedTouches[0]:n).target,u=l._gsap||oe.core.getCache(l),c=cn(),d;if(!u._isScrollT||c-u._isScrollT>2e3){for(;l&&l!==Ue&&(l.scrollHeight<=l.clientHeight&&l.scrollWidth<=l.clientWidth||!(_c[(d=Si(l)).overflowY]||_c[d.overflowX]));)l=l.parentNode;u._isScroll=l&&l!==r&&!io(l)&&(_c[(d=Si(l)).overflowY]||_c[d.overflowX]),u._isScrollT=c}(u._isScroll||o==="x")&&(n.stopPropagation(),n._gsapAllow=!0)},Z_=function(e,n,r,o){return Et.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:n,onWheel:o=o&&S3,onPress:o,onDrag:o,onScroll:o,onEnable:function(){return r&&Yt(Xe,Et.eventTypes[0],zv,!1,!0)},onDisable:function(){return $t(Xe,Et.eventTypes[0],zv,!0)}})},k3=/(input|label|select|textarea)/i,Av,zv=function(e){var n=k3.test(e.target.tagName);(n||Av)&&(e._gsapAllow=!0,Av=n)},E3=function(e){Hs(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var n=e,r=n.normalizeScrollX,o=n.momentum,l=n.allowNestedScroll,u=n.onRelease,c,d,p=On(e.target)||ri,m=oe.core.globals().ScrollSmoother,y=m&&m.get(),v=ns&&(e.content&&On(e.content)||y&&e.content!==!1&&!y.smooth()&&y.content()),w=xs(p,zt),S=xs(p,En),b=1,k=(Et.isTouch&&De.visualViewport?De.visualViewport.scale*De.visualViewport.width:De.outerWidth)/De.innerWidth,C=0,j=dn(o)?function(){return o(c)}:function(){return o||2.8},N,P,L=Z_(p,e.type,!0,l),O=function(){return P=!1},R=or,I=or,H=function(){d=cr(p,zt),I=El(ns?1:0,d),r&&(R=El(0,cr(p,En))),N=no},z=function(){v._gsap.y=fl(parseFloat(v._gsap.y)+w.offset)+"px",v.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(v._gsap.y)+", 0, 1)",w.offset=w.cacheID=0},J=function(){if(P){requestAnimationFrame(O);var U=fl(c.deltaY/2),Q=I(w.v-U);if(v&&Q!==w.v+w.offset){w.offset=Q-w.v;var T=fl((parseFloat(v&&v._gsap.y)||0)-w.offset);v.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+T+", 0, 1)",v._gsap.y=T+"px",w.cacheID=Re.cache,jr()}return!0}w.offset&&z(),P=!0},Y,he,se,pe,ce=function(){H(),Y.isActive()&&Y.vars.scrollY>d&&(w()>d?Y.progress(1)&&w(d):Y.resetTo("scrollY",d))};return v&&oe.set(v,{y:"+=0"}),e.ignoreCheck=function(te){return ns&&te.type==="touchmove"&&J()||b>1.05&&te.type!=="touchstart"||c.isGesturing||te.touches&&te.touches.length>1},e.onPress=function(){P=!1;var te=b;b=fl((De.visualViewport&&De.visualViewport.scale||1)/k),Y.pause(),te!==b&&Bh(p,b>1.01?!0:r?!1:"x"),he=S(),se=w(),H(),N=no},e.onRelease=e.onGestureStart=function(te,U){if(w.offset&&z(),!U)pe.restart(!0);else{Re.cache++;var Q=j(),T,M;r&&(T=S(),M=T+Q*.05*-te.velocityX/.227,Q*=Lv(S,T,M,cr(p,En)),Y.vars.scrollX=R(M)),T=w(),M=T+Q*.05*-te.velocityY/.227,Q*=Lv(w,T,M,cr(p,zt)),Y.vars.scrollY=I(M),Y.invalidate().duration(Q).play(.01),(ns&&Y.vars.scrollY>=d||T>=d-1)&&oe.to({},{onUpdate:ce,duration:Q})}u&&u(te)},e.onWheel=function(){Y._ts&&Y.pause(),cn()-C>1e3&&(N=0,C=cn())},e.onChange=function(te,U,Q,T,M){if(no!==N&&H(),U&&r&&S(R(T[2]===U?he+(te.startX-te.x):S()+U-T[1])),Q){w.offset&&z();var $=M[2]===Q,ve=$?se+te.startY-te.y:w()+Q-M[1],fe=I(ve);$&&ve!==fe&&(se+=fe-ve),w(fe)}(Q||U)&&jr()},e.onEnable=function(){Bh(p,r?!1:"x"),Ne.addEventListener("refresh",ce),Yt(De,"resize",ce),w.smooth&&(w.target.style.scrollBehavior="auto",w.smooth=S.smooth=!1),L.enable()},e.onDisable=function(){Bh(p,!0),$t(De,"resize",ce),Ne.removeEventListener("refresh",ce),L.kill()},e.lockAxis=e.lockAxis!==!1,c=new Et(e),c.iOS=ns,ns&&!w()&&w(1),ns&&oe.ticker.add(or),pe=c._dc,Y=oe.to(c,{ease:"power4",paused:!0,inherit:!1,scrollX:r?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Q_(w,w(),function(){return Y.pause()})},onUpdate:jr,onComplete:pe.vars.onComplete}),c};Ne.sort=function(i){if(dn(i))return Me.sort(i);var e=De.pageYOffset||0;return Ne.getAll().forEach(function(n){return n._sortY=n.trigger?e+n.trigger.getBoundingClientRect().top:n.start+De.innerHeight}),Me.sort(i||function(n,r){return(n.vars.refreshPriority||0)*-1e6+(n.vars.containerAnimation?1e6:n._sortY)-((r.vars.containerAnimation?1e6:r._sortY)+(r.vars.refreshPriority||0)*-1e6)})};Ne.observe=function(i){return new Et(i)};Ne.normalizeScroll=function(i){if(typeof i>"u")return bn;if(i===!0&&bn)return bn.enable();if(i===!1){bn&&bn.kill(),bn=i;return}var e=i instanceof Et?i:E3(i);return bn&&bn.target===e.target&&bn.kill(),io(e.target)&&(bn=e),e};Ne.core={_getVelocityProp:jp,_inputObserver:Z_,_scrollers:Re,_proxies:dr,bridge:{ss:function(){Pi||so("scrollStart"),Pi=cn()},ref:function(){return un}}};V_()&&oe.registerPlugin(Ne);function T3(){return typeof window>"u"?void 0:window.__lenis}function C3(i=!0){const e=T3();e?e.scrollTo(0,{immediate:i,force:!0}):window.scrollTo({top:0,behavior:"auto"})}function P3(){G.useEffect(()=>{ll.registerPlugin(Ne);const i=window.matchMedia("(prefers-reduced-motion: reduce)");let e=null,n=null;const r=()=>{if(e||i.matches)return;e=new B4({autoRaf:!1,smoothWheel:!0,lerp:.1,anchors:!1});const u=e;window.__lenis=u,window.__kxLenis=u,u.on("scroll",Ne.update),n=c=>u.raf(c*1e3),ll.ticker.add(n),ll.ticker.lagSmoothing(0),Ne.refresh()},o=()=>{n&&ll.ticker.remove(n),n=null,e&&e.destroy(),e=null,delete window.__lenis,delete window.__kxLenis},l=()=>{i.matches?o():r(),Ne.refresh()};return r(),i.addEventListener("change",l),()=>{i.removeEventListener("change",l),o()}},[])}const j3=["#/","#/services","#/about","#/reviews","#/contact"],Ov={"#/services":{kicker:"Services",title:"Plumbing, Heaters",titleDark:"& Repairs.",sub:"Everything on our business card, from waterline repair to backflow installation, plus whole house filtration systems.",image:"./img/hero.webp",position:"86% 80%",doc:"Services"},"#/about":{kicker:"About Cox",title:"Plumbing & Home Repair,",titleDark:"Based In Seneca, SC.",sub:"Cox Plumbing and Home Repair, LLC provides a wide variety of plumbing and home repair services. Reliable and local.",image:"./img/amb-bath.webp",position:"70% 50%",doc:"About"},"#/reviews":{kicker:"Reviews",title:"100% Recommend,",titleDark:"On Facebook.",sub:"Six people have reviewed Cox Plumbing and Home Repair on Facebook, and all six recommend us.",image:"./img/amb-bath.webp",position:"30% 55%",doc:"Reviews"},"#/contact":{kicker:"Contact",title:"Call, Email,",titleDark:"Or Message Us.",sub:"864-710-6211 · coxphr@gmail.com · Seneca, SC. Hours listed as always open.",image:"./img/amb-frost-pipe.webp",position:"50% 50%",doc:"Contact"}};function Iv(){const i=window.location.hash||"#/";return j3.includes(i)?i:"#/"}function N3(){const[i,e]=G.useState(Iv);G.useEffect(()=>{const r=()=>{e(Iv()),C3(!0)};return window.addEventListener("hashchange",r),()=>window.removeEventListener("hashchange",r)},[]),G.useEffect(()=>{const r=i==="#/"?null:Ov[i];document.title=r?`${r.doc} · Cox Plumbing and Home Repair · Seneca, SC`:"Cox Plumbing and Home Repair, LLC · Plumbing & Home Repair · Seneca, SC";const o=window.setTimeout(()=>Ne.refresh(),400);return()=>window.clearTimeout(o)},[i]);const n=i==="#/"?void 0:Ov[i];return x.jsxs("div",{className:"pp-root",children:[x.jsx(v4,{route:i,page:n}),x.jsxs("main",{children:[i==="#/"&&x.jsxs(x.Fragment,{children:[x.jsx(Xy,{}),x.jsx(w4,{}),x.jsx(Ky,{}),x.jsx(kh,{}),x.jsx(Eh,{}),x.jsx(qy,{}),x.jsx(Th,{}),x.jsx(Za,{})]}),i==="#/services"&&x.jsxs(x.Fragment,{children:[x.jsx(Ky,{}),x.jsx(qy,{}),x.jsx(Eh,{}),x.jsx(Za,{})]}),i==="#/about"&&x.jsxs(x.Fragment,{children:[x.jsx(Xy,{}),x.jsx(Eh,{}),x.jsx(kh,{}),x.jsx(Za,{})]}),i==="#/reviews"&&x.jsxs(x.Fragment,{children:[x.jsx(kh,{}),x.jsx(Th,{}),x.jsx(Za,{})]}),i==="#/contact"&&x.jsxs(x.Fragment,{children:[x.jsx(Za,{}),x.jsx(Th,{})]})]},i),x.jsx(P4,{})]})}function F3(){return P3(),x.jsx(BT,{reducedMotion:"user",children:x.jsx(N3,{})})}Kb.createRoot(document.getElementById("root")).render(x.jsx(G.StrictMode,{children:x.jsx(F3,{})}));
