import{g as U,E as k,a as Y,s as $,b as f,c as A,t as g,j as s,V as y,C as X,H as J,T as K,e as D,f as O,h as L,i as E,k as Q,l as Z,m as ee,n as ae,o as te,p as ne,R as I,q as d,v as u,w as p}from"./vendors.b09379e9.js";(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))e(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&e(n)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function e(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();var re=`
/* H5 端隐藏 TabBar 空图标（只隐藏没有 src 的图标） */
.weui-tabbar__icon:not([src]),
.weui-tabbar__icon[src=''] {
  display: none !important;
}

.weui-tabbar__item:has(.weui-tabbar__icon:not([src])) .weui-tabbar__label,
.weui-tabbar__item:has(.weui-tabbar__icon[src='']) .weui-tabbar__label {
  margin-top: 0 !important;
}

/* Vite 错误覆盖层无法选择文本的问题 */
vite-error-overlay {
  /* stylelint-disable-next-line property-no-vendor-prefix */
  -webkit-user-select: text !important;
}

vite-error-overlay::part(window) {
  max-width: 90vw;
  padding: 10px;
}

.taro_page {
  overflow: auto;
}

::-webkit-scrollbar {
  width: 4px;
  height: 4px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 2px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 0, 0, 0.3);
}

/* H5 导航栏页面自动添加顶部间距 */
body.h5-navbar-visible .taro_page {
  padding-top: 44px;
}
`,ie=`
/* PC 宽屏适配 - 基础布局 */
@media (min-width: 769px) {
  html {
    font-size: 15px !important;
  }

  body {
    background-color: #f3f4f6 !important;
    display: flex !important;
    justify-content: center !important;
    align-items: center !important;
    min-height: 100vh !important;
  }
}
`,oe=`
/* PC 宽屏适配 - 手机框样式（有 TabBar 页面） */
@media (min-width: 769px) {
  .taro-tabbar__container {
    width: 375px !important;
    max-width: 375px !important;
    height: calc(100vh - 40px) !important;
    max-height: 900px !important;
    background-color: #fff !important;
    transform: translateX(0) !important;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.1) !important;
    border-radius: 20px !important;
    overflow: hidden !important;
    position: relative !important;
  }

  .taro-tabbar__panel {
    height: 100% !important;
    overflow: auto !important;
  }
}

/* PC 宽屏适配 - 手机框样式（无 TabBar 页面，通过 JS 添加 no-tabbar 类） */
@media (min-width: 769px) {
  body.no-tabbar #app {
    width: 375px !important;
    max-width: 375px !important;
    height: calc(100vh - 40px) !important;
    max-height: 900px !important;
    background-color: #fff !important;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.1) !important;
    border-radius: 20px !important;
    overflow: hidden !important;
    position: relative !important;
    transform: translateX(0) !important;
  }

  body.no-tabbar #app .taro_router {
    height: 100% !important;
    overflow: auto !important;
  }
}
`;function se(){var o=document.createElement("style");o.innerHTML=re+ie+oe,document.head.appendChild(o)}function ue(){var o=function(){var e=!!document.querySelector(".taro-tabbar__container");document.body.classList.toggle("no-tabbar",!e)};o();var a=new MutationObserver(o);a.observe(document.body,{childList:!0,subtree:!0})}function ce(){se(),ue()}function le(){var o=U();if(o===k.WEAPP||o===k.TT)try{var a=Y(),t=a.miniProgram.envVersion;console.log("[Debug] envVersion:",t),t!=="release"&&$({enableDebug:!0})}catch(e){console.error("[Debug] 开启调试模式失败:",e)}}var de={visible:!1,title:"",bgColor:"#ffffff",textStyle:"black",navStyle:"default",transparent:"none",leftIcon:"none"},pe=function(){var a,t=D();return(t==null||(a=t.config)===null||a===void 0?void 0:a.window)||{}},ge=function(){var a,t,e=(a=D())===null||a===void 0||(a=a.config)===null||a===void 0?void 0:a.tabBar;return new Set((e==null||(t=e.list)===null||t===void 0?void 0:t.map(function(i){return i.pagePath}))||[])},ve=function(a,t,e){if(!a)return"none";var i=a==="pages/index/index"||a==="/pages/index/index",r=t.has(a),n=e>1;return r||i?"none":n?"back":"home"},be=function(){var a=f.useState(de),t=A(a,2),e=t[0],i=t[1],r=f.useState(0),n=A(r,2),N=n[0],R=n[1],T=f.useCallback(function(){var c=g.getCurrentPages(),l=c[c.length-1],w=(l==null?void 0:l.route)||"",v=(l==null?void 0:l.config)||{},b=pe(),P=ge(),G=w==="pages/index/index"||w==="/pages/index/index",q=P.has(w),F=P.size<=1&&c.length<=1&&(G||q);i({visible:!F,title:v.navigationBarTitleText||b.navigationBarTitleText||"",bgColor:v.navigationBarBackgroundColor||b.navigationBarBackgroundColor||"#ffffff",textStyle:v.navigationBarTextStyle||b.navigationBarTextStyle||"black",navStyle:v.navigationStyle||b.navigationStyle||"default",transparent:v.transparentTitle||b.transparentTitle||"none",leftIcon:F?"none":ve(w,P,c.length)})},[]);g.useDidShow(function(){T()}),g.usePageScroll(function(c){var l=c.scrollTop;e.transparent==="auto"&&R(Math.min(l/100,1))}),f.useEffect(function(){var c=document.querySelector("title")||document.head,l=new MutationObserver(function(){return T()});return l.observe(c,{subtree:!0,childList:!0,characterData:!0}),function(){return l.disconnect()}},[T]);var C=e.visible&&e.navStyle!=="custom";if(f.useEffect(function(){C?document.body.classList.add("h5-navbar-visible"):document.body.classList.remove("h5-navbar-visible")},[C]),!C)return s.jsx(s.Fragment,{});var S=e.textStyle==="white"?"#fff":"#333",V=e.textStyle==="white"?"text-white":"text-gray-800",M=function(){return e.transparent==="always"?{backgroundColor:"transparent"}:e.transparent==="auto"?{backgroundColor:e.bgColor,opacity:N}:{backgroundColor:e.bgColor}},W=function(){return g.navigateBack()},z=function(){return g.reLaunch({url:"/pages/index/index"})};return s.jsxs(s.Fragment,{children:[s.jsxs(y,{className:"fixed top-0 left-0 right-0 h-11 flex items-center justify-center z-1000",style:M(),children:[e.leftIcon==="back"&&s.jsx(y,{className:"absolute left-2 top-1_f2 -translate-y-1_f2 p-1 flex items-center justify-center",onClick:W,children:s.jsx(X,{size:24,color:S})}),e.leftIcon==="home"&&s.jsx(y,{className:"absolute left-2 top-1_f2 -translate-y-1_f2 p-1 flex items-center justify-center",onClick:z,children:s.jsx(J,{size:22,color:S})}),s.jsx(K,{className:"text-base font-medium max-w-3_f5 truncate ".concat(V),children:e.title})]}),s.jsx(y,{className:"h-11 shrink-0"})]})},fe=function(a){var t=a.children;return s.jsxs(s.Fragment,{children:[s.jsx(be,{}),t]})},he=function(a){var t=a.children;return g.useLaunch(function(){le(),ce()}),s.jsx(fe,{children:t})},me=function(a){var t=a.children;return s.jsx(he,{children:t})},m=O.__taroAppConfig={router:{},pages:["pages/index/index","pages/lottery/index","pages/cases/index","pages/projects/index","pages/profile/index","pages/admin/index","pages/brand/index"],window:{backgroundTextStyle:"dark",navigationBarBackgroundColor:"#0c0c0c",navigationBarTitleText:"变美研究所",navigationBarTextStyle:"white",backgroundColor:"#0c0c0c"},tabBar:{color:"#666666",selectedColor:"#d4af37",backgroundColor:"#0c0c0c",borderStyle:"black",list:[{pagePath:"pages/index/index",text:"首页",iconPath:"./assets/tabbar/home.png",selectedIconPath:"./assets/tabbar/home-active.png"},{pagePath:"pages/cases/index",text:"案例",iconPath:"./assets/tabbar/cases.png",selectedIconPath:"./assets/tabbar/cases-active.png"},{pagePath:"pages/projects/index",text:"项目",iconPath:"./assets/tabbar/projects.png",selectedIconPath:"./assets/tabbar/projects-active.png"},{pagePath:"pages/profile/index",text:"我的",iconPath:"./assets/tabbar/profile.png",selectedIconPath:"./assets/tabbar/profile-active.png"}]}},x=[],_=[];x[0]="/static/images/home.png";_[0]="/static/images/home-active.png";x[1]="/static/images/cases.png";_[1]="/static/images/cases-active.png";x[2]="/static/images/projects.png";_[2]="/static/images/projects-active.png";x[3]="/static/images/profile.png";_[3]="/static/images/profile-active.png";var j=m.tabBar.list;for(var h=0;h<j.length;h++){var B=j[h];B.iconPath&&(B.iconPath=x[h]),B.selectedIconPath&&(B.selectedIconPath=_[h])}m.routes=[Object.assign({path:"pages/index/index",load:function(){var o=d(u().m(function t(e,i){var r;return u().w(function(n){for(;;)switch(n.n){case 0:return n.n=1,p(()=>import("./index.6715ba54.js"),["js/index.6715ba54.js","js/vendors.b09379e9.js","css/vendors.8886af03.css","css/index.0c27ba10.css"]);case 1:return r=n.v,n.a(2,[r,e,i])}},t)}));function a(t,e){return o.apply(this,arguments)}return a}()},{navigationBarTitleText:"变美研究所",navigationBarBackgroundColor:"#0c0c0c",navigationBarTextStyle:"white"}),Object.assign({path:"pages/lottery/index",load:function(){var o=d(u().m(function t(e,i){var r;return u().w(function(n){for(;;)switch(n.n){case 0:return n.n=1,p(()=>import("./index.66e56996.js"),["js/index.66e56996.js","js/vendors.b09379e9.js","css/vendors.8886af03.css","js/common.9e21bcef.js","css/index.e3b0c442.css"]);case 1:return r=n.v,n.a(2,[r,e,i])}},t)}));function a(t,e){return o.apply(this,arguments)}return a}()},{navigationBarTitleText:"幸运抽奖",navigationBarBackgroundColor:"#0c0c0c",navigationBarTextStyle:"white"}),Object.assign({path:"pages/cases/index",load:function(){var o=d(u().m(function t(e,i){var r;return u().w(function(n){for(;;)switch(n.n){case 0:return n.n=1,p(()=>import("./index.c3180147.js"),["js/index.c3180147.js","js/vendors.b09379e9.js","css/vendors.8886af03.css","css/index.1ec7f785.css"]);case 1:return r=n.v,n.a(2,[r,e,i])}},t)}));function a(t,e){return o.apply(this,arguments)}return a}()},{navigationBarTitleText:"案例",navigationBarBackgroundColor:"#0c0c0c",navigationBarTextStyle:"white"}),Object.assign({path:"pages/projects/index",load:function(){var o=d(u().m(function t(e,i){var r;return u().w(function(n){for(;;)switch(n.n){case 0:return n.n=1,p(()=>import("./index.1239ef9c.js"),["js/index.1239ef9c.js","js/vendors.b09379e9.js","css/vendors.8886af03.css","css/index.e3b0c442.css"]);case 1:return r=n.v,n.a(2,[r,e,i])}},t)}));function a(t,e){return o.apply(this,arguments)}return a}()},{navigationBarTitleText:"项目",navigationBarBackgroundColor:"#0c0c0c",navigationBarTextStyle:"white"}),Object.assign({path:"pages/profile/index",load:function(){var o=d(u().m(function t(e,i){var r;return u().w(function(n){for(;;)switch(n.n){case 0:return n.n=1,p(()=>import("./index.e8d666ea.js"),["js/index.e8d666ea.js","js/vendors.b09379e9.js","css/vendors.8886af03.css","js/common.9e21bcef.js","css/index.e3b0c442.css"]);case 1:return r=n.v,n.a(2,[r,e,i])}},t)}));function a(t,e){return o.apply(this,arguments)}return a}()},{navigationBarTitleText:"我的",navigationBarBackgroundColor:"#0c0c0c",navigationBarTextStyle:"white"}),Object.assign({path:"pages/admin/index",load:function(){var o=d(u().m(function t(e,i){var r;return u().w(function(n){for(;;)switch(n.n){case 0:return n.n=1,p(()=>import("./index.05e767fd.js"),["js/index.05e767fd.js","js/vendors.b09379e9.js","css/vendors.8886af03.css","js/common.9e21bcef.js","css/index.e3b0c442.css"]);case 1:return r=n.v,n.a(2,[r,e,i])}},t)}));function a(t,e){return o.apply(this,arguments)}return a}()},{navigationBarTitleText:"后台管理",navigationBarBackgroundColor:"#111827",navigationBarTextStyle:"white",backgroundColor:"#111827",enablePullDownRefresh:!1}),Object.assign({path:"pages/brand/index",load:function(){var o=d(u().m(function t(e,i){var r;return u().w(function(n){for(;;)switch(n.n){case 0:return n.n=1,p(()=>import("./index.705ef0e0.js"),["js/index.705ef0e0.js","js/vendors.b09379e9.js","css/vendors.8886af03.css","css/index.e3b0c442.css"]);case 1:return r=n.v,n.a(2,[r,e,i])}},t)}));function a(t,e){return o.apply(this,arguments)}return a}()},{navigationBarTitleText:"关于我们"})];Object.assign(L,{findDOMNode:E.findDOMNode,render:E.render,unstable_batchedUpdates:E.unstable_batchedUpdates});Q();var xe=Z(me,I,L,m),H=ee({window:O});ae(m,H);te(H,xe,m,I);ne({designWidth:750,deviceRatio:{375:2,640:1.17,750:1,828:.905},baseFontSize:20,unitPrecision:void 0,targetUnit:void 0});
