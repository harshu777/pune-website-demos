var he=Object.defineProperty;var pe=(t,e,a)=>e in t?he(t,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[e]=a;var n=(t,e,a)=>pe(t,typeof e!="symbol"?e+"":e,a);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function a(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(o){if(o.ep)return;o.ep=!0;const i=a(o);fetch(o.href,i)}})();var J="1.3.32";function se(t,e,a){return Math.max(t,Math.min(e,a))}function ue(t,e,a){return(1-a)*t+a*e}function me(t,e,a,s){return ue(t,e,1-Math.exp(-a*s))}function Z(t,e){return(t%e+e)%e}const fe=.05;var ge=class{constructor(){n(this,"isRunning",!1);n(this,"value",0);n(this,"from",0);n(this,"to",0);n(this,"currentTime",0);n(this,"lerp");n(this,"duration");n(this,"easing");n(this,"onUpdate")}advance(t){var a;if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=t;const s=se(0,this.currentTime/this.duration,1);e=s>=1;const o=e?1:this.easing(s);this.value=this.from+(this.to-this.from)*o}else this.lerp?(this.value=me(this.value,this.to,this.lerp*60,t),Math.abs(this.to-this.value)<fe&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),(a=this.onUpdate)==null||a.call(this,this.value,e)}stop(){this.isRunning=!1}fromTo(t,e,{lerp:a,duration:s,easing:o,onStart:i,onUpdate:r}){this.from=this.value=t,this.to=e,this.lerp=a,this.duration=s,this.easing=o,this.currentTime=0,this.isRunning=!0,i==null||i(),this.onUpdate=r}};function be(t,e){let a;return function(...s){clearTimeout(a),a=setTimeout(()=>{a=void 0,t.apply(this,s)},e)}}var ve=class{constructor(t,e,{autoResize:a=!0,debounce:s=250}={}){n(this,"wrapper");n(this,"content");n(this,"width",0);n(this,"height",0);n(this,"scrollHeight",0);n(this,"scrollWidth",0);n(this,"debouncedResize");n(this,"wrapperResizeObserver");n(this,"contentResizeObserver");n(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});n(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});n(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=t,this.content=e,a&&(this.debouncedResize=be(this.resize,s),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var t,e;(t=this.wrapperResizeObserver)==null||t.disconnect(),(e=this.contentResizeObserver)==null||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},ae=class{constructor(){n(this,"events",{})}emit(t,...e){var s;const a=this.events[t]||[];for(let o=0,i=a.length;o<i;o++)(s=a[o])==null||s.call(a,...e)}on(t,e){return this.events[t]?this.events[t].push(e):this.events[t]=[e],()=>{var a;this.events[t]=(a=this.events[t])==null?void 0:a.filter(s=>e!==s)}}off(t,e){var a;this.events[t]=(a=this.events[t])==null?void 0:a.filter(s=>e!==s)}destroy(){this.events={}}};const Q=40,ye=.875,ke=new Set(["button","checkbox","image","reset","submit"]);function we(t,e){return t instanceof HTMLElement?t.matches("button, summary")||t instanceof HTMLInputElement&&ke.has(t.type)?e===" ":t.isContentEditable||t.matches("input, textarea, select, video, audio, embed, object")||t.localName.includes("-")&&!t.shadowRoot:!1}function Se({key:t,shiftKey:e},a,s,o){if(e&&t!==" ")return;const i=a*ye;if(t==="ArrowUp")return{deltaX:0,deltaY:-40};if(t==="ArrowDown")return{deltaX:0,deltaY:Q};if(t==="ArrowLeft")return{deltaX:-40,deltaY:0};if(t==="ArrowRight")return{deltaX:Q,deltaY:0};if(t==="PageUp")return{deltaX:0,deltaY:-i};if(t==="PageDown")return{deltaX:0,deltaY:i};if(t===" ")return{deltaX:0,deltaY:e?-i:i};if(t==="Home")return{deltaX:0,deltaY:-s};if(t==="End")return{deltaX:0,deltaY:o-s}}const Ee=100/6,M={passive:!1};function ee(t,e){return t===1?Ee:t===2?e:1}var $e=class{constructor(t,e={wheelMultiplier:1,touchMultiplier:1}){n(this,"element");n(this,"options");n(this,"touchStart",{x:0,y:0});n(this,"lastDelta",{x:0,y:0});n(this,"window",{width:0,height:0});n(this,"emitter",new ae);n(this,"onTouchStart",t=>{const{clientX:e,clientY:a}=t.targetTouches?t.targetTouches[0]:t;this.touchStart.x=e,this.touchStart.y=a,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:t})});n(this,"onTouchMove",t=>{const{clientX:e,clientY:a}=t.targetTouches?t.targetTouches[0]:t,s=-(e-this.touchStart.x)*this.options.touchMultiplier,o=-(a-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=a,this.lastDelta={x:s,y:o},this.emitter.emit("scroll",{deltaX:s,deltaY:o,event:t})});n(this,"onTouchEnd",t=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:t})});n(this,"onWheel",t=>{const{deltaMode:e}=t;let{deltaX:a,deltaY:s}=t;const o=ee(e,this.window.width),i=ee(e,this.window.height);a*=o,s*=i,a*=this.options.wheelMultiplier,s*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:a,deltaY:s,event:t})});n(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=t,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,M),this.element.addEventListener("touchstart",this.onTouchStart,M),this.element.addEventListener("touchmove",this.onTouchMove,M),this.element.addEventListener("touchend",this.onTouchEnd,M)}on(t,e){return this.emitter.on(t,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,M),this.element.removeEventListener("touchstart",this.onTouchStart,M),this.element.removeEventListener("touchmove",this.onTouchMove,M),this.element.removeEventListener("touchend",this.onTouchEnd,M)}};const te=t=>Math.min(1,1.001-2**(-10*t)),D=new WeakMap;var Re=class oe{constructor({wrapper:e=window,content:a=document.documentElement,eventsTarget:s=e,smoothWheel:o=!0,syncTouch:i=!1,syncTouchLerp:r=.075,touchInertiaExponent:h=1.7,duration:p,easing:l,lerp:m=.1,infinite:f=!1,orientation:y="vertical",gestureOrientation:u=y==="horizontal"?"both":"vertical",touchMultiplier:g=1,wheelMultiplier:v=1,autoResize:k=!0,prevent:S,virtualScroll:E,overscroll:w=!0,autoRaf:A=!1,anchors:$=!1,autoToggle:b=!1,allowNestedScroll:T=!1,__experimental__naiveDimensions:C=!1,naiveDimensions:P=C,stopInertiaOnNavigate:O=!1,respectReducedMotion:I=!0,smoothKeyboard:N=!1}={}){n(this,"_isScrolling",!1);n(this,"_isStopped",!1);n(this,"_isLocked",!1);n(this,"_isManuallyLocked",!1);n(this,"_preventNextNativeScrollEvent",!1);n(this,"_resetVelocityTimeout",null);n(this,"_rafId",null);n(this,"_isDraggingSelection",!1);n(this,"_pressedNode",null);n(this,"nestedInstances",new Set);n(this,"_nestedSweepFrame",0);n(this,"_adopter",null);n(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));n(this,"isTouching");n(this,"isIos");n(this,"time",0);n(this,"userData",{});n(this,"lastVelocity",0);n(this,"velocity",0);n(this,"direction",0);n(this,"options");n(this,"targetScroll");n(this,"animatedScroll");n(this,"animate",new ge);n(this,"emitter",new ae);n(this,"dimensions");n(this,"virtualScroll");n(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});n(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});n(this,"onTransitionEnd",e=>{var a;(a=e.propertyName)!=null&&a.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});n(this,"onClick",e=>{const a=e.composedPath().flatMap(o=>{if(!(o instanceof HTMLAnchorElement&&o.href))return[];try{return[new URL(o.href)]}catch{return[]}}),s=new URL(window.location.href);if(this.options.anchors){const o=a.find(i=>s.host===i.host&&s.pathname===i.pathname&&i.hash);if(o){const i=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:r}=o,h=document.getElementById(r.slice(1))?r:r.replace(/(?:%[\da-f]{2})+/gi,p=>{try{return decodeURIComponent(p)}catch{return p}});this.scrollTo(h,i);return}}if(this.options.stopInertiaOnNavigate&&a.some(o=>s.host===o.host&&s.pathname!==o.pathname)){this.internalReset();return}});n(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});n(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});n(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});n(this,"onKeyDown",e=>{var i;if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let a=e.composedPath();if(we(a[0],e.key))return;const s=(i=this._pressedNode)==null?void 0:i.deref();if(a[0]===document.body&&(s!=null&&s.isConnected)){a=[];for(let r=s;r;r=r.parentNode??r.host??null)a.push(r)}if(!a.includes(this.rootElement)||this.prefersReducedMotion)return;const o=Se(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Z(this.targetScroll,this.limit):this.targetScroll,this.limit);o&&this.onVirtualScroll({...o,event:e},a)});n(this,"onVirtualScroll",(e,a=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:s,deltaY:o,event:i}=e;if(this.emitter.emit("virtual-scroll",{deltaX:s,deltaY:o,event:i}),i.ctrlKey||i.lenisStopPropagation)return;const r=i.type.includes("touch"),h=i.type.includes("wheel"),p=i.type==="keydown";if(r&&this.isIos&&(i.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(i)),this._isDraggingSelection)){i.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=i.type==="touchstart"||i.type==="touchmove";const l=s===0&&o===0;if(this.options.syncTouch&&r&&i.type==="touchstart"&&l&&!this.isStopped&&!this.isLocked){this.internalReset();return}const m=this.options.gestureOrientation==="vertical"&&o===0||this.options.gestureOrientation==="horizontal"&&s===0,f=this.options.allowNestedScroll==="smooth";if(l||m&&!f)return;const y=Math.abs(s)>=Math.abs(o)?"horizontal":"vertical";if(this._adopter&&y!==(this.isHorizontal?"horizontal":"vertical"))return;const u=a.slice(0,a.indexOf(this.rootElement)),g=this.options.prevent,v=b=>{var T,C,P,O,I,N;return typeof g=="function"&&(g==null?void 0:g(b))||((T=b.hasAttribute)==null?void 0:T.call(b,"data-lenis-prevent"))||y==="vertical"&&((C=b.hasAttribute)==null?void 0:C.call(b,"data-lenis-prevent-vertical"))||y==="horizontal"&&((P=b.hasAttribute)==null?void 0:P.call(b,"data-lenis-prevent-horizontal"))||r&&((O=b.hasAttribute)==null?void 0:O.call(b,"data-lenis-prevent-touch"))||h&&((I=b.hasAttribute)==null?void 0:I.call(b,"data-lenis-prevent-wheel"))||p&&((N=b.hasAttribute)==null?void 0:N.call(b,"data-lenis-prevent-keyboard"))},k=u.find(b=>b instanceof HTMLElement&&(v(b)||(this.options.allowNestedScroll||p)&&this.hasNestedScroll(b,{deltaX:s,deltaY:o})));if(k){f&&(h&&this.options.smoothWheel||r&&this.options.syncTouch)&&!u.slice(u.indexOf(k)).some(b=>b instanceof HTMLElement&&v(b))&&this.isNestedAdoptable(k)&&this.adoptNestedScroller(k,e);return}if(m)return;const S=this.options.syncTouch&&r||this.options.smoothWheel&&h||p,E=!S&&i.type==="touchmove"&&!i.cancelable;if(this.isStopped||this.isLocked&&!E){i.cancelable&&i.preventDefault();return}if(!S){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),i.lenisStopPropagation=!0;return}let w=o;this.options.gestureOrientation==="both"?w=Math.abs(o)>Math.abs(s)?o:s:this.options.gestureOrientation==="horizontal"&&(w=s),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?w:o)>0||this.animatedScroll===this.limit&&(this._adopter?w:o)<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();const A=r&&this.options.syncTouch,$=r&&i.type==="touchend";$&&(w=Math.sign(w)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+w,{programmatic:!1,...A?{lerp:$?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});n(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});n(this,"raf",e=>{const a=this.time||e;if(this.time=e,this.animate.advance((e-a)*.001),this.nestedInstances.size>0){for(const s of this.nestedInstances)s.time=a,s.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=J,window.lenis||(window.lenis={}),window.lenis.version=J,y==="horizontal"&&(window.lenis.horizontal=!0),i===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof p=="number"&&typeof l!="function"?l=te:typeof l=="function"&&typeof p!="number"&&(p=1),this.options={wrapper:e,content:a,eventsTarget:s,smoothWheel:o,syncTouch:i,syncTouchLerp:r,touchInertiaExponent:h,duration:p,easing:l,lerp:m,infinite:f,gestureOrientation:u,orientation:y,touchMultiplier:g,wheelMultiplier:v,autoResize:k,prevent:S,virtualScroll:E,overscroll:w,autoRaf:A,anchors:$,autoToggle:b,allowNestedScroll:T,naiveDimensions:P,stopInertiaOnNavigate:O,respectReducedMotion:I,smoothKeyboard:N},this.dimensions=new ve(e,a,{autoResize:k}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new $e(s,{touchMultiplier:g,wheelMultiplier:v}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),D.set(this.rootElement,this)}static get(e){return D.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),D.get(this.rootElement)===this&&D.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,a){return this.emitter.on(e,a)}off(e,a){return this.emitter.off(e,a)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const a=window.getSelection();if(!a||a.isCollapsed||a.rangeCount===0)return!1;const s=e.targetTouches[0]??e.changedTouches[0];if(!s)return!1;const o=a.getRangeAt(0).getClientRects();if(o.length===0)return!1;const i=o[0],r=o[o.length-1],h=40,p=Math.hypot(s.clientX-i.left,s.clientY-i.top)<=h,l=Math.hypot(s.clientX-r.right,s.clientY-r.bottom)<=h;return p||l}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:a=0,immediate:s=!1,lock:o=!1,programmatic:i=!0,lerp:r=i?this.options.lerp:void 0,duration:h=i?this.options.duration:void 0,easing:p=i?this.options.easing:void 0,onStart:l,onComplete:m,force:f=!1,userData:y}={}){if(this.prefersReducedMotion&&(i?s=!0:(r=1,h=void 0,p=void 0)),(this.isStopped||this._isLocked)&&!f)return;let u=e,g=a;if(typeof u=="string"&&["top","left","start","#"].includes(u))u=0;else if(typeof u=="string"&&["bottom","right","end"].includes(u))u=this.limit;else{let v=null;if(typeof u=="string"?(v=u.startsWith("#")?document.getElementById(u.slice(1)):document.querySelector(u),v||(u==="#top"?u=0:console.warn("Lenis: Target not found",u))):u instanceof Element&&(v=u),v){if(this.options.wrapper!==window){const $=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?$.left:$.top}const k=v.getBoundingClientRect(),S=getComputedStyle(v),E=this.isHorizontal?Number.parseFloat(S.scrollMarginLeft):Number.parseFloat(S.scrollMarginTop),w=getComputedStyle(this.rootElement),A=this.isHorizontal?Number.parseFloat(w.scrollPaddingLeft):Number.parseFloat(w.scrollPaddingTop);u=(this.isHorizontal?k.left:k.top)+this.animatedScroll-(Number.isNaN(E)?0:E)-(Number.isNaN(A)?0:A)}}if(typeof u=="number"){if(u+=g,this.options.infinite){if(i){this.targetScroll=this.animatedScroll=this.scroll;const v=u-this.animatedScroll;v>this.limit/2?u-=this.limit:v<-this.limit/2&&(u+=this.limit)}}else u=se(0,u,this.limit);if(u===this.targetScroll){l==null||l(this),m==null||m(this);return}if(this.userData=y??{},s){this.animatedScroll=this.targetScroll=u,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),m==null||m(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}i||(this.targetScroll=u),typeof h=="number"&&typeof p!="function"?p=te:typeof p=="function"&&typeof h!="number"&&(h=1),this.animate.fromTo(this.animatedScroll,u,{duration:h,easing:p,lerp:r,onStart:()=>{o&&(this.isLocked=!0),this.isScrolling="smooth",l==null||l(this)},onUpdate:(v,k)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=v-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=v,this.setScroll(this.scroll),i&&(this.targetScroll=v),k||this.emit(),k&&(this.internalReset(),this.emit(),m==null||m(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(D.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,a){var l;const s=getComputedStyle(e),o=["auto","overlay","scroll"].includes(s.overflowX)&&e.scrollWidth>e.clientWidth,i=["auto","overlay","scroll"].includes(s.overflowY)&&e.scrollHeight>e.clientHeight,r=o&&!i?"horizontal":"vertical",h=(l=window.lenis)==null?void 0:l.horizontal,p=new oe({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:r,gestureOrientation:r,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});p._adopter=this,window.lenis&&(window.lenis.horizontal=h),this.nestedInstances.add(p),a.event.type.includes("touch")&&(p.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,p.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,p.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,p.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),p.onVirtualScroll(a)}hasNestedScroll(e,{deltaX:a,deltaY:s}){const o=Date.now();e._lenis||(e._lenis={});const i=e._lenis;let r,h,p,l,m,f,y,u,g,v;if(o-(i.time??0)>2e3){i.time=Date.now();const T=window.getComputedStyle(e);if(i.computedStyle=T,r=["auto","overlay","scroll"].includes(T.overflowX),h=["auto","overlay","scroll"].includes(T.overflowY),m=["auto"].includes(T.overscrollBehaviorX),f=["auto"].includes(T.overscrollBehaviorY),i.hasOverflowX=r,i.hasOverflowY=h,!(r||h))return!1;y=e.scrollWidth,u=e.scrollHeight,g=e.clientWidth,v=e.clientHeight,p=y>g,l=u>v,i.isScrollableX=p,i.isScrollableY=l,i.scrollWidth=y,i.scrollHeight=u,i.clientWidth=g,i.clientHeight=v,i.hasOverscrollBehaviorX=m,i.hasOverscrollBehaviorY=f}else p=i.isScrollableX,l=i.isScrollableY,r=i.hasOverflowX,h=i.hasOverflowY,y=i.scrollWidth,u=i.scrollHeight,g=i.clientWidth,v=i.clientHeight,m=i.hasOverscrollBehaviorX,f=i.hasOverscrollBehaviorY;if(!(r&&p||h&&l))return!1;const k=Math.abs(a)>=Math.abs(s)?"horizontal":"vertical";let S,E,w,A,$,b;if(k==="horizontal")S=Math.round(e.scrollLeft),E=y-g,w=a,A=r,$=p,b=m;else if(k==="vertical")S=Math.round(e.scrollTop),E=u-v,w=s,A=h,$=l,b=f;else return!1;return!b&&(S>=E||S<=0)?!0:(w>0?S<E:S>0)&&A&&$}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?Z(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};const R={brandPrefix:"MOTO",brandDevanagari:"मित्र",brandSuffix:"MANDAL",tagline:"Free rides. Just brotherhood.",city:"Pune · Sahyadri Corridor",whatsappJoinUrl:"https://motomitramandal.in/join/",copyright:"© 2026 MOTO मित्र MANDAL · Free rides. Just brotherhood."},Y=[{id:"bhumkar",shortName:"Bhumkar Chowk",name:"New Matoshree Medical, Bhumkar Chowk, Wakad",reportTime:"6:00 AM",flagOffTime:"6:15 AM",zone:"Wakad · Hinjewadi · Ravet · PCMC",elevation:"560 m",kmMark:"0 km",mapUrl:"https://maps.app.goo.gl/1tZaTM9f6b6B9Hq1A",note:"Primary West Pune start gate. Fuel up prior to arrival and sync intercoms by 6:05 AM."},{id:"wakad-pump",shortName:"Wakad Flyover",name:"Indian Oil Petrol Pump, Wakad Flyover",reportTime:"6:15 AM",flagOffTime:"6:30 AM",zone:"Baner · Balewadi · Sus · Wakad",elevation:"565 m",kmMark:"4 km",mapUrl:null,note:"Rolling link-up point along the bypass. Keep full-face helmets strapped and lights on low beam."},{id:"ghotawade",shortName:"Ghotawade Phata",name:"Ghotawade Phata Junction",reportTime:"7:00 AM",flagOffTime:"7:15 AM",zone:"Kothrud · Bavdhan · Warje · Paud Rd",elevation:"605 m",kmMark:"21 km",mapUrl:"https://maps.app.goo.gl/DJLGFfEEBvu5KF7k7",note:"Ideal pickup for Kothrud, Bavdhan, and Warje riders before the Pirangut–Mulshi climb opens up."}],L=[{id:"start",time:"6:00 AM",title:"Bhumkar Chowk Flag-Off",sub:"Wakad Assembly · 6:15 AM Rollout",km:"0 km",elev:560,xPct:8,yPct:74,detail:"Quick rider briefing, T-CLOCS light check, and lead/sweep formation onto the western corridor.",mapUrl:"https://maps.app.goo.gl/1tZaTM9f6b6B9Hq1A"},{id:"ghotawade",time:"7:00 AM",title:"Ghotawade Phata Regroup",sub:"Kothrud & Bavdhan Wing Merge",km:"21 km",elev:605,xPct:24,yPct:62,detail:"Pack merges with South-West Pune riders at 7:00 AM and flags off at 7:15 AM toward Mulshi valley.",mapUrl:"https://maps.app.goo.gl/DJLGFfEEBvu5KF7k7"},{id:"gamla",time:"7:30 AM",title:"Breakfast at Gamla Cafe",sub:"Gamla - The Garden Cafe · 1 hr",km:"39 km",elev:640,xPct:43,yPct:50,detail:"Morning chai, bun maska, and brotherhood catch-up at Gamla before tackling the ghat sweepers. Depart 8:30 AM.",mapUrl:"https://maps.app.goo.gl/eTiBmQtMh5xhMm6r7"},{id:"viral-spot",time:"9:15 AM",title:"Tamhini Viral Spot",sub:"Summit Viewpoint · Photo & Chill",km:"60 km",elev:790,xPct:63,yPct:22,detail:"Cool Sahyadri mist, panoramic valley ridge, bike line-up photos, and relaxed 75-minute halt until 10:30 AM.",mapUrl:"https://maps.app.goo.gl/5nXZA8xnCZqZirP9A"},{id:"regroup",time:"11:10 AM",title:"Last Regroup at Gamla",sub:"Coffee / Tea Pitstop",km:"84 km",elev:640,xPct:80,yPct:50,detail:"Final headcount and hydration stop descending back from Tamhini before city dispersal.",mapUrl:"https://maps.app.goo.gl/eTiBmQtMh5xhMm6r7"},{id:"dispersal",time:"11:30 AM",title:"Dispersal & Ride Home",sub:"Estimated Return ~ 12:00 PM",km:"120 km",elev:560,xPct:94,yPct:74,detail:"Clean split back toward Wakad, Baner, and Kothrud. Zero stress, zero ego — see you next Sunday.",mapUrl:"https://maps.app.goo.gl/5nXZA8xnCZqZirP9A"}],x=[{id:"tamhini-ghat-breakfast-ride",slug:"tamhini-ghat-breakfast-ride",category:"upcoming",status:"full",statusLabel:"House full · 20/20",title:"Tamhini Ghat Viral Spot",dateDisplay:"Sunday, 27 December 2026",shortDate:"Sun 27 Dec",isoStart:"2026-12-27T06:00:00+05:30",isoEnd:"2026-12-27T12:00:00+05:30",flagOff:"6:00 AM",returnTime:"12:00 PM",distanceKm:120,pace:"Easy",lead:"Abhimanyu P.",breakfast:"Gamla - The Garden Cafe",breakfastMap:"https://maps.app.goo.gl/eTiBmQtMh5xhMm6r7",routeMap:"https://maps.app.goo.gl/5nXZA8xnCZqZirP9A",capacity:20,summary:"Sunday-morning breakfast ride out to the Tamhini Ghat Viral Spot with three West/South-West Pune assembly gates and relaxed ghat corners.",highlights:["3 assembly gates: Bhumkar Chowk, Wakad Flyover, Ghotawade Phata","Breakfast halt at Gamla - The Garden Cafe (7:30 AM – 8:30 AM)","120 km easy-pace round trip · home by noon"],riders:[{name:"Abhimanyu P.",bike:"Honda CB350",pillion:!1,role:"Ride Lead"},{name:"Akshay B.",bike:"Apache RTR 200",pillion:!1},{name:"Vaibhav n.",bike:"Ktm duke 390",pillion:!1},{name:"Avinash p.",bike:"Bajaj 220F",pillion:!1},{name:"Vishal",bike:"Classic 350",pillion:!1},{name:"Kanhaiya",bike:"BMW G310RR",pillion:!1},{name:"Abhijeet B.",bike:"Royal Enfield Meteor 350",pillion:!1},{name:"Shubham P.",bike:"RE 350 New",pillion:!1},{name:"Nilesh K.",bike:"Dominar 400",pillion:!1},{name:"AMMAR S.",bike:"Scrambler 400XC",pillion:!1},{name:"Chandrashekhar m.",bike:"Harley Davidson Street 750",pillion:!1},{name:"Vishal G.",bike:"Harley Davidson x440T",pillion:!1},{name:"Ritesh K.",bike:"SM 650",pillion:!1},{name:"Pratik m.",bike:"Classic 350",pillion:!1},{name:"Runveer S.",bike:"Yezdi Roadster '24",pillion:!1},{name:"Aditya J.",bike:"KTM DUKE 250",pillion:!1},{name:"Aryan N.",bike:"Honda CB350RS Pearl Black",pillion:!0},{name:"Sachin G.",bike:"Hayabusa",pillion:!1},{name:"Vishwajeet K.",bike:"Speed 400",pillion:!1},{name:"Harshal B.",bike:"Himalayan 411",pillion:!1}]},{id:"new-year-charity-ride",slug:"new-year-charity-ride",category:"upcoming",status:"open",statusLabel:"Registrations open",title:"New Year Charity Ride",dateDisplay:"Sunday, 3 January 2027",shortDate:"Sun 3 Jan",isoStart:"2027-01-03T07:00:00+05:30",isoEnd:"2027-01-03T11:30:00+05:30",flagOff:"7:00 AM",returnTime:"11:30 AM",distanceKm:65,pace:"Easy",lead:"Abhimanyu P.",breakfast:"Community Visit & Tea Stop",breakfastMap:null,routeMap:null,capacity:15,summary:"Let's start the New Year with a ride for a cause — visiting a local orphanage or old age home together and spreading warmth.",highlights:["Registrations live — 10 spots still open for riders & pillions","Easy 7:00 AM Sunday flag-off suited for every displacement (125cc+)","Group contribution coordinated cleanly inside WhatsApp riders group"],riders:[{name:"Samyak s.",bike:"Tvs rider 125cc",pillion:!1},{name:"Mr.",bike:"Hunter 350",pillion:!0},{name:"Deepanker S.",bike:"Speed 400",pillion:!1},{name:"Yogesh U.",bike:"KTM 250 Adventure",pillion:!1},{name:"Abhimanyu P.",bike:"Honda CB350",pillion:!1,role:"Ride Lead"}]},{id:"bhigwan-bird-sanctuary",slug:"bhigwan-bird-sanctuary",category:"planned",status:"planned",statusLabel:"Planned · Watch space",title:"Bhigwan Bird Sanctuary",dateDisplay:"Sat–Sun, 9–10 January 2027",shortDate:"9–10 Jan",isoStart:"2027-01-09T05:30:00+05:30",isoEnd:"2027-01-10T11:00:00+05:30",flagOff:"TBA",returnTime:"Next Day",distanceKm:210,pace:"Easy",lead:"TBA",breakfast:"Backwater Boating & Solapur Hwy Stop",breakfastMap:null,routeMap:null,capacity:20,summary:"Flamingo migration season overnight / dawn-sprint weekend along the Ujani backwaters. Route waypoints and stay details dropping soon.",highlights:["Flamingo & migratory bird dawn photography halt at Bhigwan","Flat Solapur highway tarmac suited for cruisers and advs alike","Waitlist / interest notifications via MOTO मित्र WhatsApp group"],riders:[]},{id:"basarapur-bhatghar-backwaters",slug:"basarapur-bhatghar-backwaters",category:"past",status:"completed",statusLabel:"Completed · 10/10",title:"Basarapur / Bhatghar Backwaters",dateDisplay:"Sunday, 20 December 2026",shortDate:"Sun 20 Dec",isoStart:"2026-12-20T05:30:00+05:30",isoEnd:"2026-12-20T12:00:00+05:30",flagOff:"5:30 AM",returnTime:"12:00 PM",distanceKm:131,pace:"Easy",lead:"Abhimanyu P.",breakfast:"Bhor Backwaters Edge",breakfastMap:null,routeMap:null,capacity:10,summary:"Crisp December dawn run south along Bhor and the Bhatghar reservoir loop with ten machines rolling tight through zero morning traffic.",highlights:["131 km recorded on brotherhood odometers","10 / 10 full winter pack · zero mechanical incidents","Hayabusa to Hunter 350 riding unified at easy Sunday pace"],riders:[{name:"Abhimanyu P.",bike:"Honda CB350",pillion:!1},{name:"Anupam A.",bike:"Interceptor",pillion:!1},{name:"Sandeep S.",bike:"RF Bullet",pillion:!1},{name:"Abhijeet B.",bike:"Royal Enfield Meteor 350",pillion:!1},{name:"Avadhut C.",bike:"Hunter 350",pillion:!1},{name:"Devidas S.",bike:"Fzv4",pillion:!1},{name:"Sachin G.",bike:"Hayabusa",pillion:!1},{name:"Abhijit",bike:"Hunter 350",pillion:!1},{name:"Atish C.",bike:"RF",pillion:!1},{name:"Brotherhood Sweep",bike:"Support Pack",pillion:!1}]},{id:"konkan-short-coastal-ride",slug:"konkan-short-coastal-ride",category:"past",status:"completed",statusLabel:"Completed · 4/5",title:"Konkan Short Coastal Ride",dateDisplay:"Sunday, 13 December 2026",shortDate:"Sun 13 Dec",isoStart:"2026-12-13T05:30:00+05:30",isoEnd:"2026-12-13T20:00:00+05:30",flagOff:"5:30 AM",returnTime:"8:00 PM",distanceKm:350,pace:"Moderate",lead:"Abhimanyu P.",breakfast:"Konkan Ghat Crossing",breakfastMap:null,routeMap:null,capacity:5,summary:"Inaugural 350 km endurance coastal sprint through ghats and sea breeze roads, setting the Season 1 mileage benchmark.",highlights:["350 km endurance day loop at moderate touring pace","Core founding quartet clocked first club century × 3.5","Sea-level descent & Sahyadri return before nightfall"],riders:[{name:"Abhimanyu P.",bike:"Honda CB350",pillion:!1},{name:"Satheesh",bike:"RE Meteor 350",pillion:!1},{name:"Anupam A.",bike:"Interceptor",pillion:!1},{name:"Sandeep S.",bike:"RF Bullet",pillion:!1}]}],Ae=[{rank:1,name:"Abhimanyu P.",bike:"Honda CB350",brand:"honda",rides:2,kms:481,lastRide:"20 Dec 2026"},{rank:2,name:"Anupam A.",bike:"Interceptor",brand:"re",rides:2,kms:481,lastRide:"20 Dec 2026"},{rank:3,name:"Sandeep S.",bike:"RF Bullet",brand:"re",rides:2,kms:481,lastRide:"20 Dec 2026"},{rank:4,name:"Satheesh",bike:"RE Meteor 350",brand:"re",rides:1,kms:350,lastRide:"13 Dec 2026"},{rank:5,name:"Abhijeet B.",bike:"Royal Enfield Meteor 350",brand:"re",rides:1,kms:131,lastRide:"20 Dec 2026"},{rank:6,name:"Sachin G.",bike:"Hayabusa",brand:"performance",rides:1,kms:131,lastRide:"20 Dec 2026"},{rank:7,name:"Avadhut C.",bike:"Hunter 350",brand:"re",rides:1,kms:131,lastRide:"20 Dec 2026"},{rank:8,name:"Devidas S.",bike:"Fzv4",brand:"performance",rides:1,kms:131,lastRide:"20 Dec 2026"},{rank:9,name:"Abhijit",bike:"Hunter 350",brand:"re",rides:1,kms:131,lastRide:"20 Dec 2026"},{rank:10,name:"Atish C.",bike:"RF",brand:"re",rides:1,kms:131,lastRide:"20 Dec 2026"}],H=[{id:"helmet",label:"Full-Face Helmet",detail:"ISI / ECE / DOT certified, D-ring or ratchet secured"},{id:"jacket",label:"Riding Jacket",detail:"Armoured shoulders, elbows, back protector"},{id:"gloves",label:"Riding Gloves",detail:"Full-finger knuckle & palm sliders"},{id:"knees",label:"Knee Guards / Pants",detail:"CE armour — strictly no shorts on tarmac"},{id:"boots",label:"Riding Boots",detail:"Ankle protection — no sandals, crocs, or canvas shoes"},{id:"docs",label:"DL · RC · Insurance · PUC",detail:"Originals or downloaded DigiLocker PDFs + T-CLOCS check"}],Te=[{title:"Zero Alcohol & Substance Tolerance",body:"No alcohol before or during the ride. Riding under the influence or when unwell/tired is strictly prohibited — anyone found doing so is sent back home immediately."},{title:"T-CLOCS Pre-Ride Machine Check",body:"Check tyres, pressure, fuel range (tank full before Bhumkar Chowk), chain slack, brakes, and headlights/indicators before leaving home."},{title:"Ride Your Own Pace & Discipline",body:"No rash riding, racing, wheelies, or blind-curve overtakes. Obey traffic laws, maintain staggered spacing, and feel free to peel off safely anytime."},{title:"Informal Brotherhood Waiver",body:"MOTO मित्र MANDAL is an informal group of friends, not a registered club. Every rider (and pillion) joins voluntarily at their own risk; the organiser, ride lead, sweep, and fellow riders carry zero liability for accidents, loss, or third-party claims."}],Me=["Royal Enfield Classic 350","Honda CB350 / Hness","Royal Enfield Himalayan 411/450","Triumph Speed 400 / Scrambler","KTM Duke 250 / 390","Royal Enfield Hunter 350","Bajaj Dominar 400","Royal Enfield Meteor 350"];function j(t){const e=new Date(t),a=s=>String(s).padStart(2,"0");return e.getUTCFullYear()+a(e.getUTCMonth()+1)+a(e.getUTCDate())+"T"+a(e.getUTCHours())+a(e.getUTCMinutes())+a(e.getUTCSeconds())+"Z"}function V(t){const e=`${t.slug}@motomitramandal.in`,a=j(new Date().toISOString()),s=j(t.isoStart),o=j(t.isoEnd),i=[`MOTO मित्र MANDAL — ${t.title}`,`Flag-off: ${t.flagOff} | Pace: ${t.pace} | Distance: ${t.distanceKm} km`,t.breakfast?`Breakfast: ${t.breakfast}`:"","Rules: Full-face helmet, jacket, gloves, knee guards, boots & DigiLocker docs."].filter(Boolean).join("\\n"),r=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//MOTO MITRA MANDAL//Ride Calendar//EN","CALSCALE:GREGORIAN","BEGIN:VEVENT",`UID:${e}`,`DTSTAMP:${a}`,`DTSTART:${s}`,`DTEND:${o}`,`SUMMARY:🏍️ ${t.title} — MOTO मित्र MANDAL`,`DESCRIPTION:${i}`,`LOCATION:${t.breakfast||"Bhumkar Chowk, Wakad, Pune"}`,"END:VEVENT","END:VCALENDAR"].join(`\r
`),h=new Blob([r],{type:"text/calendar;charset=utf-8"}),p=URL.createObjectURL(h),l=document.createElement("a");l.href=p,l.download=`${t.slug}.ics`,document.body.appendChild(l),l.click(),document.body.removeChild(l),setTimeout(()=>URL.revokeObjectURL(p),1e3)}function q(t,e=""){const a=[`🏍️ *${t.title}* — ${t.shortDate}, ${t.flagOff}`,`📍 Pace: ${t.pace} · ${t.distanceKm} km`,t.status==="full"?`🔥 Pack is full (${t.riders.length}/${t.capacity}). Joining waitlist via MOTO मित्र MANDAL.`:"✅ Open slots! Join the brotherhood roll-out.",e?`
${e}`:"",`
https://motomitramandal.in/rides/${t.slug}/`].filter(Boolean).join(`
`);return`https://wa.me/?text=${encodeURIComponent(a)}`}function re(t){const e=new Date(t).getTime()-Date.now();if(Number.isNaN(e)||e<=0)return{totalMs:0,days:"00",hours:"00",mins:"00",secs:"00",live:!0};const a=Math.floor(e/1e3),s=Math.floor(a/86400),o=Math.floor(a%86400/3600),i=Math.floor(a%3600/60),r=a%60,h=p=>String(p).padStart(2,"0");return{totalMs:e,days:h(s),hours:h(o),mins:h(i),secs:h(r),live:!1}}const ne="mmm_rsvps_v1",le="mmm_gear_v1",Le=["January","February","March","April","May","June","July","August","September","October","November","December"];function c(t){return String(t??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function xe(t){const e=String(t).trim().split(/\s+/).filter(Boolean);return e.length?e.length===1?e[0].slice(0,2).toUpperCase():(e[0][0]+e[1][0]).toUpperCase():"MM"}function De(){try{const t=localStorage.getItem(ne);return t?JSON.parse(t):{}}catch{return{}}}function Be(t){try{localStorage.setItem(ne,JSON.stringify(t))}catch{}}function Ce(){try{const t=localStorage.getItem(le);return t?JSON.parse(t):["helmet","jacket","gloves"]}catch{return["helmet","jacket","gloves"]}}function Pe(t){try{localStorage.setItem(le,JSON.stringify(t))}catch{}}const d={featuredSlug:"tamhini-ghat-breakfast-ride",selectedAssemblyId:"bhumkar",selectedRoadbookIndex:3,rideFilter:"all",expandedRosters:{"tamhini-ghat-breakfast-ride":!1,"new-year-charity-ride":!0},paddockSearch:"",paddockBrand:"all",paddockSort:"kms",checkedGear:new Set(Ce()),customRsvps:De(),drawerRideSlug:null,drawerSuccessRider:null};function W(t){const e=d.customRsvps[t.slug]||[];return[...t.riders,...e]}function B(t){return x.find(e=>e.slug===t)||x[0]}let ie=null;function G(t){const e=document.getElementById("mmm-toast");e&&(e.textContent=t,e.classList.add("is-visible"),clearTimeout(ie),ie=setTimeout(()=>{e.classList.remove("is-visible")},2800))}function Oe(){const t=document.getElementById("app");t.innerHTML=`
    <header class="site-header">
      <div class="container header-inner">
        <a href="#top" class="brand-mark" aria-label="MOTO Mitra MANDAL Home">
          <span class="brand-shield" aria-hidden="true">SH</span>
          <span>${R.brandPrefix} <span class="brand-deva">${R.brandDevanagari}</span> ${R.brandSuffix}</span>
        </a>
        <nav class="main-nav" aria-label="Primary navigation">
          <a href="#next-ride">Next Ride</a>
          <a href="#roadbook">Roadbook</a>
          <a href="#rides-hub">Rides</a>
          <a href="#paddock">Paddock</a>
          <a href="#rules">Rules & Gear</a>
        </nav>
        <div class="header-actions">
          <a
            href="${R.whatsappJoinUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-whatsapp btn-sm btn-whatsapp-nav"
          >WhatsApp Group</a>
          <button type="button" class="btn btn-primary btn-sm" id="header-rsvp-btn">
            Claim Spot · 3 Jan
          </button>
        </div>
      </div>
    </header>

    <main id="top">
      <section class="hero-section" id="next-ride" aria-labelledby="hero-ride-title"></section>
      <section class="roadbook-section" id="roadbook" aria-labelledby="roadbook-heading"></section>
      <section class="chalk-section" id="rides-hub" aria-labelledby="rides-heading"></section>
      <section class="paddock-section" id="paddock" aria-labelledby="paddock-heading"></section>
      <section class="chalk-section" id="rules" aria-labelledby="rules-heading"></section>
    </main>

    <footer class="site-footer">
      <div class="container footer-inner">
        <div>
          <strong style="color:#F4EFE4">${R.copyright}</strong>
          <div style="font-size:0.82rem;margin-top:4px;">
            Informal Pune motorcycle collective · Wakad · Kothrud · Sahyadris
          </div>
        </div>
        <div class="footer-links">
          <a href="#next-ride">Featured Ride</a>
          <a href="#roadbook">Tamhini Route</a>
          <a href="#rides-hub">All Rides</a>
          <a href="#paddock">Riders Leaderboard</a>
          <a href="#rules">Ride Rules</a>
          <a href="${R.whatsappJoinUrl}" target="_blank" rel="noopener noreferrer" style="color:#7df3a8;">Join on WhatsApp ↗</a>
        </div>
      </div>
    </footer>

    <div class="drawer-backdrop" id="rsvp-backdrop" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
      <div class="rsvp-drawer" data-lenis-prevent>
        <div class="drawer-head">
          <div>
            <span class="eyebrow" id="drawer-kicker">OPEN RIDE REGISTRATION</span>
            <h2 id="drawer-title" class="section-title" style="font-size:1.9rem;">New Year Charity Ride</h2>
          </div>
          <button type="button" class="drawer-close" id="drawer-close-btn" aria-label="Close registration drawer">✕</button>
        </div>
        <div id="drawer-body"></div>
      </div>
    </div>

    <div class="toast" id="mmm-toast" role="status" aria-live="polite"></div>
  `,document.getElementById("header-rsvp-btn").addEventListener("click",()=>{X("new-year-charity-ride")}),document.getElementById("drawer-close-btn").addEventListener("click",_),document.getElementById("rsvp-backdrop").addEventListener("click",e=>{e.target.id==="rsvp-backdrop"&&_()}),window.addEventListener("keydown",e=>{e.key==="Escape"&&d.drawerRideSlug&&_()})}function K(){const t=document.getElementById("next-ride"),e=B(d.featuredSlug),a=W(e),s=Math.min(100,Math.round(a.length/e.capacity*100)),o=a.length>=e.capacity||e.status==="full",i=Y.find(g=>g.id===d.selectedAssemblyId)||Y[0],r=re(e.isoStart),h=50,p=2*Math.PI*h,l=p-s/100*p,m=o?"#E44D26":"#2D9D62",f=o?"pill-full":"pill-open",y=o?`🔥 House Full · ${a.length}/${e.capacity} Bikes`:`🟢 Open Slots · ${a.length}/${e.capacity} Bikes`;t.innerHTML=`
    <div class="hero-topo-bg" aria-hidden="true">
      <svg viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="ridgeGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#F2B705" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#E44D26" stop-opacity="0.1"/>
          </linearGradient>
        </defs>
        <path d="M-40 520 Q 180 410, 420 460 T 900 340 T 1480 420" fill="none" stroke="url(#ridgeGrad)" stroke-width="1.5"/>
        <path d="M-40 565 Q 220 450, 480 500 T 940 390 T 1480 470" fill="none" stroke="url(#ridgeGrad)" stroke-width="1.2"/>
        <path d="M-40 615 Q 240 505, 520 550 T 980 445 T 1480 515" fill="none" stroke="url(#ridgeGrad)" stroke-width="1"/>
        <path d="M-40 440 Q 260 320, 560 385 T 1040 250 T 1480 340" fill="none" stroke="rgba(244,239,228,0.22)" stroke-width="1" stroke-dasharray="6 8"/>
      </svg>
    </div>

    <div class="container">
      <div class="hero-switcher-bar">
        <div class="featured-toggle" role="tablist" aria-label="Switch featured Sunday ride">
          <button
            type="button"
            role="tab"
            class="toggle-tab ${e.slug==="tamhini-ghat-breakfast-ride"?"is-active":""}"
            aria-selected="${e.slug==="tamhini-ghat-breakfast-ride"}"
            data-featured-slug="tamhini-ghat-breakfast-ride"
          >
            <span class="status-dot full"></span>
            27 Dec · Tamhini Ghat (20/20)
          </button>
          <button
            type="button"
            role="tab"
            class="toggle-tab ${e.slug==="new-year-charity-ride"?"is-active":""}"
            aria-selected="${e.slug==="new-year-charity-ride"}"
            data-featured-slug="new-year-charity-ride"
          >
            <span class="status-dot open"></span>
            3 Jan · Charity Ride (${W(B("new-year-charity-ride")).length}/15 Open)
          </button>
        </div>

        <span class="corridor-kicker">${R.city} · ${R.tagline}</span>
      </div>

      <div class="hero-grid">
        <div>
          <div class="ride-badge-row">
            <span class="pill ${f}">${y}</span>
            <span class="pill pill-date">📅 ${c(e.dateDisplay)}</span>
          </div>

          <h1 id="hero-ride-title" class="hero-title">${c(e.title)}</h1>
          <p class="hero-summary">${c(e.summary)}</p>

          <div class="assembly-selector-card" aria-label="Select morning assembly pickup point">
            <div class="assembly-header">
              <span class="assembly-header-label">📍 Choose Your Assembly Gate</span>
              <span style="font-size:0.78rem;color:var(--ink-muted)">Tamhini Corridor Gates</span>
            </div>
            <div class="assembly-tabs">
              ${Y.map(g=>`
                <button
                  type="button"
                  class="assembly-btn ${g.id===i.id?"is-active":""}"
                  data-assembly-id="${g.id}"
                >
                  <span class="assembly-btn-title">${c(g.shortName)}</span>
                  <span class="assembly-btn-time">Assemble ${c(g.reportTime)}</span>
                </button>
              `).join("")}
            </div>
            <div class="assembly-detail-panel">
              <div class="assembly-detail-copy">
                <strong>${c(i.name)} · Rollout ${c(i.flagOffTime)}</strong>
                <p>${c(i.zone)} — ${c(i.note)}</p>
              </div>
              ${i.mapUrl?`<a href="${i.mapUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost-dark btn-sm">Open Pin ↗</a>`:'<span class="meta-chip">NH-48 Wakad Flyover</span>'}
            </div>
          </div>

          <div class="hero-cta-row">
            ${o?`<a href="${R.whatsappJoinUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">Join Waitlist via WhatsApp ↗</a>`:'<button type="button" class="btn btn-primary" id="hero-open-rsvp">Count me in 🏍️</button>'}
            <button type="button" class="btn btn-milestone" id="hero-download-ics">📅 Save to Calendar (.ics)</button>
            <a
              href="${q(e)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-ghost-dark"
            >Share Ride</a>
            ${e.routeMap?`<a href="${e.routeMap}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost-dark">🗺️ Google Maps Route ↗</a>`:""}
          </div>
        </div>

        <aside class="telemetry-card" aria-label="Ride telemetry and pack capacity">
          <div class="telemetry-top">
            <div class="gauge-wrap" aria-label="Bike slots filled: ${a.length} of ${e.capacity}">
              <svg viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="${h}" fill="none" stroke="rgba(255,255,255,0.09)" stroke-width="10" />
                <circle
                  cx="60"
                  cy="60"
                  r="${h}"
                  fill="none"
                  stroke="${m}"
                  stroke-width="10"
                  stroke-linecap="round"
                  stroke-dasharray="${p.toFixed(2)}"
                  stroke-dashoffset="${l.toFixed(2)}"
                />
              </svg>
              <div class="gauge-center">
                <span class="gauge-num">${a.length}/${e.capacity}</span>
                <span class="gauge-sub">${o?"Pack Full":"Spots"}</span>
              </div>
            </div>

            <div class="countdown-box">
              <span class="countdown-label">${r.live?"Flag-off Window Reached":"Countdown to Flag-Off"}</span>
              <div class="countdown-digits" id="hero-countdown">
                <div class="cd-cell"><b data-cd="days">${r.days}</b><span>Days</span></div>
                <div class="cd-cell"><b data-cd="hours">${r.hours}</b><span>Hrs</span></div>
                <div class="cd-cell"><b data-cd="mins">${r.mins}</b><span>Min</span></div>
                <div class="cd-cell"><b data-cd="secs">${r.secs}</b><span>Sec</span></div>
              </div>
            </div>
          </div>

          <div class="spec-grid">
            <div class="spec-cell">
              <small>Flag-Off</small>
              <strong>${c(e.flagOff)}</strong>
            </div>
            <div class="spec-cell">
              <small>Distance & Pace</small>
              <strong>${e.distanceKm} kms · ${c(e.pace)}</strong>
            </div>
            <div class="spec-cell">
              <small>Breakfast / Halt</small>
              <strong>${c(e.breakfast)}</strong>
            </div>
            <div class="spec-cell">
              <small>Ride Lead & Return</small>
              <strong>${c(e.lead)} · ~${c(e.returnTime)}</strong>
            </div>
          </div>

          <div class="telemetry-roster-preview">
            <div style="display:flex;align-items:center;gap:0.75rem;">
              <div class="avatar-stack" aria-hidden="true">
                ${a.slice(0,5).map(g=>`<span class="avatar-chip">${c(xe(g.name))}</span>`).join("")}
              </div>
              <div style="font-size:0.8rem;color:var(--ink-muted);">
                <strong style="color:var(--ink-chalk);">${a.length} Confirmed</strong><br />
                Lead: ${c(e.lead)}
              </div>
            </div>
            <a href="#rides-hub" class="btn btn-ghost-dark btn-sm">See Pack ↓</a>
          </div>
        </aside>
      </div>
    </div>
  `,t.querySelectorAll("[data-featured-slug]").forEach(g=>{g.addEventListener("click",()=>{d.featuredSlug=g.getAttribute("data-featured-slug"),K()})}),t.querySelectorAll("[data-assembly-id]").forEach(g=>{g.addEventListener("click",()=>{d.selectedAssemblyId=g.getAttribute("data-assembly-id"),K()})});const u=document.getElementById("hero-open-rsvp");u&&u.addEventListener("click",()=>X(e.slug)),document.getElementById("hero-download-ics").addEventListener("click",()=>{V(e),G(`📅 Downloaded calendar invite for ${e.shortDate}`)})}function z(){const t=document.getElementById("roadbook"),e=d.selectedRoadbookIndex,a=L[e]||L[0],s=1e3,o=250,i=L.map(l=>({x:l.xPct/100*s,y:l.yPct/100*o,stop:l}));let r=`M ${i[0].x} ${i[0].y}`;for(let l=0;l<i.length-1;l+=1){const m=i[l],f=i[l+1],y=(m.x+f.x)/2;r+=` C ${y} ${m.y}, ${y} ${f.y}, ${f.x} ${f.y}`}const h=`${r} L ${i[i.length-1].x} ${o} L ${i[0].x} ${o} Z`,p=i[e];t.innerHTML=`
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">SAHYADRI ROUTE TELEMETRY · 120 KM LOOP</span>
          <h2 id="roadbook-heading" class="section-title">Interactive Sunday Roadbook</h2>
          <p class="section-sub">
            Click any waypoint along the Wakad–Mulshi–Tamhini climb to inspect regroup timings, elevation, and route guidance.
          </p>
        </div>
        <div style="display:flex;gap:0.5rem;">
          <button type="button" class="btn btn-ghost-dark btn-sm" id="rb-prev">← Prev Stop</button>
          <button type="button" class="btn btn-milestone btn-sm" id="rb-next">Next Stop →</button>
        </div>
      </div>

      <div class="elevation-panel">
        <div class="elevation-svg-wrap">
          <svg class="elevation-svg" viewBox="0 0 ${s} ${o}" aria-label="Tamhini Ghat ride elevation curve">
            <defs>
              <linearGradient id="elevFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#F2B705" stop-opacity="0.34"/>
                <stop offset="100%" stop-color="#F2B705" stop-opacity="0.01"/>
              </linearGradient>
            </defs>

            <line x1="0" y1="60" x2="${s}" y2="60" stroke="rgba(255,255,255,0.06)" stroke-dasharray="4 6"/>
            <line x1="0" y1="125" x2="${s}" y2="125" stroke="rgba(255,255,255,0.06)" stroke-dasharray="4 6"/>
            <line x1="0" y1="190" x2="${s}" y2="190" stroke="rgba(255,255,255,0.06)" stroke-dasharray="4 6"/>

            <text x="14" y="42" fill="#9AA2AE" font-size="11" font-family="JetBrains Mono, monospace">790m CREST</text>
            <text x="14" y="222" fill="#9AA2AE" font-size="11" font-family="JetBrains Mono, monospace">560m PUNE BASE</text>

            <path d="${h}" fill="url(#elevFill)" />
            <path d="${r}" fill="none" stroke="#F2B705" stroke-width="3.5" stroke-linecap="round" />

            <line x1="${p.x}" y1="${p.y}" x2="${p.x}" y2="${o-12}" stroke="#E44D26" stroke-width="2" stroke-dasharray="4 4"/>

            ${i.map((l,m)=>{const f=m===e;return`
                <g class="stop-pin-btn" data-roadbook-idx="${m}" tabindex="0" role="button" aria-label="${c(l.stop.time)} ${c(l.stop.title)}">
                  <circle cx="${l.x}" cy="${l.y}" r="26" fill="rgba(0,0,0,0.001)" />
                  ${f?`<circle cx="${l.x}" cy="${l.y}" r="18" fill="rgba(228,77,38,0.22)" />`:""}
                  <circle cx="${l.x}" cy="${l.y}" r="${f?9:6}" fill="${f?"#E44D26":"#F2B705"}" stroke="#101214" stroke-width="2.5" />
                  <text x="${l.x}" y="${l.y-16}" text-anchor="middle" fill="${f?"#F4EFE4":"#9AA2AE"}" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace">
                    ${c(l.stop.time)}
                  </text>
                </g>
              `}).join("")}
          </svg>
        </div>

        <div class="roadbook-steps-strip">
          ${L.map((l,m)=>`
            <button
              type="button"
              class="roadbook-step-pill ${m===e?"is-active":""}"
              data-roadbook-idx="${m}"
            >
              <span>${c(l.time)} · ${c(l.km)}</span>
              <strong>${c(l.title)}</strong>
            </button>
          `).join("")}
        </div>

        <div class="active-waypoint-bar">
          <div>
            <div class="waypoint-meta">
              <span class="meta-chip" style="color:#F2B705;">⏱ ${c(a.time)}</span>
              <span class="meta-chip">🛣️ ${c(a.km)} mark</span>
              <span class="meta-chip">⛰️ ${a.elev} m elevation</span>
            </div>
            <strong style="font-size:1.1rem;display:block;">${c(a.title)} — ${c(a.sub)}</strong>
            <p style="margin:0.25rem 0 0;font-size:0.9rem;color:var(--ink-muted);max-width:66ch;">
              ${c(a.detail)}
            </p>
          </div>
          <a href="${a.mapUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost-dark btn-sm">
            View Waypoint Pin ↗
          </a>
        </div>
      </div>
    </div>
  `,t.querySelectorAll("[data-roadbook-idx]").forEach(l=>{const m=()=>{d.selectedRoadbookIndex=Number(l.getAttribute("data-roadbook-idx")),z()};l.addEventListener("click",m),l.addEventListener("keydown",f=>{(f.key==="Enter"||f.key===" ")&&(f.preventDefault(),m())})}),document.getElementById("rb-prev").addEventListener("click",()=>{d.selectedRoadbookIndex=(d.selectedRoadbookIndex-1+L.length)%L.length,z()}),document.getElementById("rb-next").addEventListener("click",()=>{d.selectedRoadbookIndex=(d.selectedRoadbookIndex+1)%L.length,z()})}function U(){const t=document.getElementById("rides-hub"),e=x.filter(s=>d.rideFilter==="all"||s.category===d.rideFilter),a={all:x.length,upcoming:x.filter(s=>s.category==="upcoming").length,planned:x.filter(s=>s.category==="planned").length,past:x.filter(s=>s.category==="past").length};t.innerHTML=`
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow eyebrow-dark">PUNE CHAPTER LOGBOOK & CALENDAR</span>
          <h2 id="rides-heading" class="section-title">Upcoming, Planned & Past Rides</h2>
          <p class="section-sub section-sub-dark">
            Check remaining capacity, inspect confirmed motorcycles, save rides straight to your calendar, or claim a slot.
          </p>
        </div>

        <div class="filter-pills" role="group" aria-label="Filter rides by schedule">
          <button type="button" class="filter-pill ${d.rideFilter==="all"?"is-active":""}" data-ride-filter="all">All (${a.all})</button>
          <button type="button" class="filter-pill ${d.rideFilter==="upcoming"?"is-active":""}" data-ride-filter="upcoming">Upcoming (${a.upcoming})</button>
          <button type="button" class="filter-pill ${d.rideFilter==="planned"?"is-active":""}" data-ride-filter="planned">Planned (${a.planned})</button>
          <button type="button" class="filter-pill ${d.rideFilter==="past"?"is-active":""}" data-ride-filter="past">Past (${a.past})</button>
        </div>
      </div>

      <div class="rides-grid">
        ${e.map(s=>{const o=W(s),i=s.status==="open",r=s.status==="full"||s.category==="upcoming"&&o.length>=s.capacity,h=s.status==="planned",p=Math.min(100,Math.round(o.length/s.capacity*100)),l=!!d.expandedRosters[s.slug];return`
            <article class="ride-card">
              <div class="milestone-cap ${s.category==="past"?"cap-past":h?"cap-planned":""}">
                <span>${c(s.dateDisplay)}</span>
                <span>${i?`OPEN · ${o.length}/${s.capacity} BIKES`:c(s.statusLabel)}</span>
              </div>
              <div class="ride-card-body">
                <h3 class="ride-card-title">${c(s.title)}</h3>
                <div class="ride-card-stats">
                  <span class="light-chip">🏁 ${c(s.flagOff)}</span>
                  <span class="light-chip">🛣️ ${s.distanceKm} km</span>
                  <span class="light-chip">🎯 Pace: ${c(s.pace)}</span>
                  <span class="light-chip">👤 Lead: ${c(s.lead)}</span>
                </div>

                <p style="margin:0;font-size:0.92rem;color:var(--ink-muted-dark);">${c(s.summary)}</p>

                ${h?"":`
                  <div>
                    <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.74rem;margin-bottom:5px;font-weight:700;">
                      <span>PACK CAPACITY</span>
                      <span>${o.length} / ${s.capacity} BIKES</span>
                    </div>
                    <div class="capacity-meter">
                      <div class="capacity-fill ${r?"is-full":""}" style="width:${p}%"></div>
                    </div>
                  </div>
                `}

                <ul class="ride-highlights">
                  ${s.highlights.map(f=>`<li>${c(f)}</li>`).join("")}
                </ul>

                ${o.length>0?`
                  <div class="rider-drawer-box">
                    <button
                      type="button"
                      class="btn btn-ghost-light btn-sm"
                      data-toggle-roster="${s.slug}"
                      aria-expanded="${l}"
                    >
                      ${l?"Hide":"Show"} Confirmed Pack (${o.length}) ${l?"▴":"▾"}
                    </button>
                    ${l?`
                      <div class="rider-chips-grid">
                        ${o.map(f=>`
                          <span class="rider-chip">
                            <b>${c(f.name)}</b> · ${c(f.bike)}${f.pillion?" · +pillion":""}
                          </span>
                        `).join("")}
                      </div>
                    `:""}
                  </div>
                `:""}

                <div class="ride-card-footer">
                  ${i?`<button type="button" class="btn btn-primary btn-sm" data-open-rsvp="${s.slug}">Count me in 🏍️</button>`:""}
                  ${r?`<a href="${R.whatsappJoinUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost-light btn-sm">Waitlist on WhatsApp ↗</a>`:""}
                  <button type="button" class="btn btn-ghost-light btn-sm" data-ics-slug="${s.slug}">📅 .ics</button>
                  <a href="${q(s)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost-light btn-sm">WhatsApp Share ↗</a>
                </div>
              </div>
            </article>
          `}).join("")}
      </div>
    </div>
  `,t.querySelectorAll("[data-ride-filter]").forEach(s=>{s.addEventListener("click",()=>{d.rideFilter=s.getAttribute("data-ride-filter"),U()})}),t.querySelectorAll("[data-toggle-roster]").forEach(s=>{s.addEventListener("click",()=>{const o=s.getAttribute("data-toggle-roster");d.expandedRosters[o]=!d.expandedRosters[o],U()})}),t.querySelectorAll("[data-open-rsvp]").forEach(s=>{s.addEventListener("click",()=>X(s.getAttribute("data-open-rsvp")))}),t.querySelectorAll("[data-ics-slug]").forEach(s=>{s.addEventListener("click",()=>{const o=B(s.getAttribute("data-ics-slug"));V(o),G(`📅 Downloaded ${o.slug}.ics`)})})}function F(){const t=document.getElementById("paddock"),e=d.paddockSearch.trim().toLowerCase();let a=Ae.filter(i=>{const r=d.paddockBrand==="all"||i.brand===d.paddockBrand,h=!e||i.name.toLowerCase().includes(e)||i.bike.toLowerCase().includes(e);return r&&h});a=[...a].sort((i,r)=>d.paddockSort==="rides"?r.rides-i.rides||r.kms-i.kms:d.paddockSort==="name"?i.name.localeCompare(r.name):r.kms-i.kms||r.rides-i.rides);const s=481;t.innerHTML=`
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">BROTHERHOOD PADDOCK · VERIFIED ODOMETER LOGS</span>
          <h2 id="paddock-heading" class="section-title">Riders & Garage Leaderboard</h2>
          <p class="section-sub">
            From 125cc daily commuters to a 1340cc Hayabusa — everyone rolls together under zero ego.
          </p>
        </div>
      </div>

      <div class="kpi-strip">
        <div class="kpi-box"><small>Leaderboard Riders</small><strong>10 Tracked</strong></div>
        <div class="kpi-box"><small>Completed Season Loops</small><strong>481 KM Top</strong></div>
        <div class="kpi-box"><small>Tamhini Pack Locked</small><strong>20 / 20 Bikes</strong></div>
        <div class="kpi-box"><small>Club Membership Fee</small><strong>₹0 Always</strong></div>
      </div>

      <div class="paddock-controls">
        <input
          type="search"
          class="search-input"
          id="paddock-search"
          placeholder="Search rider or machine (e.g. CB350, Hayabusa, Hunter)..."
          value="${c(d.paddockSearch)}"
          aria-label="Filter riders by name or motorcycle"
        />

        <div style="display:flex;flex-wrap:wrap;gap:0.45rem;" role="group" aria-label="Filter by machine class">
          ${[["all","All Bikes"],["re","Royal Enfield"],["honda","Honda"],["performance","Sport / Street"]].map(([i,r])=>`
            <button type="button" class="dark-filter-pill ${d.paddockBrand===i?"is-active":""}" data-brand="${i}">${r}</button>
          `).join("")}
        </div>

        <div style="display:flex;gap:0.4rem;" role="group" aria-label="Sort leaderboard">
          ${[["kms","Sort: Kms"],["rides","Sort: Rides"],["name","Sort: A–Z"]].map(([i,r])=>`
            <button type="button" class="dark-filter-pill ${d.paddockSort===i?"is-active":""}" data-sort="${i}">${r}</button>
          `).join("")}
        </div>
      </div>

      <div class="leaderboard-list">
        ${a.length?a.map((i,r)=>{const h=Math.round(i.kms/s*100);return`
                <div class="lb-row">
                  <span class="lb-rank">#${String(r+1).padStart(2,"0")}</span>
                  <div class="lb-rider">
                    <strong>${c(i.name)}</strong>
                    <small>${c(i.bike)}</small>
                  </div>
                  <div class="lb-bar-wrap" aria-hidden="true">
                    <div class="lb-bar-track"><div class="lb-bar-fill" style="width:${h}%"></div></div>
                    <small style="font-family:var(--font-mono);font-size:0.7rem;color:var(--ink-muted);">${i.rides} completed ride${i.rides>1?"s":""}</small>
                  </div>
                  <div style="font-family:var(--font-mono);font-weight:700;color:var(--milestone);">${i.kms} km</div>
                  <div class="lb-last" style="font-family:var(--font-mono);font-size:0.78rem;color:var(--ink-muted);text-align:right;">Last: ${c(i.lastRide)}</div>
                </div>
              `}).join(""):`<div class="kpi-box">No riders matched "<strong>${c(d.paddockSearch)}</strong>". Clear search to view all 10 paddock leaders.</div>`}
      </div>
    </div>
  `,document.getElementById("paddock-search").addEventListener("input",i=>{d.paddockSearch=i.target.value;const r=i.target.selectionStart;F();const h=document.getElementById("paddock-search");h&&(h.focus(),h.setSelectionRange(r,r))}),t.querySelectorAll("[data-brand]").forEach(i=>{i.addEventListener("click",()=>{d.paddockBrand=i.getAttribute("data-brand"),F()})}),t.querySelectorAll("[data-sort]").forEach(i=>{i.addEventListener("click",()=>{d.paddockSort=i.getAttribute("data-sort"),F()})})}function ce(){const t=document.getElementById("rules"),e=H.filter(s=>d.checkedGear.has(s.id)).length,a=e===H.length;t.innerHTML=`
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow eyebrow-dark">PRE-FLIGHT T-CLOCS & ATGATT BRIEFING</span>
          <h2 id="rules-heading" class="section-title">No Gear, No Rollout.</h2>
          <p class="section-sub section-sub-dark">
            Safety isn't optional at MOTO मित्र MANDAL. Tap each checklist item below before rolling out of Wakad or Kothrud.
          </p>
        </div>
      </div>

      <div class="rules-layout">
        <div class="atgatt-panel">
          <div class="atgatt-progress-bar">
            <div>
              <strong style="font-size:1.05rem;">Interactive Gear & Docs Gate</strong>
              <div style="font-size:0.84rem;color:var(--ink-muted-dark);">
                ${a?"🟢 Road-legal & cleared for flag-off!":"Tap items you have ready for Sunday morning"}
              </div>
            </div>
            <span class="pill ${a?"pill-open":"pill-planned"}" style="color:var(--ink-tarmac);">
              ${e}/${H.length} Ready
            </span>
          </div>

          <div class="gear-grid">
            ${H.map(s=>{const o=d.checkedGear.has(s.id);return`
                <button
                  type="button"
                  class="gear-tile ${o?"is-checked":""}"
                  data-gear-id="${s.id}"
                  aria-pressed="${o}"
                >
                  <div class="gear-tile-top">
                    <span>${c(s.label)}</span>
                    <span>${o?"✓":"○"}</span>
                  </div>
                  <small>${c(s.detail)}</small>
                </button>
              `}).join("")}
          </div>
        </div>

        <div class="waiver-stack">
          ${Te.map(s=>`
            <article class="waiver-card">
              <h3>${c(s.title)}</h3>
              <p>${c(s.body)}</p>
            </article>
          `).join("")}
        </div>
      </div>
    </div>
  `,t.querySelectorAll("[data-gear-id]").forEach(s=>{s.addEventListener("click",()=>{const o=s.getAttribute("data-gear-id");d.checkedGear.has(o)?d.checkedGear.delete(o):d.checkedGear.add(o),Pe([...d.checkedGear]),ce()})})}function X(t){d.drawerRideSlug=t,d.drawerSuccessRider=null,de(),document.getElementById("rsvp-backdrop").classList.add("is-open");const e=document.getElementById("rsvp-name");e&&e.focus()}function _(){d.drawerRideSlug=null,document.getElementById("rsvp-backdrop").classList.remove("is-open")}function de(){if(!d.drawerRideSlug)return;const t=B(d.drawerRideSlug),e=W(t),a=document.getElementById("drawer-title"),s=document.getElementById("drawer-body");if(a&&(a.textContent=t.title),d.drawerSuccessRider){const o=d.drawerSuccessRider,i=`Hi brotherhood! I've locked my slot for *${t.title}* (${t.shortDate}, ${t.flagOff}) on my *${o.bike}*${o.pillion?" (+pillion)":""}.`;s.innerHTML=`
      <div class="success-box">
        <strong style="font-size:1.12rem;display:block;color:#a7f5ca;">🎉 Spot Locked — ${e.length}/${t.capacity} Bikes</strong>
        <p style="margin:0.45rem 0 0;font-size:0.9rem;color:#e4f7ec;">
          <b>${c(o.name)}</b> · ${c(o.bike)}${o.pillion?" (+pillion)":""} has been added to the roster. See you sharp at ${c(t.flagOff)}!
        </p>
      </div>

      <div style="display:grid;gap:0.65rem;margin-top:0.5rem;">
        <button type="button" class="btn btn-milestone" id="drawer-ics-btn">📅 Add Ride to Calendar (.ics)</button>
        <a href="${q(t,i)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">
          Post Confirmation on WhatsApp ↗
        </a>
        <a href="${R.whatsappJoinUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost-dark">
          Join Official WhatsApp Riders Group ↗
        </a>
        <button type="button" class="btn btn-ghost-dark" id="drawer-done-btn">Done · Back to Rides</button>
      </div>
    `,document.getElementById("drawer-ics-btn").addEventListener("click",()=>{V(t),G(`📅 Saved ${t.slug}.ics`)}),document.getElementById("drawer-done-btn").addEventListener("click",_);return}s.innerHTML=`
    <p style="margin:0;font-size:0.88rem;color:var(--ink-muted);">
      📅 ${c(t.dateDisplay)} · Flag-off ${c(t.flagOff)} · <strong style="color:#6fe3a3;">${e.length}/${t.capacity} bikes confirmed</strong>
    </p>

    <form id="rsvp-form" novalidate>
      <div id="rsvp-error" class="error-banner" hidden></div>

      <div class="form-field">
        <label for="rsvp-name">Your name *</label>
        <input id="rsvp-name" name="name" type="text" required class="form-input" placeholder="e.g. Rohan K." />
      </div>

      <div class="form-field">
        <label for="rsvp-phone">Mobile (WhatsApp) *</label>
        <input id="rsvp-phone" name="phone" type="tel" required class="form-input" placeholder="10-digit WhatsApp number" />
        <small style="font-size:0.75rem;color:var(--ink-muted);">Visible only to ride organisers for morning assembly coordination.</small>
      </div>

      <div class="form-field">
        <label for="rsvp-bike">Motorcycle *</label>
        <input id="rsvp-bike" name="bike" type="text" required class="form-input" placeholder="e.g. Honda CB350 / Himalayan 411" />
        <div class="bike-quick-chips" aria-label="Quick bike suggestions">
          ${Me.slice(0,6).map(o=>`<button type="button" class="bike-chip" data-pick-bike="${c(o)}">${c(o)}</button>`).join("")}
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.6rem;margin-bottom:0.9rem;">
        <div class="form-field" style="margin-bottom:0;">
          <label for="rsvp-bday-day">Birthday Day (Optional)</label>
          <select id="rsvp-bday-day" class="form-select">
            <option value="">Day</option>
            ${Array.from({length:31},(o,i)=>`<option value="${i+1}">${i+1}</option>`).join("")}
          </select>
        </div>
        <div class="form-field" style="margin-bottom:0;">
          <label for="rsvp-bday-month">Month</label>
          <select id="rsvp-bday-month" class="form-select">
            <option value="">Month</option>
            ${Le.map(o=>`<option value="${o}">${o}</option>`).join("")}
          </select>
        </div>
      </div>

      <div style="font-size:0.8rem;font-weight:700;margin-bottom:0.45rem;color:var(--milestone);">Mandatory ATGATT Check:</div>
      <div class="drawer-gear-row">
        <label class="drawer-gear-item"><input type="checkbox" name="gear" checked /> Full-Face Helmet</label>
        <label class="drawer-gear-item"><input type="checkbox" name="gear" checked /> Riding Jacket & Gloves</label>
        <label class="drawer-gear-item"><input type="checkbox" name="gear" checked /> Knee Guards & Boots</label>
        <label class="drawer-gear-item"><input type="checkbox" name="gear" checked /> DigiLocker Docs + T-CLOCS</label>
      </div>

      <label class="checkbox-row">
        <input type="checkbox" id="rsvp-pillion" />
        <span>Bringing a pillion (pillion will also wear full riding gear)</span>
      </label>

      <label class="checkbox-row">
        <input type="checkbox" id="rsvp-waiver" required />
        <span>I've read and accept the ride rules. I'm joining voluntarily at my own risk, and the group, organiser, and other riders are not responsible for any accident, injury, or loss.</span>
      </label>

      <button type="submit" class="btn btn-primary" style="width:100%;">Count me in 🏍️</button>
    </form>
  `,s.querySelectorAll("[data-pick-bike]").forEach(o=>{o.addEventListener("click",()=>{const i=document.getElementById("rsvp-bike");i&&(i.value=o.getAttribute("data-pick-bike"),i.focus())})}),document.getElementById("rsvp-form").addEventListener("submit",o=>{o.preventDefault();const i=document.getElementById("rsvp-error"),r=document.getElementById("rsvp-name").value.trim(),h=document.getElementById("rsvp-phone").value.replace(/\D+/g,""),p=document.getElementById("rsvp-bike").value.trim(),l=document.getElementById("rsvp-pillion").checked,m=document.getElementById("rsvp-waiver").checked,f=[...s.querySelectorAll('input[name="gear"]')].every(v=>v.checked),y=v=>{i.textContent=v,i.hidden=!1};if(r.length<2)return y("Please enter your rider name.");if(h.length<10)return y("Please enter a valid 10-digit WhatsApp mobile number.");if(p.length<2)return y("Please enter your motorcycle model.");if(!f)return y("All 4 mandatory ATGATT & DigiLocker gear checks must be confirmed.");if(!m)return y("Please accept the informal ride rules and risk waiver.");const u={name:r,bike:p,pillion:l},g=d.customRsvps[t.slug]||[];d.customRsvps[t.slug]=[...g,u],Be(d.customRsvps),d.expandedRosters[t.slug]=!0,d.drawerSuccessRider=u,K(),U(),de(),G(`🏍️ Spot confirmed for ${r}!`)})}function Ie(){setInterval(()=>{const t=B(d.featuredSlug),e=re(t.isoStart),a=document.getElementById("hero-countdown");if(!a)return;const s=a.querySelector('[data-cd="days"]'),o=a.querySelector('[data-cd="hours"]'),i=a.querySelector('[data-cd="mins"]'),r=a.querySelector('[data-cd="secs"]');s&&(s.textContent=e.days),o&&(o.textContent=e.hours),i&&(i.textContent=e.mins),r&&(r.textContent=e.secs)},1e3)}function Ne(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const e=new Re({duration:1.05,smoothWheel:!0});function a(s){e.raf(s),requestAnimationFrame(a)}requestAnimationFrame(a)}Oe();K();z();U();F();ce();Ie();Ne();
