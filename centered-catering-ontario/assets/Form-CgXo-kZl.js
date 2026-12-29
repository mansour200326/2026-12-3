import{r as a,u as N,j as e,m as r}from"./index-Bzl7gG8y.js";function v({size:p=22,color:l="#0C5753"}){return e.jsxs("svg",{width:p,height:p,viewBox:"0 0 24 24",fill:"none",stroke:l,strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",style:{flexShrink:0,display:"inline-block",verticalAlign:"middle"},children:[e.jsx("path",{d:"M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"}),e.jsx("line",{x1:"6",y1:"17",x2:"18",y2:"17"})]})}const S={hidden:{opacity:0,y:24,scale:.92},visible:{opacity:1,y:0,scale:1,transition:{duration:.65,ease:[.16,1,.3,1]}}},z={hidden:{opacity:0},visible:{opacity:1,transition:{staggerChildren:.08,delayChildren:.12}}},c={hidden:{opacity:0,y:38,scale:.94,filter:"blur(4px)"},visible:{opacity:1,y:0,scale:1,filter:"blur(0px)",transition:{duration:.75,ease:[.16,1,.3,1]}}},E={hidden:{opacity:0,y:70},visible:{opacity:1,y:0,transition:{duration:.9,delay:.2,ease:[.16,1,.3,1]}}},B=["Birthday","Brunch","Dinner Party","Corporate Event","Baby Shower","Banquet","Pop-Up Plates / Sweets Order","Other Event"];function I(p){if(!p)return"";try{const[l,u,m]=p.split("-");return l&&u&&m?new Date(Number(l),Number(u)-1,Number(m)).toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric"}):p}catch{return p}}function W(){const p=a.useRef(null),l=N(p,{once:!0,amount:.15}),[u,m]=a.useState(()=>typeof window<"u"?window.innerWidth/1600:1),[w,T]=a.useState(()=>typeof window<"u"?window.innerWidth<1024:!1),[n,s]=a.useState({fullName:"",phone:"",eventType:"",eventDate:"",guests:"",venue:"",message:""}),[b,C]=a.useState(!1),[h,k]=a.useState(!1),[f,d]=a.useState(!1),F=a.useRef(null),j=a.useRef(null),g=a.useRef(null),y=a.useRef(null);a.useEffect(()=>{const t=i=>{const o=i.target,x=F.current&&F.current.contains(o),D=j.current&&j.current.contains(o);!x&&!D&&d(!1)};return document.addEventListener("mousedown",t),()=>document.removeEventListener("mousedown",t)},[]),a.useEffect(()=>{const t=()=>{const i=window.innerWidth;m(i/1600),T(i<1024)};return t(),window.addEventListener("resize",t),()=>window.removeEventListener("resize",t)},[]);const G=t=>{t.preventDefault();const i=["Hi Centered Catering, I would like to plan an event.",n.fullName&&`Name: ${n.fullName}`,n.phone&&`Phone: ${n.phone}`,n.eventType&&`Event: ${n.eventType}`,n.eventDate&&`Date: ${n.eventDate}`,n.guests&&`Guests: ${n.guests}`,n.venue&&`Venue: ${n.venue}`,n.message&&`Notes: ${n.message}`].filter(Boolean).join(`
`);k(!0),window.location.href=`sms:+15623878890?&body=${encodeURIComponent(i)}`,setTimeout(()=>{k(!1),C(!0),setTimeout(()=>C(!1),5e3)},400)};return e.jsxs("section",{ref:p,id:"booking",style:{width:"100%",backgroundColor:"#FFF8EE",position:"relative",overflow:"hidden",...w?{minHeight:"auto",padding:"60px 20px 80px"}:{height:`${1077*u}px`}},children:[e.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Cherry+Cream+Soda&family=Inter+Tight:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap');

        /* Clean form input resets & focus states */
        .catering-form-input {
          width: 100%;
          height: 50px;
          background-color: #FFF8EE;
          border: 1px solid transparent;
          border-radius: 0px;
          padding: 0 20px;
          font-family: 'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 15px;
          line-height: 18px;
          color: #0F2B2B;
          box-sizing: border-box;
          outline: none;
          transition: border-color 0.22s ease, background-color 0.22s ease, box-shadow 0.22s ease;
        }

        .catering-form-input::placeholder {
          color: #A8A9A8;
          font-family: 'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif;
          font-size: 15px;
        }

        .catering-form-input:hover {
          border-color: rgba(12, 87, 83, 0.25);
        }

        .catering-form-input:focus {
          border-color: #0C5753;
          background-color: #FFFFFF;
          box-shadow: 0 0 0 3px rgba(12, 87, 83, 0.08);
        }

        /* Textarea input styling */
        .catering-form-textarea {
          width: 100%;
          height: 137px;
          background-color: #FFF8EE;
          border: 1px solid transparent;
          border-radius: 0px;
          padding: 16px 20px;
          font-family: 'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 15px;
          line-height: 22px;
          color: #0F2B2B;
          box-sizing: border-box;
          outline: none;
          resize: none;
          transition: border-color 0.22s ease, background-color 0.22s ease, box-shadow 0.22s ease;
        }

        .catering-form-textarea::placeholder {
          color: #A8A9A8;
          font-family: 'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif;
          font-size: 15px;
        }

        .catering-form-textarea:hover {
          border-color: rgba(12, 87, 83, 0.25);
        }

        .catering-form-textarea:focus {
          border-color: #0C5753;
          background-color: #FFFFFF;
          box-shadow: 0 0 0 3px rgba(12, 87, 83, 0.08);
        }

        /* Submit Button Interactive Micro-animations (Matching Header Explore Our Menu) */
        .form-cta-btn {
          cursor: pointer;
          border-radius: 0px !important;
          background-color: #0C5753;
          border: 1px solid #0C5753;
          color: #FFFFFF;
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

        .form-cta-btn:hover {
          border-radius: 0px !important;
          background-color: transparent !important;
          border-color: #0C5753 !important;
          color: #0C5753 !important;
          transform: translate3d(0, -2px, 0);
          box-shadow: 0 10px 24px -6px rgba(12, 87, 83, 0.22);
        }
        .form-cta-btn:active {
          transform: translate3d(0, 0.5px, 0) scale(0.98);
        }

        /* Rolling text on hover */
        .form-cta-btn .btn-text-track {
          position: relative;
          overflow: hidden;
          display: inline-block;
          height: 26px;
          line-height: 26px;
        }

        .form-cta-btn .btn-text-primary {
          display: block;
          white-space: nowrap;
          transform: translate3d(0, 0%, 0);
          opacity: 1;
          transition: transform 0.48s cubic-bezier(0.16, 1, 0.3, 1),
                      opacity 0.38s ease,
                      color 0.45s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: transform, opacity;
        }

        .form-cta-btn .btn-text-secondary {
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

        .form-cta-btn:hover .btn-text-primary {
          transform: translate3d(0, -120%, 0);
          opacity: 0;
        }

        .form-cta-btn:hover .btn-text-secondary {
          transform: translate3d(0, 0%, 0);
          opacity: 1;
          color: #0C5753 !important;
        }

        /* Native Date Input covering overlay */
        .catering-native-date::-webkit-calendar-picker-indicator {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          margin: 0;
          padding: 0;
          opacity: 0;
          cursor: pointer;
        }

        /* Dropdown options styling */
        .catering-dropdown-option:hover {
          background-color: #FFF8EE !important;
          color: #0C5753 !important;
        }

        /* Custom scrollbar for dropdown menu */
        .catering-dropdown-list::-webkit-scrollbar {
          width: 6px;
        }
        .catering-dropdown-list::-webkit-scrollbar-track {
          background: #FFF8EE;
        }
        .catering-dropdown-list::-webkit-scrollbar-thumb {
          background: rgba(12, 87, 83, 0.35);
          border-radius: 3px;
        }
        .catering-dropdown-list::-webkit-scrollbar-thumb:hover {
          background: #0C5753;
        }
      `}),w?e.jsxs("div",{style:{width:"100%",maxWidth:"680px",margin:"0 auto",display:"flex",flexDirection:"column",alignItems:"center",gap:"32px"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:"16px",textAlign:"center",width:"100%"},children:[e.jsxs(r.div,{variants:S,initial:"hidden",animate:l?"visible":"hidden",style:{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"8px",height:"24px"},children:[e.jsx(v,{size:20,color:"#0C5753"}),e.jsx("span",{style:{fontFamily:"'Inter Tight', sans-serif",fontWeight:400,fontSize:"18px",lineHeight:"24px",textTransform:"capitalize",color:"#000101"},children:"Book Your Event"}),e.jsx(v,{size:20,color:"#0C5753"})]}),e.jsxs(r.h2,{variants:z,initial:"hidden",animate:l?"visible":"hidden",style:{margin:0,fontFamily:"'Cherry Cream Soda', cursive, sans-serif",fontWeight:400,fontSize:"36px",lineHeight:"44px",color:"#2A2520"},children:[e.jsx(r.span,{variants:c,style:{display:"inline-block",marginRight:"8px"},children:"Let’s"}),e.jsx(r.span,{variants:c,style:{display:"inline-block",marginRight:"8px"},children:"Plan"}),e.jsx(r.span,{variants:c,style:{display:"inline-block",marginRight:"8px"},children:"Your"}),e.jsx(r.span,{variants:c,style:{display:"inline-block",marginRight:"8px"},children:"Event"}),e.jsx(r.span,{variants:c,style:{display:"inline-block"},children:"Together"})]})]}),e.jsxs(r.form,{onSubmit:G,variants:E,initial:"hidden",animate:l?"visible":"hidden",style:{width:"100%",backgroundColor:"#FFFFFF",padding:"28px 20px 32px",boxSizing:"border-box",display:"flex",flexDirection:"column",gap:"20px"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:[e.jsx("label",{style:{fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontSize:"15px",color:"#0F2B2B"},children:"Full Name"}),e.jsx("input",{type:"text",required:!0,placeholder:"Enter your full name",className:"catering-form-input",value:n.fullName,onChange:t=>s({...n,fullName:t.target.value})})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:[e.jsx("label",{style:{fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontSize:"15px",color:"#0F2B2B"},children:"Phone Number"}),e.jsx("input",{type:"tel",required:!0,placeholder:"Enter your phone number",className:"catering-form-input",value:n.phone,onChange:t=>s({...n,phone:t.target.value})})]}),e.jsxs("div",{ref:j,style:{display:"flex",flexDirection:"column",gap:"8px",position:"relative"},children:[e.jsx("label",{style:{fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontSize:"15px",color:"#0F2B2B"},children:"Event Type"}),e.jsxs("div",{style:{position:"relative",width:"100%"},children:[e.jsx("input",{type:"text",placeholder:"Select event type",className:"catering-form-input",value:n.eventType,onChange:t=>{s({...n,eventType:t.target.value}),d(!0)},onClick:()=>d(t=>!t),style:{paddingRight:"44px",cursor:"pointer"}}),e.jsx("div",{onClick:t=>{t.stopPropagation(),d(i=>!i)},style:{position:"absolute",right:"18px",top:"50%",transform:`translateY(-50%) ${f?"rotate(180deg)":"rotate(0deg)"}`,transition:"transform 0.25s ease",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#0C5753",padding:"4px"},children:e.jsx("svg",{width:"14",height:"9",viewBox:"0 0 14 9",fill:"none",children:e.jsx("path",{d:"M1 1.5L7 7.5L13 1.5",stroke:"#0C5753",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})}),f&&e.jsx("div",{className:"catering-dropdown-list",style:{position:"absolute",top:"54px",left:0,right:0,backgroundColor:"#FFFFFF",border:"1px solid rgba(12, 87, 83, 0.25)",boxShadow:"0 12px 30px rgba(43, 36, 32, 0.14)",zIndex:60,maxHeight:"240px",overflowY:"auto"},children:B.map(t=>e.jsxs("div",{onMouseDown:i=>{i.preventDefault(),s({...n,eventType:t}),d(!1)},className:"catering-dropdown-option",style:{padding:"12px 18px",fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontSize:"14px",color:n.eventType===t?"#0C5753":"#0F2B2B",fontWeight:n.eventType===t?600:400,backgroundColor:n.eventType===t?"#FFF8EE":"#FFFFFF",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"1px solid #FFF8EE",transition:"background-color 0.15s ease, color 0.15s ease"},children:[e.jsx("span",{children:t}),n.eventType===t&&e.jsx("span",{style:{color:"#0C5753",fontWeight:700},children:"✓"})]},t))})]})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:[e.jsx("label",{style:{fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontSize:"15px",color:"#0F2B2B"},children:"Event Date"}),e.jsxs("div",{style:{position:"relative",width:"100%",height:"50px"},children:[e.jsx("input",{type:"text",readOnly:!0,placeholder:"Select event date",className:"catering-form-input",value:n.eventDate?I(n.eventDate):"",onClick:()=>{var t,i,o;try{(i=(t=y.current)==null?void 0:t.showPicker)==null||i.call(t)}catch{(o=y.current)==null||o.focus()}},style:{width:"100%",height:"50px",cursor:"pointer",paddingRight:"44px"}}),e.jsx("input",{ref:y,type:"date","aria-label":"Select event date",value:n.eventDate,onChange:t=>s({...n,eventDate:t.target.value}),onClick:t=>{var i,o;try{(o=(i=t.currentTarget).showPicker)==null||o.call(i)}catch{}},className:"catering-native-date",style:{position:"absolute",left:0,top:0,width:"100%",height:"100%",opacity:0,cursor:"pointer",zIndex:2}}),e.jsx("div",{onClick:()=>{var t,i,o;try{(i=(t=y.current)==null?void 0:t.showPicker)==null||i.call(t)}catch{(o=y.current)==null||o.focus()}},style:{position:"absolute",right:"18px",top:"50%",transform:"translateY(-50%)",pointerEvents:"none",display:"flex",alignItems:"center",justifyContent:"center",color:"#0C5753",zIndex:3},children:e.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2",ry:"2"}),e.jsx("line",{x1:"16",y1:"2",x2:"16",y2:"6"}),e.jsx("line",{x1:"8",y1:"2",x2:"8",y2:"6"}),e.jsx("line",{x1:"3",y1:"10",x2:"21",y2:"10"})]})})]})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:[e.jsx("label",{style:{fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontSize:"15px",color:"#0F2B2B"},children:"Number of Guest"}),e.jsx("input",{type:"text",placeholder:"Enter number of guests (e.g. 150)",className:"catering-form-input",value:n.guests,onChange:t=>s({...n,guests:t.target.value})})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:[e.jsx("label",{style:{fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontSize:"15px",color:"#0F2B2B"},children:"Event Venue"}),e.jsx("input",{type:"text",placeholder:"Enter event venue or location",className:"catering-form-input",value:n.venue,onChange:t=>s({...n,venue:t.target.value})})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:[e.jsx("label",{style:{fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontSize:"15px",color:"#0F2B2B"},children:"Your Message"}),e.jsx("textarea",{placeholder:"Write your message or catering requirements here...",className:"catering-form-textarea",value:n.message,onChange:t=>s({...n,message:t.target.value})})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"16px",paddingTop:"8px"},children:[e.jsx("span",{style:{fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontSize:"14px",lineHeight:"19px",color:"#0F2B2B"},children:"The button opens a text to (562) 387-8890 with your details. Nothing is sent from this page."}),e.jsx("button",{type:"submit",disabled:h,className:"form-cta-btn",style:{width:"100%",height:"52px",padding:"14px 22px"},children:e.jsxs("div",{className:"btn-text-track",style:{width:"100%"},children:[e.jsx("span",{className:"btn-text-primary",style:{fontFamily:"'Inter Tight', sans-serif",fontWeight:500,fontSize:"18px",lineHeight:"24px",color:"inherit",textAlign:"center"},children:b?"Text Ready To Send ✓":h?"Opening Messages...":"Text Us Your Event"}),e.jsx("span",{className:"btn-text-secondary",style:{fontFamily:"'Inter Tight', sans-serif",fontWeight:500,fontSize:"18px",lineHeight:"24px",color:"inherit",textAlign:"center"},children:b?"Text Ready To Send ✓":h?"Opening Messages...":"Text Us Your Event"})]})})]})]})]}):e.jsxs("div",{style:{width:"1600px",height:"1077px",position:"absolute",left:0,top:0,transform:`scale(${u})`,transformOrigin:"top left",backgroundColor:"#FFF8EE"},children:[e.jsxs("div",{style:{position:"absolute",width:"834px",height:"188px",left:"calc(50% - 834px / 2)",top:"80px",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",padding:"0px",gap:"20px"},children:[e.jsxs(r.div,{variants:S,initial:"hidden",animate:l?"visible":"hidden",style:{width:"181px",height:"24px",display:"flex",flexDirection:"row",alignItems:"center",padding:"0px",gap:"5px",flex:"none",order:0,flexGrow:0},children:[e.jsx(r.div,{animate:l?{rotate:[0,-12,0],scale:[1,1.15,1]}:{rotate:0,scale:1},transition:{duration:.6,delay:.2},children:e.jsx(v,{size:22,color:"#0C5753"})}),e.jsx("span",{style:{width:"127px",height:"24px",fontFamily:"'Inter Tight', sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"18px",lineHeight:"24px",textAlign:"center",textTransform:"capitalize",color:"#000101",whiteSpace:"nowrap",flex:"none",flexGrow:0},children:"Book Your Event"}),e.jsx(r.div,{animate:l?{rotate:[0,12,0],scale:[1,1.15,1]}:{rotate:0,scale:1},transition:{duration:.6,delay:.2},children:e.jsx(v,{size:22,color:"#0C5753"})})]}),e.jsxs(r.h2,{variants:z,initial:"hidden",animate:l?"visible":"hidden",style:{margin:0,width:"834px",height:"144px",fontFamily:"'Cherry Cream Soda', cursive, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"62px",lineHeight:"72px",textAlign:"center",color:"#2A2520",flex:"none",order:1,flexGrow:0},children:[e.jsxs("span",{style:{display:"block"},children:[e.jsx(r.span,{variants:c,style:{display:"inline-block",marginRight:"14px"},children:"Let’s"}),e.jsx(r.span,{variants:c,style:{display:"inline-block",marginRight:"14px"},children:"Plan"}),e.jsx(r.span,{variants:c,style:{display:"inline-block",marginRight:"14px"},children:"Your"}),e.jsx(r.span,{variants:c,style:{display:"inline-block"},children:"Event"})]}),e.jsx("span",{style:{display:"block"},children:e.jsx(r.span,{variants:c,style:{display:"inline-block"},children:"Together"})})]})]}),e.jsxs(r.form,{onSubmit:G,variants:E,initial:"hidden",animate:l?"visible":"hidden",style:{position:"absolute",width:"1074px",height:"689px",left:"calc(50% - 1074px / 2)",top:"308px",backgroundColor:"#FFFFFF",boxSizing:"border-box",borderRadius:"0px"},children:[e.jsxs("div",{style:{position:"absolute",width:"490px",height:"86.57px",left:"40px",top:"40px",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px",gap:"16.57px"},children:[e.jsx("label",{style:{width:"490px",height:"20px",fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"16px",lineHeight:"20px",color:"#0F2B2B",flex:"none",order:0,alignSelf:"stretch",flexGrow:0},children:"Full Name"}),e.jsx("input",{type:"text",required:!0,placeholder:"Enter your full name",className:"catering-form-input",value:n.fullName,onChange:t=>s({...n,fullName:t.target.value}),style:{width:"490px",height:"50px",flex:"none",order:1,flexGrow:0}})]}),e.jsxs("div",{style:{position:"absolute",width:"490px",height:"86.57px",left:"554px",top:"40px",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px",gap:"16.57px"},children:[e.jsx("label",{style:{width:"490px",height:"20px",fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"16px",lineHeight:"20px",color:"#0F2B2B",flex:"none",order:0,alignSelf:"stretch",flexGrow:0},children:"Phone Number"}),e.jsx("input",{type:"tel",required:!0,placeholder:"Enter your phone number",className:"catering-form-input",value:n.phone,onChange:t=>s({...n,phone:t.target.value}),style:{width:"490px",height:"50px",flex:"none",order:1,flexGrow:0}})]}),e.jsxs("div",{ref:F,style:{position:"absolute",width:"490px",height:"86.57px",left:"40px",top:"157px",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px",gap:"16.57px",zIndex:f?50:10},children:[e.jsx("label",{style:{width:"490px",height:"20px",fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"16px",lineHeight:"20px",color:"#0F2B2B",flex:"none",order:0,alignSelf:"stretch",flexGrow:0},children:"Event Type"}),e.jsxs("div",{style:{position:"relative",width:"490px",height:"50px",flex:"none",order:1,flexGrow:0},children:[e.jsx("input",{type:"text",placeholder:"Select event type",className:"catering-form-input",value:n.eventType,onChange:t=>{s({...n,eventType:t.target.value}),d(!0)},onClick:()=>d(t=>!t),style:{width:"490px",height:"50px",cursor:"pointer",paddingRight:"44px"}}),e.jsx("div",{onClick:t=>{t.stopPropagation(),d(i=>!i)},style:{position:"absolute",right:"18px",top:"50%",transform:`translateY(-50%) ${f?"rotate(180deg)":"rotate(0deg)"}`,transition:"transform 0.25s ease",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#0C5753",padding:"4px",zIndex:2},children:e.jsx("svg",{width:"14",height:"9",viewBox:"0 0 14 9",fill:"none",children:e.jsx("path",{d:"M1 1.5L7 7.5L13 1.5",stroke:"#0C5753",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})}),f&&e.jsx("div",{className:"catering-dropdown-list",style:{position:"absolute",top:"54px",left:0,width:"490px",backgroundColor:"#FFFFFF",border:"1px solid rgba(12, 87, 83, 0.25)",boxShadow:"0 12px 32px rgba(43, 36, 32, 0.15)",zIndex:100,maxHeight:"250px",overflowY:"auto"},children:B.map(t=>e.jsxs("div",{onMouseDown:i=>{i.preventDefault(),s({...n,eventType:t}),d(!1)},className:"catering-dropdown-option",style:{padding:"12px 20px",fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontSize:"15px",color:n.eventType===t?"#0C5753":"#0F2B2B",fontWeight:n.eventType===t?600:400,backgroundColor:n.eventType===t?"#FFF8EE":"#FFFFFF",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"1px solid #FFF8EE",transition:"background-color 0.15s ease, color 0.15s ease"},children:[e.jsx("span",{children:t}),n.eventType===t&&e.jsx("span",{style:{color:"#0C5753",fontWeight:700},children:"✓"})]},t))})]})]}),e.jsxs("div",{style:{position:"absolute",width:"490px",height:"86.57px",left:"554px",top:"157px",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px",gap:"16.57px",zIndex:5},children:[e.jsx("label",{style:{width:"490px",height:"20px",fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"16px",lineHeight:"20px",color:"#0F2B2B",flex:"none",order:0,alignSelf:"stretch",flexGrow:0},children:"Event Date"}),e.jsxs("div",{style:{position:"relative",width:"490px",height:"50px",flex:"none",order:1,flexGrow:0},children:[e.jsx("input",{type:"text",readOnly:!0,placeholder:"Select event date",className:"catering-form-input",value:n.eventDate?I(n.eventDate):"",onClick:()=>{var t,i,o;try{(i=(t=g.current)==null?void 0:t.showPicker)==null||i.call(t)}catch{(o=g.current)==null||o.focus()}},style:{width:"490px",height:"50px",cursor:"pointer",paddingRight:"44px"}}),e.jsx("input",{ref:g,type:"date","aria-label":"Select event date",value:n.eventDate,onChange:t=>s({...n,eventDate:t.target.value}),onClick:t=>{var i,o;try{(o=(i=t.currentTarget).showPicker)==null||o.call(i)}catch{}},className:"catering-native-date",style:{position:"absolute",left:0,top:0,width:"100%",height:"100%",opacity:0,cursor:"pointer",zIndex:2}}),e.jsx("div",{onClick:()=>{var t,i,o;try{(i=(t=g.current)==null?void 0:t.showPicker)==null||i.call(t)}catch{(o=g.current)==null||o.focus()}},style:{position:"absolute",right:"18px",top:"50%",transform:"translateY(-50%)",pointerEvents:"none",display:"flex",alignItems:"center",justifyContent:"center",color:"#0C5753",zIndex:3},children:e.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2",ry:"2"}),e.jsx("line",{x1:"16",y1:"2",x2:"16",y2:"6"}),e.jsx("line",{x1:"8",y1:"2",x2:"8",y2:"6"}),e.jsx("line",{x1:"3",y1:"10",x2:"21",y2:"10"})]})})]})]}),e.jsxs("div",{style:{position:"absolute",width:"490px",height:"86.57px",left:"40px",top:"274px",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px",gap:"16.57px"},children:[e.jsx("label",{style:{width:"490px",height:"20px",fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"16px",lineHeight:"20px",color:"#0F2B2B",flex:"none",order:0,alignSelf:"stretch",flexGrow:0},children:"Number of Guest"}),e.jsx("input",{type:"text",placeholder:"Enter number of guests (e.g. 150)",className:"catering-form-input",value:n.guests,onChange:t=>s({...n,guests:t.target.value}),style:{width:"490px",height:"50px",flex:"none",order:1,flexGrow:0}})]}),e.jsxs("div",{style:{position:"absolute",width:"490px",height:"86.57px",left:"554px",top:"274px",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px",gap:"16.57px"},children:[e.jsx("label",{style:{width:"490px",height:"20px",fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"16px",lineHeight:"20px",color:"#0F2B2B",flex:"none",order:0,alignSelf:"stretch",flexGrow:0},children:"Event Venue"}),e.jsx("input",{type:"text",placeholder:"Enter event venue or location",className:"catering-form-input",value:n.venue,onChange:t=>s({...n,venue:t.target.value}),style:{width:"490px",height:"50px",flex:"none",order:1,flexGrow:0}})]}),e.jsxs("div",{style:{position:"absolute",width:"1004px",height:"173.57px",left:"40px",top:"391px",display:"flex",flexDirection:"column",alignItems:"flex-start",padding:"0px",gap:"16.57px"},children:[e.jsx("label",{style:{width:"1004px",height:"20px",fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"16px",lineHeight:"20px",color:"#0F2B2B",flex:"none",order:0,alignSelf:"stretch",flexGrow:0},children:"Your Message"}),e.jsx("textarea",{placeholder:"Write your message or catering requirements here...",className:"catering-form-textarea",value:n.message,onChange:t=>s({...n,message:t.target.value}),style:{width:"1004px",height:"137px",flex:"none",order:1,flexGrow:0}})]}),e.jsxs("div",{style:{position:"absolute",width:"1004px",height:"54px",left:"40px",top:"595px",display:"flex",flexDirection:"row",alignItems:"center",padding:"0px",gap:"290px"},children:[e.jsx("div",{style:{width:"456px",height:"40px",fontFamily:"'Century Gothic', 'CenturyGothic', AppleGothic, sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"16px",lineHeight:"20px",color:"#0F2B2B",flex:"none",order:0,flexGrow:0},children:"The button opens a text to (562) 387-8890 with your details. Nothing is sent from this page."}),e.jsx("button",{type:"submit",disabled:h,className:"form-cta-btn",style:{width:"258px",height:"54px",padding:"14px 22px",gap:"5px",flex:"none",order:1,flexGrow:0},children:e.jsxs("div",{className:"btn-text-track",style:{width:"214px"},children:[e.jsx("span",{className:"btn-text-primary",style:{fontFamily:"'Inter Tight', sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"20px",lineHeight:"26px",color:"#FFFFFF",whiteSpace:"nowrap"},children:b?"Inquiry Sent! ✓":h?"Sending...":"Text Us Your Event"}),e.jsx("span",{className:"btn-text-secondary",style:{fontFamily:"'Inter Tight', sans-serif",fontStyle:"normal",fontWeight:400,fontSize:"20px",lineHeight:"26px",color:"#FFFFFF",whiteSpace:"nowrap"},children:b?"Inquiry Sent! ✓":h?"Sending...":"Text Us Your Event"})]})})]})]})]})]})}export{W as default};
