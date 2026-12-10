import {useRef} from 'react';
import {Link} from 'react-router-dom';
import {ArrowUpRight} from 'lucide-react';
import gsap from 'gsap';
import {useGSAP} from '@gsap/react';

gsap.registerPlugin(useGSAP);

const slides=[
 {src:'/images/hero-clean.webp',title:'Classic Leather Duffle',tag:'Bags',to:'/products/classic-duffle'},
 {src:'/images/collection-bags.webp',title:'Structured Leather Tote',tag:'Collection',to:'/products?category=Bags'},
 {src:'/images/messenger.webp',title:'Heritage Messenger Bag',tag:'Bags',to:'/products/heritage-messenger'},
 {src:'/images/shoes.webp',title:'Oxford Leather Shoes',tag:'Footwear',to:'/products/oxford-shoes'},
 {src:'/images/wallet.webp',title:'Premium Bi-Fold Wallet',tag:'Wallets',to:'/products/bifold-wallet'},
 {src:'/images/craftsmanship.webp',title:'Hand-Stitched Craft',tag:'Ambur',to:'/services'},
 {src:'/images/ambur.webp',title:'Ambur Heritage',tag:'Story',to:'/about'}
];

export default function FlexCarousel(){
 const wrap=useRef();
 const track=useRef();
 const tween=useRef();

 useGSAP(()=>{
  const mm=gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   tween.current=gsap.to(track.current,{
    xPercent:-50,
    duration:36,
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
  if(tween.current)gsap.to(tween.current,{timeScale:rate,duration:.45,ease:'power2.out'});
 };

 return(
  <section
   ref={wrap}
   className="flex-carousel"
   aria-label="Curated leather gallery"
   onMouseEnter={()=>setSpeed(.16)}
   onMouseLeave={()=>setSpeed(1)}
  >
   <div className="flex-carousel-head">
    <div>
     <p className="eyebrow">Atelier gallery</p>
     <h2>Crafted in Motion</h2>
    </div>
    <Link to="/products" className="text-link">Explore full catalogue <ArrowUpRight size={16}/></Link>
   </div>

   <div className="flex-carousel-stage">
    <div className="flex-glass-edge left" aria-hidden="true"/>
    <div className="flex-glass-edge right" aria-hidden="true"/>

    <div className="flex-carousel-viewport">
     <div ref={track} className="flex-carousel-track">
      {[0,1].map(copy=>(
       <div key={copy} className="flex-carousel-group" aria-hidden={copy===1}>
        {slides.map(item=>(
         <Link
          key={`${copy}-${item.src}`}
          to={item.to}
          className="flex-carousel-card"
          tabIndex={copy===1?-1:undefined}
         >
          <img src={item.src} alt={copy===1?'':item.title} width="320" height="220" loading="lazy"/>
          <span className="flex-card-glass">
           <span>
            <small>{item.tag}</small>
            <strong>{item.title}</strong>
           </span>
           <ArrowUpRight size={15} aria-hidden="true"/>
          </span>
         </Link>
        ))}
       </div>
      ))}
     </div>
    </div>
   </div>
  </section>
 );
}
