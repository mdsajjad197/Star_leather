import {useRef} from 'react';
import {Compass,Diamond,Leaf,Scissors,ShieldCheck,Sparkles} from 'lucide-react';
import gsap from 'gsap';
import {useGSAP} from '@gsap/react';

gsap.registerPlugin(useGSAP);

const items=[
 {icon:Sparkles,label:'STAR LEATHER',sub:'EST. AMBUR'},
 {icon:Compass,label:'AMBUR HERITAGE',sub:'TAMIL NADU'},
 {icon:ShieldCheck,label:'FULL-GRAIN LEATHER',sub:'AUTHENTIC GRADE'},
 {icon:Scissors,label:'HAND-STITCHED',sub:'MASTER ARTISANS'},
 {icon:Leaf,label:'RESPONSIBLE CRAFT',sub:'THOUGHTFUL CARE'},
 {icon:Diamond,label:'BUILT TO LAST',sub:'EVERYDAY ICONS'}
];

export default function BrandMarquee(){
 const wrap=useRef();
 const track=useRef();
 const tween=useRef();

 useGSAP(()=>{
  const mm=gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   tween.current=gsap.to(track.current,{
    xPercent:-50,
    duration:28,
    ease:'none',
    repeat:-1
   });
  });
  return()=>{
   tween.current=null;
   mm.revert();
  };
 },{scope:wrap});

 const setSpeed=rate=>{
  if(tween.current)gsap.to(tween.current,{timeScale:rate,duration:.4,ease:'power2.out'});
 };

 return(
  <section
   ref={wrap}
   className="brand-marquee"
   aria-label="Star Leather craft and brand highlights"
   onMouseEnter={()=>setSpeed(.25)}
   onMouseLeave={()=>setSpeed(1)}
  >
   <div ref={track} className="marquee-track">
    {[0,1].map(copy=>(
     <div key={copy} className="marquee-group" aria-hidden={copy===1}>
      {items.map(({icon:Icon,label,sub})=>(
       <div className="marquee-item" key={`${copy}-${label}`}>
        <span className="marquee-badge"><Icon size={16} strokeWidth={1.6}/></span>
        <div className="marquee-text">
         <strong>{label}</strong>
         <span>{sub}</span>
        </div>
        <i className="marquee-sep" aria-hidden="true"/>
       </div>
      ))}
     </div>
    ))}
   </div>
  </section>
 );
}
