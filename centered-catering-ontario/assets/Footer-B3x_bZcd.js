import{r as d,u,j as e,m as n}from"./index-Bzl7gG8y.js";const a=[{id:"f1",url:"./img/chicken-plated.webp",borderRadius:"0px 0px 0px 80px",alt:"Plated chicken dinner"},{id:"f2",url:"./img/salads-gold.webp",borderRadius:"0px 80px 0px 0px",alt:"House salads on gold plates"},{id:"f3",url:"./img/shrimp-toast.webp",borderRadius:"0px 0px 0px 80px",alt:"Shrimp toasts with salsa"},{id:"f4",url:"./img/table-flowers.webp",borderRadius:"0px 0px 0px 80px",alt:"Event table with sunflowers"},{id:"f5",url:"./img/chef-salad.webp",borderRadius:"0px 80px 0px 0px",alt:"Plated salad course"},{id:"f6",url:"./img/chicken-close.webp",borderRadius:"0px 0px 0px 80px",alt:"Chicken in cream sauce"},{id:"f7",url:"./img/salad-close.webp",borderRadius:"0px 80px 0px 0px",alt:"Salad with croutons"},{id:"f8",url:"./img/chicken-gold.webp",borderRadius:"0px 0px 0px 80px",alt:"Plated chicken with flowers"}],f=[{name:"Home",href:"#home"},{name:"About Us",href:"#about"},{name:"Services",href:"#services"},{name:"Menu",href:"#menu"},{name:"How We Serve",href:"#packages"},{name:"Gallery",href:"#gallery"}],g=[{name:"Birthdays & Brunch",href:"#booking"},{name:"Dinner Parties",href:"#booking"},{name:"Corporate Events",href:"#booking"},{name:"Baby Showers",href:"#booking"},{name:"Banquets",href:"#booking"},{name:"Buffet or Plated",href:"#booking"}],l={hidden:{opacity:0,y:60},visible:{opacity:1,y:0,transition:{duration:.9,ease:[.16,1,.3,1]}}},r={hidden:{opacity:0,y:38,scale:.94,filter:"blur(4px)"},visible:{opacity:1,y:0,scale:1,filter:"blur(0px)",transition:{duration:.75,ease:[.16,1,.3,1]}}};function F(){const c=d.useRef(null),o=u(c,{once:!0,amount:.15}),[x,m]=d.useState(()=>typeof window<"u"?window.innerWidth/1600:1),[p,y]=d.useState(()=>typeof window<"u"?window.innerWidth<1024:!1);d.useEffect(()=>{const i=()=>{const t=window.innerWidth;m(t/1600),y(t<1024)};return i(),window.addEventListener("resize",i),()=>window.removeEventListener("resize",i)},[]);const h=()=>{const i=document.getElementById("booking");i?i.scrollIntoView({behavior:"smooth"}):window.scrollTo({top:document.body.scrollHeight,behavior:"smooth"})},s=i=>{if(i==="#"){window.scrollTo({top:0,behavior:"smooth"});return}const t=document.querySelector(i);t&&t.scrollIntoView({behavior:"smooth"})};return e.jsxs("footer",{ref:c,id:"footer",style:{width:"100%",backgroundColor:"#0C5753",position:"relative",overflow:"hidden",...p?{minHeight:"auto",padding:"60px 20px 40px"}:{height:`${742*x}px`}},children:[e.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Cherry+Cream+Soda&family=Inter+Tight:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap');

        /* Footer Link Hover Animations */
        .footer-nav-link {
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          transition: transform 0.22s ease, opacity 0.22s ease;
        }

        .footer-nav-link:hover {
          transform: translateX(4px);
        }

        .footer-nav-link:hover .footer-dot {
          background-color: #FFFFFF !important;
          transform: scale(1.15);
        }

        .footer-nav-link:hover .footer-link-text {
          color: #FFFFFF !important;
        }

        /* Social Icon Hover Micro-animation */
        .footer-social-btn {
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1),
                      background-color 0.25s ease,
                      box-shadow 0.25s ease;
        }

        .footer-social-btn:hover {
          transform: translateY(-3px) scale(1.08);
          background-color: #9D2F2F !important;
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.2);
        }

        /* CTA Button Interactive Micro-animations (Matching Header Explore Our Menu) */
        .footer-quote-btn {
          cursor: pointer;
          border-radius: 0px !important;
          background-color: #FFFFFF;
          border: 1px solid #FFFFFF;
          color: #0C5753;
          box-sizing: border-box;
          outline: none;
          position: relative;
          overflow: hidden;
          user-select: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transform: translate3d(0, 0, 0);
          transition: background-color 0.45s cubic-bezier(0.16, 1, 0.3, 1),
                      border-color 0.45s cubic-bezier(0.16, 1, 0.3, 1),
                      color 0.45s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.45s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: background-color, transform;
        }

        .footer-quote-btn:hover {
          border-radius: 0px !important;
          background-color: transparent !important;
          border-color: #FFFFFF !important;
          color: #FFFFFF !important;
          transform: translate3d(0, -2px, 0);
          box-shadow: 0 10px 24px -6px rgba(0, 0, 0, 0.28);
        }
        .footer-quote-btn:active {
          transform: translate3d(0, 0.5px, 0) scale(0.98);
        }

        /* Rolling text on button hover */
        .footer-quote-btn .quote-btn-track {
          position: relative;
          overflow: hidden;
          display: inline-block;
          height: 26px;
          line-height: 26px;
        }

        .footer-quote-btn .quote-btn-primary {
          display: block;
          white-space: nowrap;
          transform: translate3d(0, 0%, 0);
          opacity: 1;
          transition: transform 0.48s cubic-bezier(0.16, 1, 0.3, 1),
                      opacity 0.38s ease,
                      color 0.45s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: transform, opacity;
        }

        .footer-quote-btn .quote-btn-secondary {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          white-space: nowrap;
          transform: translate3d(0, 120%, 0);
          opacity: 0;
          transition: transform 0.48s cubic-bezier(0.16, 1, 0.3, 1),
                      opacity 0.38s ease,
                      color 0.45s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: transform, opacity;
        }

        .footer-quote-btn:hover .quote-btn-primary {
          transform: translate3d(0, -120%, 0);
          opacity: 0;
        }

        .footer-quote-btn:hover .quote-btn-secondary {
          transform: translate3d(0, 0%, 0);
          opacity: 1;
          color: #FFFFFF !important;
        }

        /* Bottom Images Hover Zoom */
        .footer-gallery-img {
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), filter 0.35s ease;
        }

        .footer-gallery-card:hover .footer-gallery-img {
          transform: scale(1.08);
          filter: brightness(1.08);
        }

        /* Desktop Infinite Slider Animation (8 items × 208px pitch = 1664px) */
        @keyframes footerSlideInfinite {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-1664px, 0, 0);
          }
        }

        .footer-slider-track {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 16px;
          width: max-content;
          animation: footerSlideInfinite 32s linear infinite;
          will-change: transform;
        }

        .footer-slider-track:hover {
          animation-play-state: paused;
        }

        /* Mobile Infinite Slider Animation (8 items × 152px pitch = 1216px) */
        @keyframes footerSlideInfiniteMobile {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-1216px, 0, 0);
          }
        }

        .footer-slider-track-mobile {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 12px;
          width: max-content;
          animation: footerSlideInfiniteMobile 24s linear infinite;
          will-change: transform;
        }

        .footer-slider-track-mobile:hover {
          animation-play-state: paused;
        }

        /* Mobile Scrollbar Hide */
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}),e.jsx("svg",{style:{position:"absolute",width:"1694px",height:"1130px",left:"calc(50% - 1694px / 2)",top:"calc(50% - 1130px / 2 + 48px)",opacity:.06,pointerEvents:"none",zIndex:1},viewBox:"0 0 1694 1130",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:e.jsxs("g",{stroke:"#FFFFFF",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("path",{d:"M220 180 C220 110, 340 110, 340 180 Z M210 180 H350 M280 95 V110"}),e.jsx("circle",{cx:"280",cy:"85",r:"10"}),e.jsx("path",{d:"M1420 160 C1420 90, 1540 90, 1540 160 Z M1410 160 H1550"}),e.jsx("circle",{cx:"1480",cy:"75",r:"10"}),e.jsx("path",{d:"M180 840 C180 770, 300 770, 300 840 Z M170 840 H310"}),e.jsx("circle",{cx:"240",cy:"755",r:"10"}),e.jsx("path",{d:"M600 240 L620 300 H580 Z M600 300 V340 M580 340 H620"}),e.jsx("path",{d:"M1094 240 L1114 300 H1074 Z M1094 300 V340 M1074 340 H1114"}),e.jsx("path",{d:"M680 480 C680 430, 1014 430, 1014 480 Z M640 480 H1054 M720 480 L700 580 M974 480 L994 580"}),e.jsx("path",{d:"M800 360 H894 V390 H800 Z M810 390 H884 V420 H810 Z M837 420 V440 M820 440 H874"}),e.jsx("circle",{cx:"847",cy:"565",r:"340",strokeDasharray:"8 8"}),e.jsx("circle",{cx:"847",cy:"565",r:"500",strokeDasharray:"14 14"})]})}),p?e.jsxs("div",{style:{width:"100%",maxWidth:"680px",margin:"0 auto",display:"flex",flexDirection:"column",gap:"36px",position:"relative",zIndex:3,boxSizing:"border-box"},children:[e.jsxs(n.div,{variants:l,initial:"hidden",animate:o?"visible":"hidden",style:{display:"flex",flexDirection:"column",alignItems:"flex-start",gap:"16px"},children:[e.jsx(n.div,{variants:r,initial:"hidden",animate:o?"visible":"hidden",style:{width:"auto",alignSelf:"flex-start",height:"48px",backgroundColor:"#FFFFFF",padding:"14px 16px",boxSizing:"border-box",display:"flex",alignItems:"center",justifyContent:"center"},children:e.jsx("span",{style:{fontFamily:"'Cherry Cream Soda', cursive, sans-serif",fontSize:"26px",lineHeight:"20px",color:"#0C5753",textTransform:"capitalize",whiteSpace:"nowrap"},children:"Centered Catering"})}),e.jsx("p",{style:{margin:0,fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontSize:"15px",lineHeight:"22px",color:"#F6EAD9"},children:"Soul food, Mexican, BBQ, Italian, Asian and Caribbean catering from Ontario, CA. Love and elegance through food. centeredcateringandevents@gmail.com"}),e.jsxs("div",{style:{display:"flex",flexDirection:"row",gap:"10px",paddingTop:"4px"},children:[e.jsx("a",{href:"https://www.facebook.com/centeredcatering",target:"_blank",rel:"noreferrer",className:"footer-social-btn",style:{width:"44px",height:"44px",backgroundColor:"#137069",borderRadius:"0px 10px"},"aria-label":"Facebook",children:e.jsx("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"#FFFFFF",children:e.jsx("path",{d:"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"})})}),e.jsx("a",{href:"https://www.instagram.com/centeredcateringandevents/",target:"_blank",rel:"noreferrer",className:"footer-social-btn",style:{width:"44px",height:"44px",backgroundColor:"#137069",borderRadius:"10px 0px"},"aria-label":"Instagram",children:e.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"#FFFFFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"5",ry:"5"}),e.jsx("path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"}),e.jsx("line",{x1:"17.5",y1:"6.5",x2:"17.51",y2:"6.5"})]})}),e.jsx("a",{href:"mailto:centeredcateringandevents@gmail.com",className:"footer-social-btn",style:{width:"44px",height:"44px",backgroundColor:"#137069",borderRadius:"0px 10px"},"aria-label":"Email centeredcateringandevents@gmail.com",children:e.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"#FFFFFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}),e.jsx("path",{d:"m22 7-10 6L2 7"})]})})]})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"24px",paddingTop:"8px"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"14px"},children:[e.jsx(n.h3,{variants:r,initial:"hidden",animate:o?"visible":"hidden",style:{margin:0,fontFamily:"'Cherry Cream Soda', cursive, sans-serif",fontSize:"19px",lineHeight:"26px",color:"#FFFFFF"},children:"Quick Links"}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"10px"},children:f.map((i,t)=>e.jsxs("div",{onClick:()=>s(i.href),className:"footer-nav-link",children:[e.jsx("div",{className:"footer-dot",style:{width:"8px",height:"8px",backgroundColor:t===0?"#FFFFFF":"#FFA98A",borderRadius:"2px",flexShrink:0,transition:"background-color 0.2s, transform 0.2s"}}),e.jsx("span",{className:"footer-link-text",style:{fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontSize:"15px",lineHeight:"22px",color:t===0?"#FFFFFF":"#FFA98A",textTransform:"capitalize",transition:"color 0.2s"},children:i.name})]},i.name))})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"14px"},children:[e.jsx(n.h3,{variants:r,initial:"hidden",animate:o?"visible":"hidden",style:{margin:0,fontFamily:"'Cherry Cream Soda', cursive, sans-serif",fontSize:"19px",lineHeight:"26px",color:"#FFFFFF"},children:"Events"}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"10px"},children:g.map(i=>e.jsxs("div",{onClick:()=>s(i.href),className:"footer-nav-link",children:[e.jsx("div",{className:"footer-dot",style:{width:"8px",height:"8px",backgroundColor:"#FFA98A",borderRadius:"2px",flexShrink:0,transition:"background-color 0.2s, transform 0.2s"}}),e.jsx("span",{className:"footer-link-text",style:{fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontSize:"15px",lineHeight:"22px",color:"#FFA98A",textTransform:"capitalize",transition:"color 0.2s"},children:i.name})]},i.name))})]})]}),e.jsx("div",{style:{width:"100%",height:"1px",backgroundColor:"#116660",margin:"8px 0"}}),e.jsxs(n.div,{variants:r,initial:"hidden",animate:o?"visible":"hidden",style:{display:"flex",flexDirection:"column",gap:"16px",alignItems:"flex-start"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"4px"},children:[e.jsx("span",{style:{fontFamily:"'Cherry Cream Soda', cursive, sans-serif",fontSize:"22px",lineHeight:"28px",color:"#FFFFFF"},children:"Call or text us"}),e.jsx("span",{style:{fontFamily:"'Cherry Cream Soda', cursive, sans-serif",fontSize:"22px",lineHeight:"28px",color:"#FFFFFF"},children:e.jsx("a",{href:"tel:+15623878890",style:{color:"inherit",textDecoration:"none",display:"inline-block",minHeight:"48px",lineHeight:"48px"},children:"(562) 387-8890"})})]}),e.jsx("button",{onClick:h,className:"footer-quote-btn",style:{width:"100%",height:"52px",padding:"14px 22px"},children:e.jsxs("div",{className:"quote-btn-track",style:{width:"100%"},children:[e.jsx("span",{className:"quote-btn-primary",style:{fontFamily:"'Inter Tight', sans-serif",fontSize:"18px",fontWeight:500,color:"inherit",textAlign:"center"},children:"Let’s Talk"}),e.jsx("span",{className:"quote-btn-secondary",style:{fontFamily:"'Inter Tight', sans-serif",fontSize:"18px",fontWeight:500,color:"inherit",textAlign:"center"},children:"Let’s Talk"})]})})]}),e.jsx(n.div,{variants:l,initial:"hidden",animate:o?"visible":"hidden",style:{width:"100%",overflow:"hidden",paddingBottom:"8px"},children:e.jsx("div",{className:"footer-slider-track-mobile",children:[...a,...a,...a].map((i,t)=>e.jsx("div",{className:"footer-gallery-card",style:{width:"140px",height:"140px",borderRadius:i.borderRadius,overflow:"hidden",flex:"none",backgroundColor:"#08403C",cursor:"pointer"},children:e.jsx("img",{src:i.url,alt:i.alt,className:"footer-gallery-img",style:{width:"100%",height:"100%",objectFit:"cover",display:"block",borderRadius:i.borderRadius}})},`mobile-${i.id}-${t}`))})}),e.jsxs("div",{style:{textAlign:"center",fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontSize:"13px",color:"#FFA98A",paddingTop:"8px"},children:["© ",new Date().getFullYear()," Centered Catering & Events. Design concept by Websmith for Centered Catering & Events. Not the official site."]})]}):e.jsxs("div",{style:{width:"1600px",height:"742px",position:"absolute",left:0,top:0,transform:`scale(${x})`,transformOrigin:"top left",backgroundColor:"#0C5753"},children:[e.jsxs(n.div,{variants:l,initial:"hidden",animate:o?"visible":"hidden",style:{position:"absolute",width:"492px",height:"188px",left:"80px",top:"80px",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px",gap:"30px",zIndex:3},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px",gap:"16px",width:"492px",height:"124px",flex:"none",order:0,alignSelf:"stretch",flexGrow:0},children:[e.jsx(n.div,{variants:r,initial:"hidden",animate:o?"visible":"hidden",style:{width:"auto",alignSelf:"flex-start",height:"48px",backgroundColor:"#FFFFFF",padding:"14px 16px",boxSizing:"border-box",display:"flex",flexDirection:"row",justifyContent:"center",alignItems:"center",gap:"10px",flex:"none",order:0,flexGrow:0},children:e.jsx("span",{style:{height:"20px",fontFamily:"'Cherry Cream Soda', cursive, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"26px",lineHeight:"20px",textTransform:"capitalize",color:"#0C5753",whiteSpace:"nowrap",textAlign:"center"},children:"Centered Catering"})}),e.jsx("p",{style:{margin:0,width:"492px",height:"60px",fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"16px",lineHeight:"20px",color:"#F6EAD9",flex:"none",order:1,alignSelf:"stretch",flexGrow:0},children:"Soul food, Mexican, BBQ, Italian, Asian and Caribbean catering from Ontario, CA. Love and elegance through food. centeredcateringandevents@gmail.com"})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"row",alignItems:"center",padding:"0px",gap:"10px",width:"170px",height:"50px",flex:"none",order:1,flexGrow:0},children:[e.jsx("a",{href:"https://www.facebook.com/centeredcatering",target:"_blank",rel:"noreferrer",className:"footer-social-btn",style:{width:"50px",height:"50px",backgroundColor:"#137069",borderRadius:"0px 10px",flex:"none",order:0,flexGrow:0},"aria-label":"Facebook",children:e.jsx("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"#FFFFFF",children:e.jsx("path",{d:"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"})})}),e.jsx("a",{href:"https://www.instagram.com/centeredcateringandevents/",target:"_blank",rel:"noreferrer",className:"footer-social-btn",style:{width:"50px",height:"50px",backgroundColor:"#137069",borderRadius:"10px 0px",flex:"none",order:1,flexGrow:0},"aria-label":"Instagram",children:e.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"#FFFFFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"5",ry:"5"}),e.jsx("path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"}),e.jsx("line",{x1:"17.5",y1:"6.5",x2:"17.51",y2:"6.5"})]})}),e.jsx("a",{href:"mailto:centeredcateringandevents@gmail.com",className:"footer-social-btn",style:{width:"50px",height:"50px",backgroundColor:"#137069",borderRadius:"0px 10px",flex:"none",order:2,flexGrow:0},"aria-label":"Email centeredcateringandevents@gmail.com",children:e.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"#FFFFFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}),e.jsx("path",{d:"m22 7-10 6L2 7"})]})})]})]}),e.jsxs(n.div,{variants:l,initial:"hidden",animate:o?"visible":"hidden",style:{position:"absolute",width:"381px",height:"235px",left:"1139px",top:"80px",display:"flex",flexDirection:"row",justifyContent:"center",alignItems:"flex-start",padding:"0px",gap:"85px",zIndex:3},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px",gap:"13px",width:"126px",height:"235px",flex:"none",order:0,flexGrow:0},children:[e.jsx(n.h3,{variants:r,initial:"hidden",animate:o?"visible":"hidden",style:{margin:0,width:"126px",height:"28px",fontFamily:"'Cherry Cream Soda', cursive, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"20px",lineHeight:"28px",color:"#FFFFFF",flex:"none",order:0,flexGrow:0},children:"Quick Links"}),e.jsx("div",{style:{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"flex-start",padding:"0px",gap:"10px",width:"91px",height:"194px",flex:"none",order:1,flexGrow:0},children:f.map((i,t)=>e.jsxs("div",{onClick:()=>s(i.href),className:"footer-nav-link",style:{height:"24px",display:"flex",flexDirection:"row",alignItems:"center",padding:"0px",gap:"5px"},children:[e.jsx("div",{className:"footer-dot",style:{width:"8px",height:"8px",backgroundColor:t===0?"#FFFFFF":"#FFA98A",borderRadius:"2px",flex:"none",order:0,flexGrow:0,transition:"background-color 0.2s, transform 0.2s"}}),e.jsx("span",{className:"footer-link-text",style:{fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"16px",lineHeight:"24px",textTransform:"capitalize",color:t===0?"#FFFFFF":"#FFA98A",whiteSpace:"nowrap",flex:"none",order:1,flexGrow:0,transition:"color 0.2s"},children:i.name})]},i.name))})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px",gap:"13px",width:"170px",height:"235px",flex:"none",order:1,flexGrow:0},children:[e.jsx(n.h3,{variants:r,initial:"hidden",animate:o?"visible":"hidden",style:{margin:0,width:"140px",height:"28px",fontFamily:"'Cherry Cream Soda', cursive, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"20px",lineHeight:"28px",color:"#FFFFFF",flex:"none",order:0,flexGrow:0},children:"Events"}),e.jsx("div",{style:{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"flex-start",padding:"0px",gap:"10px",width:"170px",height:"194px",flex:"none",order:1,flexGrow:0},children:g.map(i=>e.jsxs("div",{onClick:()=>s(i.href),className:"footer-nav-link",style:{height:"24px",display:"flex",flexDirection:"row",alignItems:"center",padding:"0px",gap:"5px"},children:[e.jsx("div",{className:"footer-dot",style:{width:"8px",height:"8px",backgroundColor:"#FFA98A",borderRadius:"2px",flex:"none",order:0,flexGrow:0,transition:"background-color 0.2s, transform 0.2s"}}),e.jsx("span",{className:"footer-link-text",style:{fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"16px",lineHeight:"24px",textTransform:"capitalize",color:"#FFA98A",whiteSpace:"nowrap",flex:"none",order:1,flexGrow:0,transition:"color 0.2s"},children:i.name})]},i.name))})]})]}),e.jsx("div",{style:{position:"absolute",width:"1440px",height:"1px",left:"calc(50% - 1440px / 2)",top:"375px",backgroundColor:"#116660",zIndex:2}}),e.jsxs(n.div,{variants:r,initial:"hidden",animate:o?"visible":"hidden",style:{position:"absolute",width:"599px",height:"28px",left:"80px",top:"419px",display:"flex",flexDirection:"row",alignItems:"flex-start",padding:"0px",gap:"20px",zIndex:3},children:[e.jsx("span",{style:{width:"380px",height:"28px",fontFamily:"'Cherry Cream Soda', cursive, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"30px",lineHeight:"28px",color:"#FFFFFF",whiteSpace:"nowrap",flex:"none",order:0,flexGrow:0},children:"Call or text us"}),e.jsx("span",{style:{width:"199px",height:"28px",fontFamily:"'Cherry Cream Soda', cursive, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"30px",lineHeight:"28px",color:"#FFFFFF",whiteSpace:"nowrap",flex:"none",order:1,flexGrow:0},children:e.jsx("a",{href:"tel:+15623878890",style:{color:"inherit",textDecoration:"none",display:"inline-block",minHeight:"54px",lineHeight:"54px"},children:"(562) 387-8890"})})]}),e.jsx(n.button,{variants:l,initial:"hidden",animate:o?"visible":"hidden",onClick:h,className:"footer-quote-btn",style:{position:"absolute",width:"176px",height:"54px",left:"calc(50% - 176px / 2 + 632px)",top:"406px",padding:"14px 22px",gap:"5px",zIndex:3},children:e.jsxs("div",{className:"quote-btn-track",style:{width:"132px"},children:[e.jsx("span",{className:"quote-btn-primary",style:{fontFamily:"'Inter Tight', sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"20px",lineHeight:"26px",color:"#0C5753",whiteSpace:"nowrap"},children:"Let’s Talk"}),e.jsx("span",{className:"quote-btn-secondary",style:{fontFamily:"'Inter Tight', sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"20px",lineHeight:"26px",color:"#0C5753",whiteSpace:"nowrap"},children:"Let’s Talk"})]})}),e.jsx(n.div,{variants:l,initial:"hidden",animate:o?"visible":"hidden",style:{position:"absolute",width:"1600px",height:"192px",left:0,top:"501px",overflow:"hidden",zIndex:3},children:e.jsx("div",{className:"footer-slider-track",children:[...a,...a,...a].map((i,t)=>e.jsx("div",{className:"footer-gallery-card",style:{width:"192px",height:"192px",borderRadius:i.borderRadius,overflow:"hidden",flex:"none",backgroundColor:"#08403C",cursor:"pointer"},children:e.jsx("img",{src:i.url,alt:i.alt,className:"footer-gallery-img",style:{width:"100%",height:"100%",objectFit:"cover",display:"block",borderRadius:i.borderRadius}})},`desktop-${i.id}-${t}`))})}),e.jsxs("div",{style:{position:"absolute",left:0,width:"1600px",top:"704px",textAlign:"center",fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontSize:"14px",lineHeight:"20px",color:"#FFA98A",zIndex:4},children:["© ",new Date().getFullYear()," Centered Catering & Events · Ontario, CA · Design concept by Websmith for Centered Catering & Events. Not the official site."]})]})]})}export{F as default};
