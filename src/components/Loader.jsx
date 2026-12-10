import {useRef,useState} from 'react';
import gsap from 'gsap';
import {useGSAP} from '@gsap/react';

gsap.registerPlugin(useGSAP);

export default function Loader({onComplete}){
 const root=useRef();
 const [progress,setProgress]=useState(0);

 useGSAP(()=>{
  const mm=gsap.matchMedia();
  const state={val:0};

  mm.add('(prefers-reduced-motion: reduce)',()=>{
   setProgress(100);
   const timer=setTimeout(()=>{
    gsap.to(root.current,{opacity:0,duration:.2,onComplete});
   },150);
   return()=>clearTimeout(timer);
  });

  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   const tl=gsap.timeline({
    onComplete:()=>{
     gsap.to(root.current,{
      opacity:0,
      scale:1.015,
      duration:.55,
      ease:'power2.inOut',
      onComplete
     });
    }
   });

   gsap.to('.loader-ring-spin',{
    rotation:360,
    transformOrigin:'50% 50%',
    duration:2.2,
    ease:'none',
    repeat:-1
   });

   tl.from('.loader-corner-tl',{x:-35,y:-35,opacity:0,duration:.6,ease:'power3.out'},0)
     .from('.loader-corner-br',{x:35,y:35,opacity:0,duration:.6,ease:'power3.out'},0)
     .from('.loader-townscape',{opacity:0,y:16,duration:.7,ease:'power2.out'},.1)
     .from('.loader-emblem',{scale:.82,opacity:0,duration:.6,ease:'back.out(1.4)'},.1)
     .from('.loader-title',{y:18,opacity:0,duration:.55,ease:'power3.out'},.25)
     .from('.loader-location, .loader-tagline',{y:12,opacity:0,stagger:.1,duration:.45,ease:'power2.out'},.4)
     .to('.loader-ring-arc',{strokeDashoffset:0,duration:1.35,ease:'power2.inOut'},.15)
     .to(state,{
      val:100,
      duration:1.35,
      ease:'power2.inOut',
      onUpdate:()=>setProgress(Math.round(state.val))
     },.15)
     .to({},{duration:.2});
  });

  return()=>mm.revert();
 },{scope:root});

 return(
  <div ref={root} className="site-loader" role="status" aria-live="polite" aria-label="Initializing Star Leather">
   <svg className="loader-curves" viewBox="0 0 1440 810" preserveAspectRatio="none" aria-hidden="true">
    <path d="M-40 520 C 320 260, 720 140, 1480 -40" fill="none" stroke="rgba(255,255,255,0.68)" strokeWidth="2.5"/>
    <path d="M-40 310 C 260 150, 520 50, 820 -40" fill="none" stroke="rgba(255,255,255,0.52)" strokeWidth="1.8"/>
    <path d="M620 850 C 980 650, 1240 430, 1500 220" fill="none" stroke="rgba(255,255,255,0.62)" strokeWidth="2.2"/>
    <path d="M920 850 C 1180 710, 1340 580, 1500 450" fill="none" stroke="rgba(255,255,255,0.48)" strokeWidth="1.6"/>
   </svg>

   <div className="loader-corner loader-corner-tl" aria-hidden="true">
    <img src="/images/leather-texture.webp" alt=""/>
    <span className="loader-stitch"/>
   </div>

   <div className="loader-corner loader-corner-br" aria-hidden="true">
    <img src="/images/leather-texture.webp" alt=""/>
    <span className="loader-stitch"/>
   </div>

   <div className="loader-townscape" aria-hidden="true">
    <img src="/images/ambur.webp" alt=""/>
   </div>

   <div className="loader-center">
    <div className="loader-emblem">
     <svg className="loader-ring" viewBox="0 0 180 180" aria-hidden="true">
      <defs>
       <linearGradient id="loader-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f3dec3" stopOpacity="0.25"/>
        <stop offset="45%" stopColor="#b97742" stopOpacity="0.9"/>
        <stop offset="100%" stopColor="#4c210b" stopOpacity="1"/>
       </linearGradient>
      </defs>
      <circle cx="90" cy="90" r="76" fill="none" stroke="rgba(90, 40, 16, 0.12)" strokeWidth="5"/>
      <g className="loader-ring-spin">
       <circle
        className="loader-ring-arc"
        cx="90"
        cy="90"
        r="76"
        fill="none"
        stroke="url(#loader-ring-grad)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray="477.5"
        strokeDashoffset="360"
        transform="rotate(-90 90 90)"
       />
       <circle cx="90" cy="14" r="6" fill="#2c1408" stroke="#fff7ec" strokeWidth="2"/>
      </g>
     </svg>

     <svg className="loader-hide-icon" viewBox="0 0 100 100" aria-hidden="true">
      <path
       d="M36 16 C44 21, 56 21, 64 16 L76 23 C70 33, 70 43, 81 51 L75 68 C65 65, 59 71, 62 82 L50 86 L38 82 C41 71, 35 65, 25 68 L19 51 C30 43, 30 33, 24 23 Z"
       fill="none"
       stroke="#57250c"
       strokeWidth="5.5"
       strokeLinejoin="round"
      />
      <path
       d="M39 24 C45 27, 55 27, 61 24 L68 28 C64 36, 64 44, 72 51 L68 61 C61 60, 56 65, 57 74 L50 77 L43 74 C44 65, 39 60, 32 61 L28 51 C36 44, 36 36, 32 28 Z"
       fill="none"
       stroke="#824621"
       strokeWidth="2"
       strokeLinejoin="round"
      />
     </svg>
    </div>

    <p className="loader-title">STAR LEATHER</p>

    <div className="loader-location">
     <span className="loader-rule"/>
     <span>AMBUR &bull; TAMIL NADU</span>
     <span className="loader-rule"/>
    </div>

    <div className="loader-tagline">
     <span className="loader-rule short"/>
     <em>Crafted in Ambur</em>
     <span className="loader-rule short"/>
    </div>

    <div className="loader-init">
     <span>Initializing… {progress}%</span>
     <div className="loader-bar"><i style={{width:`${progress}%`}}/></div>
    </div>
   </div>
  </div>
 );
}
