import{r as s,u as b,j as e,m as i}from"./index-Bzl7gG8y.js";const p=[{id:"t1",name:"A New Chapter",quote:"This milestone is more than a title, it’s a testimony of faith, hard work, dedication, and your continued support.",avatarUrl:"./img/chef-james.webp"},{id:"t2",name:"Catering With Purpose",quote:"Catering with Purpose: Quality, Passion, Service, Memories, Excellence.",avatarUrl:"./img/logo-mark.webp"},{id:"t3",name:"Your Event, Your Menu",quote:"Let Centered Catering customize a menu centered around your special event.",avatarUrl:"./img/logo-mark.webp"},{id:"t4",name:"Home Cooking",quote:"Want a home cooked meal but don’t feel like cooking? Let Centered Catering do the cooking for you.",avatarUrl:"./img/logo-mark.webp"},{id:"t5",name:"Thank You",quote:"Thank you for being part of the journey! We look forward to serving you even better!",avatarUrl:"./img/logo-mark.webp"},{id:"t6",name:"Place An Order Today!",quote:"Text your order to (562) 387-8890 or DM. Non refundable deposit required at the time of order.",avatarUrl:"./img/logo-mark.webp"}],u=["-12s","-9s","-6s","-3s","0s","-15s"],F=[{text:"A",breakAfter:!1},{text:"Few",breakAfter:!1},{text:"Words",breakAfter:!1},{text:"From",breakAfter:!0},{text:"Our",breakAfter:!1},{text:"Kitchen",breakAfter:!1}],x={hidden:{opacity:0,y:24,scale:.92},visible:{opacity:1,y:0,scale:1,transition:{duration:.65,ease:[.16,1,.3,1]}}},h={hidden:{opacity:0},visible:{opacity:1,transition:{staggerChildren:.08,delayChildren:.12}}},n={hidden:{opacity:0,y:38,scale:.94,filter:"blur(4px)"},visible:{opacity:1,y:0,scale:1,filter:"blur(0px)",transition:{duration:.75,ease:[.16,1,.3,1]}}},m={hidden:{opacity:0,y:70},visible:{opacity:1,y:0,transition:{duration:.9,delay:.2,ease:[.16,1,.3,1]}}};function l({size:r=22,color:o="#FFFFFF"}){return e.jsxs("svg",{width:r,height:r,viewBox:"0 0 24 24",fill:"none",stroke:o,strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",style:{flexShrink:0,display:"inline-block",verticalAlign:"middle"},children:[e.jsx("path",{d:"M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"}),e.jsx("line",{x1:"6",y1:"17",x2:"18",y2:"17"})]})}function w(){const r=s.useRef(null),o=b(r,{once:!0,amount:.15}),[d,f]=s.useState(()=>typeof window<"u"?window.innerWidth/1600:1),[c,g]=s.useState(()=>typeof window<"u"?window.innerWidth<1024:!1);return s.useEffect(()=>{const t=()=>{const a=window.innerWidth;f(a/1600),g(a<1024)};return t(),window.addEventListener("resize",t),()=>window.removeEventListener("resize",t)},[]),e.jsxs("section",{ref:r,id:"testimonials",style:{width:"100%",backgroundColor:"#0C5753",position:"relative",overflow:"hidden",...c?{minHeight:"auto",padding:"64px 20px 80px"}:{height:`${900*d}px`}},children:[e.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Cherry+Cream+Soda&family=Inter+Tight:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap');

        /* Strictly flat cards with zero background shadow */
        .testimonial-slot-card {
          box-shadow: none !important;
          border-radius: 0px;
          cursor: pointer;
          background-color: #0A4C48;
          border: 1px solid transparent;
          transition: background-color 0.25s ease, border-color 0.25s ease;
        }

        /* Seamless Continuous Right-to-Left Arc Loop Animation */
        @keyframes testimonialCardArcLoop {
          /* Slot 5 (right edge): leftOffset: 946.5px, top: 442px, rotate: 10deg */
          0% {
            transform: translate3d(946.5px, 442px, 0) rotate(10deg);
            opacity: 0.75;
            z-index: 4;
          }
          /* Slot 4: leftOffset: 573.5px, top: 375px, rotate: 10deg */
          16.666% {
            transform: translate3d(573.5px, 375px, 0) rotate(10deg);
            opacity: 1;
            z-index: 5;
          }
          /* Slot 3: leftOffset: 189.04px, top: 329px, rotate: 6deg */
          33.333% {
            transform: translate3d(189.04px, 329px, 0) rotate(6deg);
            opacity: 1;
            z-index: 8;
          }
          /* Slot 2: leftOffset: -225.16px, top: 328.52px, rotate: -6deg */
          50.0% {
            transform: translate3d(-225.16px, 328.52px, 0) rotate(-6deg);
            opacity: 1;
            z-index: 5;
          }
          /* Slot 1: leftOffset: -630.5px, top: 375px, rotate: -10deg */
          66.666% {
            transform: translate3d(-630.5px, 375px, 0) rotate(-10deg);
            opacity: 1;
            z-index: 4;
          }
          /* Slot 0 (left edge): leftOffset: -1005.5px, top: 441px, rotate: -10deg */
          83.333% {
            transform: translate3d(-1005.5px, 441px, 0) rotate(-10deg);
            opacity: 0.75;
            z-index: 3;
          }
          /* Continuous glide offscreen left */
          91.666% {
            transform: translate3d(-1193.5px, 442px, 0) rotate(-10deg);
            opacity: 0;
            z-index: 1;
          }
          /* Instant teleport to offscreen right while invisible */
          91.667% {
            transform: translate3d(1134.5px, 442px, 0) rotate(10deg);
            opacity: 0;
            z-index: 1;
          }
          /* Continuous glide into Slot 5 from right */
          100% {
            transform: translate3d(946.5px, 442px, 0) rotate(10deg);
            opacity: 0.75;
            z-index: 4;
          }
        }

        /* Hover Effect: Card becomes white/cream on hover, otherwise stays dark red */
        .testimonial-slot-card:hover {
          background-color: #FFF8EE !important;
          border: 1px solid #5D5D5C !important;
          z-index: 30 !important;
        }

        .testimonial-slot-card:hover .testimonial-name {
          color: #404141 !important;
        }

        .testimonial-slot-card:hover .testimonial-quote {
          color: #404141 !important;
        }

        /* Synchronized Pause on Hover: Hovering any card pauses movement */
        .testimonial-cards-track:has(.testimonial-slot-card:hover) .testimonial-slot-card {
          animation-play-state: paused;
        }

        /* CTA Button Interactive Micro-animations (Matching Header Explore Our Menu) */
        .testimonial-cta-btn {
          cursor: pointer;
          border-radius: 0px !important;
          background-color: #FFFFFF;
          border: 1px solid #FFFFFF;
          color: #0C5753;
          box-sizing: border-box;
          outline: none;
          user-select: none;
          text-decoration: none;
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
        .testimonial-cta-btn:hover {
          border-radius: 0px !important;
          background-color: transparent !important;
          border-color: #FFFFFF !important;
          color: #FFFFFF !important;
          transform: translate3d(0, -2px, 0);
          box-shadow: 0 10px 24px -6px rgba(0, 0, 0, 0.28);
        }
        .testimonial-cta-btn:active {
          transform: translate3d(0, 0.5px, 0) scale(0.98);
        }

        /* Dual text rolling slide on button hover */
        .testimonial-cta-btn .btn-text-track {
          position: relative;
          overflow: hidden;
          display: inline-block;
          height: 26px;
          line-height: 26px;
        }
        .testimonial-cta-btn .btn-text-primary {
          display: block;
          white-space: nowrap;
          transform: translate3d(0, 0%, 0);
          opacity: 1;
          transition: transform 0.48s cubic-bezier(0.16, 1, 0.3, 1),
                      opacity 0.38s ease,
                      color 0.45s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: transform, opacity;
        }
        .testimonial-cta-btn .btn-text-secondary {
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

        .testimonial-cta-btn:hover .btn-text-primary {
          transform: translate3d(0, -120%, 0);
          opacity: 0;
        }
        .testimonial-cta-btn:hover .btn-text-secondary {
          transform: translate3d(0, 0%, 0);
          opacity: 1;
          color: #FFFFFF !important;
        }

        /* Mobile Scrollbar Hide */
        .hide-mobile-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-mobile-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}),e.jsx("svg",{style:{position:"absolute",width:"1694px",height:"1130px",left:"calc(50% - 1694px / 2)",top:"calc(50% - 1130px / 2)",opacity:.06,pointerEvents:"none",zIndex:1},viewBox:"0 0 1694 1130",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:e.jsxs("g",{stroke:"#FFFFFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("path",{d:"M220 180 C220 110, 340 110, 340 180 Z M210 180 H350 M280 95 V110"}),e.jsx("path",{d:"M1420 160 C1420 90, 1540 90, 1540 160 Z M1410 160 H1550"}),e.jsx("path",{d:"M180 840 C180 770, 300 770, 300 840 Z M170 840 H310"}),e.jsx("path",{d:"M1380 860 C1380 790, 1500 790, 1500 860 Z M1370 860 H1510"}),e.jsx("circle",{cx:"847",cy:"565",r:"320",strokeDasharray:"8 8"}),e.jsx("circle",{cx:"847",cy:"565",r:"460",strokeDasharray:"12 12"}),e.jsx("path",{d:"M600 240 L620 300 H580 Z M610 300 V340 M590 340 H630"}),e.jsx("path",{d:"M1094 240 L1114 300 H1074 Z M1094 300 V340 M1074 340 H1114"})]})}),c?e.jsxs("div",{style:{width:"100%",maxWidth:"680px",margin:"0 auto",display:"flex",flexDirection:"column",alignItems:"center",gap:"36px",position:"relative",zIndex:3,boxSizing:"border-box"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:"16px",textAlign:"center"},children:[e.jsxs(i.div,{variants:x,initial:"hidden",animate:o?"visible":"hidden",style:{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"8px",height:"24px"},children:[e.jsx(i.div,{animate:o?{rotate:[0,-12,0],scale:[1,1.15,1]}:{rotate:0,scale:1},transition:{duration:.6,delay:.2},children:e.jsx(l,{size:20,color:"#FFFFFF"})}),e.jsx("span",{style:{fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontWeight:400,fontSize:"18px",lineHeight:"24px",textAlign:"center",textTransform:"capitalize",color:"#FFFFFF",letterSpacing:"0.2px"},children:"In Our Words"}),e.jsx(i.div,{animate:o?{rotate:[0,12,0],scale:[1,1.15,1]}:{rotate:0,scale:1},transition:{duration:.6,delay:.2},children:e.jsx(l,{size:20,color:"#FFFFFF"})})]}),e.jsx(i.h2,{variants:h,initial:"hidden",animate:o?"visible":"hidden",style:{margin:0,fontFamily:"'Cherry Cream Soda', cursive, sans-serif",fontWeight:400,fontSize:"clamp(36px, 8vw, 54px)",lineHeight:1.16,textAlign:"center",color:"#FFFFFF",display:"flex",flexWrap:"wrap",justifyContent:"center",gap:"0 12px"},children:F.map((t,a)=>e.jsx(i.span,{variants:n,style:{display:"inline-block",width:t.breakAfter?"100%":"auto"},children:t.text},a))})]}),e.jsxs(i.div,{variants:m,initial:"hidden",animate:o?"visible":"hidden",style:{width:"100%",display:"flex",flexDirection:"column",alignItems:"center",gap:"36px"},children:[e.jsx("div",{className:"hide-mobile-scrollbar",style:{width:"100vw",marginLeft:"-20px",marginRight:"-20px",paddingLeft:"20px",paddingRight:"20px",overflowX:"auto",display:"flex",gap:"20px",scrollSnapType:"x mandatory",boxSizing:"border-box",paddingBottom:"16px"},children:p.map(t=>e.jsxs("div",{className:"testimonial-slot-card",style:{width:"320px",height:"340px",flexShrink:0,scrollSnapAlign:"center",backgroundColor:"#0A4C48",border:"1px solid transparent",position:"relative",padding:"24px",boxSizing:"border-box",display:"flex",flexDirection:"column",justifyContent:"space-between",transition:"background-color 0.25s ease, border-color 0.25s ease"},children:[e.jsx("div",{style:{position:"absolute",right:"16px",top:"16px",width:"120px",height:"76px",overflow:"hidden",borderRadius:"0px"},children:e.jsx("img",{src:t.avatarUrl,alt:"",style:{width:"100%",height:"100%",objectFit:t.avatarUrl.includes("logo-mark")?"contain":"cover",objectPosition:"center top",backgroundColor:t.avatarUrl.includes("logo-mark")?"#FFF8EE":void 0,padding:t.avatarUrl.includes("logo-mark")?"10px":void 0,boxSizing:"border-box",display:"block"}})}),e.jsxs("div",{style:{marginTop:"auto",display:"flex",flexDirection:"column",gap:"8px"},children:[e.jsx("div",{className:"testimonial-name",style:{fontFamily:"'Cherry Cream Soda', cursive, sans-serif",fontWeight:400,fontSize:"20px",lineHeight:"30px",color:"#FFFFFF",transition:"color 0.25s ease"},children:t.name}),e.jsx("div",{className:"testimonial-quote",style:{fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontWeight:400,fontSize:"15px",lineHeight:"22px",textTransform:"capitalize",color:"#D3D3D3",transition:"color 0.25s ease"},children:t.quote})]})]},t.id))}),e.jsx("div",{style:{paddingTop:"8px"},children:e.jsx("button",{type:"button",className:"testimonial-cta-btn",onClick:()=>window.open("https://www.facebook.com/centeredcatering/reviews","_blank","noopener"),style:{width:"238px",height:"54px",padding:"14px 22px"},children:e.jsxs("div",{className:"btn-text-track",style:{width:"194px"},children:[e.jsx("span",{className:"btn-text-primary",style:{fontFamily:"'Inter Tight', sans-serif",fontWeight:500,fontSize:"20px",lineHeight:"26px",color:"#0C5753",whiteSpace:"nowrap"},children:"Facebook Reviews"}),e.jsx("span",{className:"btn-text-secondary",style:{fontFamily:"'Inter Tight', sans-serif",fontWeight:500,fontSize:"20px",lineHeight:"26px",color:"#0C5753",whiteSpace:"nowrap"},children:"Facebook Reviews"})]})})})]})]}):e.jsxs("div",{style:{width:"1600px",height:"900px",position:"absolute",left:0,top:0,transform:`scale(${d})`,transformOrigin:"top left",backgroundColor:"#0C5753",overflow:"hidden"},children:[e.jsxs("div",{style:{position:"absolute",width:"757px",height:"188px",left:"calc(50% - 757px / 2)",top:"80px",display:"flex",flexDirection:"column",alignItems:"center",padding:"0px",gap:"20px",zIndex:10},children:[e.jsxs(i.div,{variants:x,initial:"hidden",animate:o?"visible":"hidden",style:{width:"157px",height:"24px",display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"center",padding:"0px",gap:"5px",flex:"none",order:0,flexGrow:0},children:[e.jsx(i.div,{animate:o?{rotate:[0,-12,0],scale:[1,1.15,1]}:{rotate:0,scale:1},transition:{duration:.6,delay:.2},children:e.jsx(l,{size:22,color:"#FFFFFF"})}),e.jsx("span",{style:{width:"103px",height:"24px",fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"18px",lineHeight:"24px",textAlign:"center",textTransform:"capitalize",color:"#FFFFFF",whiteSpace:"nowrap"},children:"In Our Words"}),e.jsx(i.div,{animate:o?{rotate:[0,12,0],scale:[1,1.15,1]}:{rotate:0,scale:1},transition:{duration:.6,delay:.2},children:e.jsx(l,{size:22,color:"#FFFFFF"})})]}),e.jsxs(i.h2,{variants:h,initial:"hidden",animate:o?"visible":"hidden",style:{margin:0,width:"757px",height:"144px",fontFamily:"'Cherry Cream Soda', cursive, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"62px",lineHeight:"72px",textAlign:"center",color:"#FFFFFF",flex:"none",order:1,flexGrow:0},children:[e.jsxs("span",{style:{display:"block"},children:[e.jsx(i.span,{variants:n,style:{display:"inline-block",marginRight:"14px"},children:"A"}),e.jsx(i.span,{variants:n,style:{display:"inline-block",marginRight:"14px"},children:"Few"}),e.jsx(i.span,{variants:n,style:{display:"inline-block",marginRight:"14px"},children:"Words"}),e.jsx(i.span,{variants:n,style:{display:"inline-block"},children:"From"})]}),e.jsxs("span",{style:{display:"block"},children:[e.jsx(i.span,{variants:n,style:{display:"inline-block",marginRight:"14px"},children:"Our"}),e.jsx(i.span,{variants:n,style:{display:"inline-block"},children:"Kitchen"})]})]})]}),e.jsxs(i.div,{variants:m,initial:"hidden",animate:o?"visible":"hidden",style:{position:"absolute",width:"1600px",height:"900px",left:0,top:0,pointerEvents:"none",zIndex:4},children:[e.jsx("div",{className:"testimonial-cards-track",style:{position:"absolute",width:"1600px",height:"900px",left:0,top:0,pointerEvents:"none"},children:p.map((t,a)=>{const y=u[a];return e.jsxs("div",{className:"testimonial-slot-card",style:{position:"absolute",width:"349px",height:"355px",left:"625.5px",top:"0px",boxSizing:"border-box",borderRadius:"0px",border:"1px solid transparent",boxShadow:"none !important",pointerEvents:"auto",animation:`testimonialCardArcLoop 18s linear ${y} infinite`,willChange:"transform, opacity, background-color"},children:[e.jsx("div",{style:{position:"absolute",width:"131px",height:"87.58px",right:"16px",top:"20px",overflow:"hidden",borderRadius:"0px"},children:e.jsx("img",{src:t.avatarUrl,alt:"",style:{width:"100%",height:"100%",objectFit:t.avatarUrl.includes("logo-mark")?"contain":"cover",objectPosition:"center",backgroundColor:t.avatarUrl.includes("logo-mark")?"#FFF8EE":void 0,padding:t.avatarUrl.includes("logo-mark")?"12px":void 0,boxSizing:"border-box",display:"block"}})}),e.jsxs("div",{style:{position:"absolute",width:"289px",height:"109px",left:"32px",top:"219px",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px",gap:"7px"},children:[e.jsx("div",{className:"testimonial-name",style:{width:"228px",height:"30px",fontFamily:"'Cherry Cream Soda', cursive, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"20px",lineHeight:"30px",color:"#FFFFFF",whiteSpace:"nowrap",transition:"color 0.25s ease"},children:t.name}),e.jsx("div",{className:"testimonial-quote",style:{width:"289px",height:"72px",fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"16px",lineHeight:"24px",textTransform:"capitalize",color:"#D3D3D3",overflow:"hidden",transition:"color 0.25s ease"},children:t.quote})]})]},t.id)})}),e.jsx("button",{type:"button",className:"testimonial-cta-btn",onClick:()=>window.open("https://www.facebook.com/centeredcatering/reviews","_blank","noopener"),style:{position:"absolute",width:"238px",height:"54px",left:"calc(50% - 238px / 2 + 0.5px)",top:"766px",padding:"14px 22px",gap:"5px",borderRadius:"0px",boxShadow:"none",pointerEvents:"auto",zIndex:10},children:e.jsxs("div",{className:"btn-text-track",style:{width:"194px"},children:[e.jsx("span",{className:"btn-text-primary",style:{fontFamily:"'Inter Tight', sans-serif",fontStyle:"normal",fontWeight:500,fontSize:"20px",lineHeight:"26px",color:"#0C5753",whiteSpace:"nowrap"},children:"Facebook Reviews"}),e.jsx("span",{className:"btn-text-secondary",style:{fontFamily:"'Inter Tight', sans-serif",fontStyle:"normal",fontWeight:500,fontSize:"20px",lineHeight:"26px",color:"#0C5753",whiteSpace:"nowrap"},children:"Facebook Reviews"})]})})]})]})]})}export{w as default};
