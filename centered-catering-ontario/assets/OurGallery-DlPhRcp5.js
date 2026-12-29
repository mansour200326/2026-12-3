import{r as s,u as w,j as e,m as a}from"./index-Bzl7gG8y.js";const o=[{id:"g1",url:"./img/chicken-plated.webp",alt:"Plated chicken in cream sauce with broccoli at a Centered Catering dinner",borderRadius:"0px 80px 0px 0px"},{id:"g2",url:"./img/salads-gold.webp",alt:"Rows of house salads on gold plates, ready to serve",borderRadius:"0px 0px 80px 0px"},{id:"g3",url:"./img/shrimp-toast.webp",alt:"Shrimp on toasted bread with fresh salsa on a serving platter",borderRadius:"0px 80px 0px 0px"},{id:"g4",url:"./img/table-flowers.webp",alt:"Event table with sunflowers, lemons and a hand-written place card",borderRadius:"0px 0px 80px 0px"},{id:"g5",url:"./img/chef-salad.webp",alt:"A plated salad course at a dressed event table",borderRadius:"0px 80px 0px 0px"}],c=[{id:"g6",url:"./img/chicken-close.webp",alt:"Close-up of the chicken in cream sauce on a gold charger",borderRadius:"0px 0px 0px 80px"},{id:"g7",url:"./img/salad-close.webp",alt:"Close-up of a salad with croutons, tomato and dressing",borderRadius:"0px 0px 0px 80px"},{id:"g8",url:"./img/chef-james.webp",alt:"Chef James Knight of Centered Catering & Events",borderRadius:"80px 0px 0px 0px"},{id:"g9",url:"./img/chicken-gold.webp",alt:"Plated chicken dinner with fresh flowers and stemware",borderRadius:"0px 0px 80px 0px"},{id:"g10",url:"./img/flyer-specializing.webp",alt:"Centered Catering flyer: soul food, Mexican, BBQ, Italian, Asian, Caribbean",borderRadius:"0px 80px 0px 0px"}],h=[...o,...o,...o],g=[...c,...c,...c],v=[{text:"Moments",breakAfter:!1},{text:"We’ve",breakAfter:!1},{text:"Served",breakAfter:!0},{text:"With",breakAfter:!1},{text:"Love",breakAfter:!1}],f={hidden:{opacity:0,y:-24,scale:.88},visible:{opacity:1,y:0,scale:1,transition:{type:"spring",damping:14,stiffness:150,mass:.65}}},y={hidden:{opacity:0},visible:{opacity:1,transition:{staggerChildren:.08,delayChildren:.12}}},n={hidden:{opacity:0,y:38,scale:.94,filter:"blur(4px)"},visible:{opacity:1,y:0,scale:1,filter:"blur(0px)",transition:{duration:.75,ease:[.16,1,.3,1]}}},m={hidden:{opacity:0,y:70,scale:.96},visible:(l=0)=>({opacity:1,y:0,scale:1,transition:{duration:.95,delay:l,ease:[.16,1,.3,1]}})};function d({size:l=22,color:t="#0C5753"}){return e.jsxs("svg",{width:l,height:l,viewBox:"0 0 24 24",fill:"none",stroke:t,strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",style:{flexShrink:0,display:"inline-block",verticalAlign:"middle"},children:[e.jsx("path",{d:"M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"}),e.jsx("line",{x1:"6",y1:"17",x2:"18",y2:"17"})]})}function j(){const l=s.useRef(null),t=w(l,{once:!0,amount:.15}),[p,b]=s.useState(()=>typeof window<"u"?window.innerWidth/1600:1),[x,u]=s.useState(()=>typeof window<"u"?window.innerWidth<1024:!1);return s.useEffect(()=>{const i=()=>{const r=window.innerWidth;b(r/1600),u(r<1024)};return i(),window.addEventListener("resize",i),()=>window.removeEventListener("resize",i)},[]),e.jsxs("section",{ref:l,id:"gallery",style:{width:"100%",backgroundColor:"#FFF8EE",position:"relative",overflow:"hidden",...x?{minHeight:"auto",padding:"40px 0px 50px"}:{height:`${990*p}px`}},children:[e.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Cherry+Cream+Soda&family=Inter+Tight:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap');

        /* Infinite Left Slider Keyframes (Desktop: 5 items × 356px = 1780px) */
        @keyframes gallerySlideLeft {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-1780px, 0, 0);
          }
        }

        /* Infinite Right Slider Keyframes (Desktop: 5 items × 356px = 1780px) */
        @keyframes gallerySlideRight {
          0% {
            transform: translate3d(-1780px, 0, 0);
          }
          100% {
            transform: translate3d(0, 0, 0);
          }
        }

        /* Infinite Left Slider Keyframes (Mobile: 5 items × 280px = 1400px) */
        @keyframes gallerySlideLeftMobile {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-1400px, 0, 0);
          }
        }

        /* Infinite Right Slider Keyframes (Mobile: 5 items × 280px = 1400px) */
        @keyframes gallerySlideRightMobile {
          0% {
            transform: translate3d(-1400px, 0, 0);
          }
          100% {
            transform: translate3d(0, 0, 0);
          }
        }

        .gallery-track-left {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 20px;
          width: max-content;
          animation: gallerySlideLeft 34s linear infinite;
          will-change: transform;
        }

        .gallery-track-right {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 20px;
          width: max-content;
          animation: gallerySlideRight 34s linear infinite;
          will-change: transform;
        }

        .gallery-track-left-mobile {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 16px;
          width: max-content;
          animation: gallerySlideLeftMobile 28s linear infinite;
          will-change: transform;
        }

        .gallery-track-right-mobile {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 16px;
          width: max-content;
          animation: gallerySlideRightMobile 28s linear infinite;
          will-change: transform;
        }

        /* Pause infinite animation on hover so user can appreciate details */
        .gallery-slider-row:hover .gallery-track-left,
        .gallery-slider-row:hover .gallery-track-right,
        .gallery-slider-row:hover .gallery-track-left-mobile,
        .gallery-slider-row:hover .gallery-track-right-mobile {
          animation-play-state: paused;
        }

        /* Individual Image Card Hover */
        .gallery-img-card {
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.45s cubic-bezier(0.16, 1, 0.3, 1);
          cursor: pointer;
        }
        .gallery-img-card:hover {
          transform: translateY(-6px) scale(1.025);
          box-shadow: 0 18px 40px rgba(43, 36, 32, 0.18);
          z-index: 10;
        }
        .gallery-img-card img {
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .gallery-img-card:hover img {
          transform: scale(1.08);
        }
      `}),x?e.jsxs("div",{style:{width:"100%",display:"flex",flexDirection:"column",alignItems:"center",gap:"40px",boxSizing:"border-box"},children:[e.jsx("div",{className:"gallery-slider-row",style:{width:"100%",overflow:"hidden",position:"relative"},children:e.jsx("div",{className:"gallery-track-left-mobile",children:h.map((i,r)=>e.jsx("div",{className:"gallery-img-card",style:{width:"264px",height:"252px",borderRadius:i.borderRadius,overflow:"hidden",flexShrink:0,backgroundColor:"#FFFFFF",boxShadow:"0 4px 16px rgba(43, 36, 32, 0.08)"},children:e.jsx("img",{src:i.url,alt:i.alt,loading:"lazy",style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}})},`${i.id}-${r}`))})}),e.jsxs("div",{style:{padding:"0 20px",display:"flex",flexDirection:"column",alignItems:"center",gap:"16px",textAlign:"center"},children:[e.jsxs(a.div,{variants:f,initial:"hidden",animate:t?"visible":"hidden",style:{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"6px",height:"24px"},children:[e.jsx(a.div,{animate:t?{rotate:[0,-12,0],scale:[1,1.15,1]}:{rotate:0,scale:1},transition:{duration:.6,delay:.2},children:e.jsx(d,{size:20,color:"#0C5753"})}),e.jsx("span",{style:{fontFamily:"'Inter Tight', sans-serif",fontWeight:400,fontSize:"18px",lineHeight:"24px",textAlign:"center",textTransform:"capitalize",color:"#000101",letterSpacing:"0.2px"},children:"Our Gallery"}),e.jsx(a.div,{animate:t?{rotate:[0,12,0],scale:[1,1.15,1]}:{rotate:0,scale:1},transition:{duration:.6,delay:.2},children:e.jsx(d,{size:20,color:"#0C5753"})})]}),e.jsx(a.h2,{variants:y,initial:"hidden",animate:t?"visible":"hidden",style:{margin:0,fontFamily:"'Cherry Cream Soda', cursive, sans-serif",fontWeight:400,fontSize:"clamp(36px, 8vw, 54px)",lineHeight:1.16,textAlign:"center",color:"#2A2520",display:"flex",flexWrap:"wrap",justifyContent:"center",gap:"0 12px"},children:v.map((i,r)=>e.jsx(a.span,{variants:n,style:{display:"inline-block",width:i.breakAfter?"100%":"auto"},children:i.text},r))})]}),e.jsx("div",{className:"gallery-slider-row",style:{width:"100%",overflow:"hidden",position:"relative"},children:e.jsx("div",{className:"gallery-track-right-mobile",children:g.map((i,r)=>e.jsx("div",{className:"gallery-img-card",style:{width:"264px",height:"252px",borderRadius:i.borderRadius,overflow:"hidden",flexShrink:0,backgroundColor:"#FFFFFF",boxShadow:"0 4px 16px rgba(43, 36, 32, 0.08)"},children:e.jsx("img",{src:i.url,alt:i.alt,loading:"lazy",style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}})},`${i.id}-${r}`))})})]}):e.jsxs("div",{style:{width:"1600px",height:"990px",position:"absolute",left:0,top:0,transform:`scale(${p})`,transformOrigin:"top left",backgroundColor:"#FFF8EE",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"40px",padding:"39px 0px 41px",boxSizing:"border-box"},children:[e.jsx(a.div,{variants:m,initial:"hidden",animate:t?"visible":"hidden",custom:.2,className:"gallery-slider-row",style:{width:"1600px",height:"321px",overflow:"hidden",flexShrink:0,zIndex:3},children:e.jsx("div",{className:"gallery-track-left",children:h.map((i,r)=>e.jsx("div",{className:"gallery-img-card",style:{width:"336px",height:"321px",borderRadius:i.borderRadius,overflow:"hidden",flexShrink:0,backgroundColor:"#FFFFFF",boxShadow:"0 4px 20px rgba(43, 36, 32, 0.08)"},children:e.jsx("img",{src:i.url,alt:i.alt,loading:"lazy",style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}})},`${i.id}-${r}`))})}),e.jsxs("div",{style:{width:"834px",height:"188px",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",padding:"0px",gap:"20px",flexShrink:0,zIndex:5},children:[e.jsxs(a.div,{variants:f,initial:"hidden",animate:t?"visible":"hidden",style:{width:"141px",height:"24px",display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"center",padding:"0px",gap:"5px",flex:"none",order:0,flexGrow:0},children:[e.jsx(a.div,{animate:t?{rotate:[0,-12,0],scale:[1,1.15,1]}:{rotate:0,scale:1},transition:{duration:.6,delay:.2},children:e.jsx(d,{size:22,color:"#0C5753"})}),e.jsx("span",{style:{width:"87px",height:"24px",fontFamily:"'Inter Tight', sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"18px",lineHeight:"24px",textAlign:"center",textTransform:"capitalize",color:"#000101",whiteSpace:"nowrap"},children:"Our Gallery"}),e.jsx(a.div,{animate:t?{rotate:[0,12,0],scale:[1,1.15,1]}:{rotate:0,scale:1},transition:{duration:.6,delay:.2},children:e.jsx(d,{size:22,color:"#0C5753"})})]}),e.jsxs(a.h2,{variants:y,initial:"hidden",animate:t?"visible":"hidden",style:{margin:0,width:"834px",height:"144px",fontFamily:"'Cherry Cream Soda', cursive, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"62px",lineHeight:"72px",textAlign:"center",color:"#2A2520",flex:"none",order:1,flexGrow:0},children:[e.jsxs("span",{style:{display:"block"},children:[e.jsx(a.span,{variants:n,style:{display:"inline-block",marginRight:"14px"},children:"Moments"}),e.jsx(a.span,{variants:n,style:{display:"inline-block",marginRight:"14px"},children:"We’ve"}),e.jsx(a.span,{variants:n,style:{display:"inline-block"},children:"Served"})]}),e.jsxs("span",{style:{display:"block"},children:[e.jsx(a.span,{variants:n,style:{display:"inline-block",marginRight:"14px"},children:"With"}),e.jsx(a.span,{variants:n,style:{display:"inline-block"},children:"Love"})]})]})]}),e.jsx(a.div,{variants:m,initial:"hidden",animate:t?"visible":"hidden",custom:.25,className:"gallery-slider-row",style:{width:"1600px",height:"321px",overflow:"hidden",flexShrink:0,zIndex:3},children:e.jsx("div",{className:"gallery-track-right",children:g.map((i,r)=>e.jsx("div",{className:"gallery-img-card",style:{width:"336px",height:"321px",borderRadius:i.borderRadius,overflow:"hidden",flexShrink:0,backgroundColor:"#FFFFFF",boxShadow:"0 4px 20px rgba(43, 36, 32, 0.08)"},children:e.jsx("img",{src:i.url,alt:i.alt,loading:"lazy",style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}})},`${i.id}-${r}`))})})]})]})}export{j as default};
