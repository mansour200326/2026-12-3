import{r as s,u as S,j as e,m as n}from"./index-Bzl7gG8y.js";const u=[{id:"buffet",name:"Buffet Service",price:"Buffet",period:"/ serve yourself",description:"Pans of soul food, BBQ or any of our six cuisines, set out so guests can come back for seconds.",buttonText:"Plan This",isHighlighted:!1,featuresTitle:"Good for",features:["Birthdays, brunch and baby showers","Corporate events","Banquets and church dinners","Soul food, BBQ, Mexican, Italian","Asian and Caribbean menus too","Desserts from Centered Sweets","Menu customized for your event"]},{id:"plated",name:"Plated Service",price:"Plated",period:"/ seated dinner",description:"Courses served to each guest on gold chargers, with a salad course and entree.",buttonText:"Plan This",isHighlighted:!0,featuresTitle:"Good for",features:["Banquets and dinner parties","Salad course, entree and dessert","Chicken in cream sauce, broccoli","Set tables and place cards","Courses served to each guest","Menu customized for your event","Any of our six cuisines"]},{id:"preorder",name:"Pre-Order Plates & Sweets",price:"Order",period:"/ ahead by text",description:"Soul food plates on pop-up days and Centered Sweets by the pan, ordered ahead by text or DM.",buttonText:"Plan This",isHighlighted:!1,featuresTitle:"Good for",features:["Soul Food Inland Empire pop-ups","Soul Fried Saturday fish & chicken","Peach cobbler, half or full pan","Sweet potato pie","7Up and peach cobbler pound cake","Holiday sweets ordered ahead","Text (562) 387-8890 to order"]}],j=[{text:"Buffet,",breakAfter:!1},{text:"Plated",breakAfter:!1},{text:"Or",breakAfter:!0},{text:"Pre-Order",breakAfter:!1}],m={hidden:{opacity:0,y:-28,scale:.88},visible:{opacity:1,y:0,scale:1,transition:{type:"spring",damping:14,stiffness:150,mass:.65}}},b={hidden:{opacity:0},visible:{opacity:1,transition:{staggerChildren:.08,delayChildren:.12}}},l={hidden:{opacity:0,y:38,scale:.94,filter:"blur(4px)"},visible:{opacity:1,y:0,scale:1,filter:"blur(0px)",transition:{duration:.75,ease:[.16,1,.3,1]}}},F={hidden:{opacity:0,y:90,scale:.95},visible:o=>({opacity:1,y:0,scale:1,transition:{duration:.95,delay:.2+o*.16,ease:[.16,1,.3,1]}})};function p({size:o=22,color:a="#0C5753"}){return e.jsxs("svg",{width:o,height:o,viewBox:"0 0 24 24",fill:"none",stroke:a,strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",style:{flexShrink:0,display:"inline-block",verticalAlign:"middle"},children:[e.jsx("path",{d:"M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"}),e.jsx("line",{x1:"6",y1:"17",x2:"18",y2:"17"})]})}function k(){const o=s.useRef(null),a=S(o,{once:!0,amount:.15}),[h,v]=s.useState(()=>typeof window<"u"?window.innerWidth/1600:1),[f,w]=s.useState(()=>typeof window<"u"?window.innerWidth<1024:!1),[d,g]=s.useState(null);s.useEffect(()=>{const t=()=>{const r=window.innerWidth;v(r/1600),w(r<1024)};return t(),window.addEventListener("resize",t),()=>window.removeEventListener("resize",t)},[]);const y=t=>{var r;g(t),(r=document.getElementById("booking"))==null||r.scrollIntoView({behavior:"smooth"}),setTimeout(()=>{g(null)},2400)};return e.jsxs("section",{ref:o,id:"packages",style:{width:"100%",backgroundColor:"#F6EAD9",position:"relative",overflow:"hidden",...f?{minHeight:"auto",padding:"64px 20px 80px"}:{height:`${1498*h}px`}},children:[e.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Cherry+Cream+Soda&family=Inter+Tight:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap');

        /* Package Card Hover & Transitions */
        .package-card {
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .package-card:hover {
          transform: translateY(-5px);
        }
        .package-card-light:hover {
          box-shadow: 0 16px 36px rgba(43, 36, 32, 0.12);
        }
        .package-card-highlighted:hover {
          box-shadow: 0 18px 42px rgba(12, 87, 83, 0.32);
        }
        .package-card-highlighted:hover .package-bg-img {
          transform: scale(1.04);
        }

        /* Package Action Button Interactive Micro-animations (Matching Header Explore Our Menu) */
        .package-btn {
          cursor: pointer;
          border-radius: 0px !important;
          box-sizing: border-box;
          outline: none;
          position: relative;
          overflow: hidden;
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
        .package-btn:hover {
          border-radius: 0px !important;
          transform: translate3d(0, -2px, 0);
        }
        .package-btn:active {
          transform: translate3d(0, 0.5px, 0) scale(0.98);
        }

        /* Dual text rolling slide on button hover */
        .package-btn .btn-text-track {
          position: relative;
          overflow: hidden;
          display: inline-block;
          height: 26px;
          line-height: 26px;
        }
        .package-btn .btn-text-primary {
          display: block;
          white-space: nowrap;
          transform: translate3d(0, 0%, 0);
          opacity: 1;
          transition: transform 0.48s cubic-bezier(0.16, 1, 0.3, 1),
                      opacity 0.38s ease,
                      color 0.45s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: transform, opacity;
        }
        .package-btn .btn-text-secondary {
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

        .package-btn:hover .btn-text-primary {
          transform: translate3d(0, -120%, 0);
          opacity: 0;
        }
        .package-btn:hover .btn-text-secondary {
          transform: translate3d(0, 0%, 0);
          opacity: 1;
        }

        /* Button theme variants */
        .package-btn-primary {
          background-color: #0C5753;
          border: 1px solid #0C5753;
          color: #FFFFFF;
        }
        .package-btn-primary:hover {
          background-color: transparent !important;
          border-color: #0C5753 !important;
          color: #0C5753 !important;
          box-shadow: 0 10px 24px -6px rgba(12, 87, 83, 0.22);
        }
        .package-btn-primary:hover .btn-text-secondary {
          color: #0C5753 !important;
        }

        .package-btn-secondary {
          background-color: #FFF8EE;
          border: 1px solid #FFF8EE;
          color: #0C5753;
        }
        .package-btn-secondary:hover {
          background-color: transparent !important;
          border-color: #FFFFFF !important;
          color: #FFFFFF !important;
          box-shadow: 0 10px 24px -6px rgba(0, 0, 0, 0.25);
        }
        .package-btn-secondary:hover .btn-text-secondary {
          color: #FFFFFF !important;
        }

        /* Feature items hover subtle interaction */
        .feature-item-row {
          transition: transform 0.22s ease, opacity 0.22s ease;
        }
        .feature-item-row:hover {
          transform: translateX(4px);
        }
      `}),f?e.jsxs("div",{style:{width:"100%",maxWidth:"680px",margin:"0 auto",display:"flex",flexDirection:"column",alignItems:"center",gap:"36px",boxSizing:"border-box"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:"16px",textAlign:"center"},children:[e.jsxs(n.div,{variants:m,initial:"hidden",animate:a?"visible":"hidden",style:{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"8px",height:"24px"},children:[e.jsx(n.div,{animate:a?{rotate:[0,-12,0],scale:[1,1.15,1]}:{rotate:0,scale:1},transition:{duration:.6,delay:.2},children:e.jsx(p,{size:20,color:"#0C5753"})}),e.jsx("span",{style:{fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"18px",lineHeight:"24px",textAlign:"center",textTransform:"capitalize",color:"#000101",letterSpacing:"0.2px"},children:"How We Serve"}),e.jsx(n.div,{animate:a?{rotate:[0,12,0],scale:[1,1.15,1]}:{rotate:0,scale:1},transition:{duration:.6,delay:.2},children:e.jsx(p,{size:20,color:"#0C5753"})})]}),e.jsx(n.h2,{variants:b,initial:"hidden",animate:a?"visible":"hidden",style:{margin:0,fontFamily:"'Cherry Cream Soda', cursive, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"clamp(36px, 8vw, 56px)",lineHeight:1.18,textAlign:"center",color:"#2A2520",display:"flex",flexWrap:"wrap",justifyContent:"center",gap:"0 14px"},children:j.map((t,r)=>e.jsx(n.span,{variants:l,style:{display:"inline-block",width:t.breakAfter?"100%":"auto"},children:t.text},r))})]}),e.jsx("div",{style:{width:"100%",display:"flex",flexDirection:"column",gap:"24px"},children:u.map((t,r)=>{const i=t.isHighlighted;return e.jsxs(n.div,{custom:r,variants:F,initial:"hidden",animate:a?"visible":"hidden",className:`package-card ${i?"package-card-highlighted":"package-card-light"}`,style:{width:"100%",position:"relative",overflow:"hidden",backgroundColor:i?"#0C5753":"#FFFFFF",borderRadius:i?"48px 0px 48px 0px":"0px",padding:"32px 24px",boxSizing:"border-box",display:"flex",flexDirection:"column",gap:"28px",boxShadow:i?"0 12px 30px rgba(12, 87, 83, 0.22)":"0 8px 24px rgba(43, 36, 32, 0.06)"},children:[i&&e.jsx("div",{className:"package-bg-img",style:{position:"absolute",inset:0,backgroundImage:"linear-gradient(0deg, rgba(12, 87, 83, 0.88), rgba(12, 87, 83, 0.88)), url('./img/salads-gold.webp')",backgroundPosition:"center",backgroundSize:"cover",backgroundRepeat:"no-repeat",transition:"transform 0.5s ease",pointerEvents:"none",zIndex:0}}),e.jsxs("div",{style:{position:"relative",zIndex:1,display:"flex",flexDirection:"column",gap:"14px"},children:[e.jsx("h3",{style:{margin:0,fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontWeight:400,fontSize:"24px",lineHeight:"34px",color:i?"#FFFFFF":"#000101"},children:t.name}),e.jsxs("div",{style:{display:"flex",alignItems:"baseline",gap:"8px"},children:[e.jsx("span",{style:{fontFamily:"'Cherry Cream Soda', cursive, sans-serif",fontWeight:400,fontSize:"52px",lineHeight:"60px",color:i?"#FFFFFF":"#000101"},children:t.price}),e.jsx("span",{style:{fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontWeight:400,fontSize:"15px",lineHeight:"20px",color:i?"#FFFFFF":"#000101"},children:t.period})]}),e.jsx("p",{style:{margin:0,fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontWeight:400,fontSize:"16px",lineHeight:"24px",textTransform:"capitalize",color:i?"#FFFFFF":"#000101"},children:t.description}),e.jsx("div",{style:{paddingTop:"8px"},children:e.jsx("button",{type:"button",onClick:()=>y(t.id),className:`package-btn ${i?"package-btn-secondary":"package-btn-primary"}`,style:{width:"150px",height:"46px",padding:"10px 16px",borderRadius:"0px"},children:e.jsxs("div",{className:"btn-text-track",children:[e.jsx("span",{className:"btn-text-primary",style:{fontFamily:"'Inter Tight', sans-serif",fontWeight:500,fontSize:"18px",lineHeight:"26px"},children:d===t.id?"Let’s Talk ✓":t.buttonText}),e.jsx("span",{className:"btn-text-secondary",style:{fontFamily:"'Inter Tight', sans-serif",fontWeight:500,fontSize:"18px",lineHeight:"26px"},children:d===t.id?"Let’s Talk ✓":t.buttonText})]})})})]}),e.jsxs("div",{style:{position:"relative",zIndex:1,borderTop:i?"1px solid rgba(255, 255, 255, 0.18)":"1px solid rgba(43, 36, 32, 0.12)",paddingTop:"20px",display:"flex",flexDirection:"column",gap:"14px"},children:[e.jsx("h4",{style:{margin:0,fontFamily:"'Cherry Cream Soda', cursive, sans-serif",fontWeight:400,fontSize:"19px",lineHeight:"24px",textTransform:"capitalize",color:i?"#FFFFFF":"#2A2520"},children:t.featuresTitle}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:t.features.map((x,c)=>e.jsxs("div",{className:"feature-item-row",style:{display:"flex",alignItems:"center",gap:"8px"},children:[e.jsx("div",{style:{width:"8px",height:"8px",borderRadius:"2px",backgroundColor:i?"#FFFFFF":"#2A2520",flexShrink:0}}),e.jsx("span",{style:{fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontWeight:400,fontSize:"16px",lineHeight:"22px",textTransform:"capitalize",color:i?"#FFFFFF":"#2A2520"},children:x})]},c))})]})]},t.id)})})]}):e.jsxs("div",{style:{width:"1600px",height:"1498px",position:"absolute",left:0,top:0,transform:`scale(${h})`,transformOrigin:"top left",backgroundColor:"#F6EAD9"},children:[e.jsxs("div",{style:{position:"absolute",width:"757px",height:"188px",left:"calc(50% - 757px / 2 + 0.5px)",top:"80px",display:"flex",flexDirection:"column",alignItems:"center",padding:"0px",gap:"20px",zIndex:5},children:[e.jsxs(n.div,{variants:m,initial:"hidden",animate:a?"visible":"hidden",style:{width:"178px",height:"24px",display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"center",padding:"0px",gap:"5px"},children:[e.jsx(n.div,{animate:a?{rotate:[0,-12,0],scale:[1,1.15,1]}:{rotate:0,scale:1},transition:{duration:.6,delay:.2},children:e.jsx(p,{size:22,color:"#0C5753"})}),e.jsx("span",{style:{width:"124px",height:"24px",fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"18px",lineHeight:"24px",textAlign:"center",textTransform:"capitalize",color:"#000101",display:"flex",alignItems:"center",justifyContent:"center",whiteSpace:"nowrap"},children:"How We Serve"}),e.jsx(n.div,{animate:a?{rotate:[0,12,0],scale:[1,1.15,1]}:{rotate:0,scale:1},transition:{duration:.6,delay:.2},children:e.jsx(p,{size:22,color:"#0C5753"})})]}),e.jsxs(n.h2,{variants:b,initial:"hidden",animate:a?"visible":"hidden",style:{margin:0,width:"757px",height:"144px",fontFamily:"'Cherry Cream Soda', cursive, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"62px",lineHeight:"72px",textAlign:"center",color:"#2A2520"},children:[e.jsxs("span",{style:{display:"block"},children:[e.jsx(n.span,{variants:l,style:{display:"inline-block",marginRight:"14px"},children:"Buffet,"}),e.jsx(n.span,{variants:l,style:{display:"inline-block",marginRight:"14px"},children:"Plated"}),e.jsx(n.span,{variants:l,style:{display:"inline-block"},children:"Or"})]}),e.jsx("span",{style:{display:"block"},children:e.jsx(n.span,{variants:l,style:{display:"inline-block"},children:"Pre-Order"})})]})]}),e.jsx("div",{style:{position:"absolute",width:"984px",height:"1090px",left:"308px",top:"328px",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px",gap:"20px",zIndex:5},children:u.map((t,r)=>{const i=t.isHighlighted;return e.jsxs(n.div,{custom:r,variants:F,initial:"hidden",animate:a?"visible":"hidden",className:`package-card ${i?"package-card-highlighted":"package-card-light"}`,style:{width:"984px",height:"350px",position:"relative",overflow:"hidden",backgroundColor:i?"#0C5753":"#FFFFFF",borderRadius:i?"80px 0px":"0px",flex:"none",order:r,alignSelf:"stretch",flexGrow:0,boxShadow:i?"0 10px 30px rgba(12, 87, 83, 0.22)":"0 4px 20px rgba(43, 36, 32, 0.05)"},children:[i&&e.jsx("div",{className:"package-bg-img",style:{position:"absolute",width:"1106px",height:"1106px",left:"calc(50% - 1106px / 2)",top:"calc(50% - 1106px / 2 - 164px)",backgroundImage:"linear-gradient(0deg, rgba(12, 87, 83, 0.87), rgba(12, 87, 83, 0.87)), url('./img/salads-gold.webp')",backgroundPosition:"center",backgroundSize:"cover",backgroundRepeat:"no-repeat",transition:"transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",pointerEvents:"none",zIndex:1}}),e.jsxs("div",{style:{position:"absolute",width:"250px",height:"128px",left:"40px",top:"40px",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px",gap:"13px",zIndex:2},children:[e.jsx("div",{style:{width:"250px",height:"40px",fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"26px",lineHeight:"40px",color:i?"#FFFFFF":"#000101",flex:"none",order:0,alignSelf:"stretch",flexGrow:0,whiteSpace:"nowrap"},children:t.name}),e.jsxs("div",{style:{minWidth:"250px",height:"75px",position:"relative",display:"flex",alignItems:"baseline",gap:"12px",flex:"none",order:1,flexGrow:0},children:[e.jsx("div",{style:{height:"75px",fontFamily:"'Cherry Cream Soda', cursive, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"60px",lineHeight:"75px",color:i?"#FFFFFF":"#000101",whiteSpace:"nowrap"},children:t.price}),e.jsx("div",{style:{height:"20px",fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"16px",lineHeight:"20px",color:i?"#FFFFFF":"#000101",whiteSpace:"nowrap"},children:t.period})]})]}),e.jsx("div",{style:{position:"absolute",width:"363px",height:"52px",left:"40px",top:"178px",fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"18px",lineHeight:"26px",textTransform:"capitalize",color:i?"#FFFFFF":"#000101",zIndex:2},children:t.description}),e.jsx("button",{type:"button",onClick:()=>y(t.id),className:`package-btn ${i?"package-btn-secondary":"package-btn-primary"}`,style:{position:"absolute",width:"150px",height:"46px",left:"40px",top:"264px",padding:"10px 16px",borderRadius:"0px",zIndex:2},children:e.jsxs("div",{className:"btn-text-track",style:{width:"118px"},children:[e.jsx("span",{className:"btn-text-primary",style:{fontFamily:"'Inter Tight', sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"20px",lineHeight:"26px",color:i?"#0C5753":"#FFFFFF",textAlign:"center",whiteSpace:"nowrap"},children:d===t.id?"Let’s Talk ✓":t.buttonText}),e.jsx("span",{className:"btn-text-secondary",style:{fontFamily:"'Inter Tight', sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"20px",lineHeight:"26px",color:i?"#0C5753":"#FFFFFF",textAlign:"center",whiteSpace:"nowrap"},children:d===t.id?"Let’s Talk ✓":t.buttonText})]})}),e.jsxs("div",{style:{position:"absolute",width:"303px",height:"255px",left:"641px",top:"40px",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px",gap:"20px",zIndex:2},children:[e.jsx("div",{style:{width:"303px",height:"24px",fontFamily:"'Cherry Cream Soda', cursive, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"20px",lineHeight:"24px",textTransform:"capitalize",color:i?"#FFFFFF":"#2A2520",flex:"none",order:0,alignSelf:"stretch",flexGrow:0,whiteSpace:"nowrap"},children:t.featuresTitle}),e.jsx("div",{style:{width:"303px",height:"211px",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px",gap:"6px",flex:"none",order:1,flexGrow:0},children:t.features.map((x,c)=>e.jsxs("div",{className:"feature-item-row",style:{width:"303px",height:"25px",display:"flex",flexDirection:"row",alignItems:"center",padding:"0px",gap:"5px",flex:"none",order:c,alignSelf:"stretch",flexGrow:0},children:[e.jsx("div",{style:{width:"8px",height:"8px",background:i?"#FFFFFF":"#2A2520",borderRadius:"2px",flex:"none",order:0,flexGrow:0}}),e.jsx("div",{style:{height:"25px",fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"20px",lineHeight:"25px",textTransform:"capitalize",color:i?"#FFFFFF":"#2A2520",flex:"none",order:1,flexGrow:0,whiteSpace:"nowrap"},children:x})]},c))})]})]},t.id)})})]})]})}export{k as default};
