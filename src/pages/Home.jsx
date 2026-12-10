import {useEffect,useRef,useState} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {ArrowRight,ChevronLeft,ChevronRight,Leaf,Quote,Star} from 'lucide-react';
import gsap from 'gsap';
import {Flip} from 'gsap/Flip';
import {useGSAP} from '@gsap/react';
import products from '../data/products.json';
import collections from '../data/collections.json';
import ProductCard from '../components/ProductCard';
import {Button,Features} from '../components/UI';
import BrandMarquee from '../components/BrandMarquee';
import FlexCarousel from '../components/FlexCarousel';
import {categories,selectProducts} from '../utils';
gsap.registerPlugin(Flip,useGSAP);
export function ProductGrid({category='All',query='',sort='featured'}){
 const root=useRef(),state=useRef();const list=selectProducts(products,{category,query,sort});
 useGSAP(()=>{if(state.current&&!matchMedia('(prefers-reduced-motion: reduce)').matches)Flip.from(state.current,{duration:.45,ease:'power2.inOut',absolute:true,onEnter:els=>gsap.fromTo(els,{opacity:0,scale:.95},{opacity:1,scale:1,duration:.3})});return()=>{state.current=Flip.getState(root.current?.querySelectorAll('.product-card')||[])}},{scope:root,dependencies:[category,query,sort]});
 return <div ref={root} className="product-grid">{list.map(p=><ProductCard key={p.id} product={p}/>)}{!list.length&&<div className="no-results"><h3>No matching pieces yet.</h3><p>{category==='Belts'||category==='Accessories'?'This collection is awaiting confirmed products. Explore our bags, footwear and wallets.':'Try a different search or category.'}</p></div>}</div>
}
export function CategoryTabs({value,onChange}){return <div className="category-tabs" aria-label="Product categories">{categories.map(c=><button key={c} className={c===value?'selected':''} aria-pressed={c===value} onClick={()=>onChange(c)}>{c}</button>)}</div>}
export function Craftsmanship(){return <section className="craft-section" data-reveal><img src="/images/craftsmanship.webp" alt="Artisan hand-stitching brown leather" width="620" height="238" loading="lazy"/><div className="craft-copy"><p className="eyebrow">Our craftsmanship</p><h2>The Art of<br/>Leathercraft</h2><p>Skilled artisans from Ambur turn premium hides into lasting pieces with precision and care.</p><Button to="/services" variant="outline">Know Our Craft</Button></div><Features/></section>}
export function Heritage(){return <section className="heritage-banner" data-reveal><div><h2>Ambur’s Leather Legacy<br/>for a Modern World</h2><p>Authentic leather. Contemporary designs.<br/>A proud heritage from Ambur, India.</p></div><Button to="/about" variant="light-outline">Explore Our Story</Button></section>}
export function Story(){return <section className="story-row" data-reveal><img src="/images/ambur.webp" alt="Ambur-inspired townscape illustration" width="416" height="148" loading="lazy"/><div className="story-copy"><p className="eyebrow">Our story</p><h2>From Ambur to<br/>the World</h2><p>Rooted in Ambur’s rich leather heritage, we craft leather goods that blend traditional skill with contemporary design.</p><Button to="/about" variant="outline small">Read Our Story</Button></div><Link to="/about#responsibility" className="responsible"><Leaf size={30} strokeWidth={1.2}/><div><h3>A More<br/>Responsible Choice</h3><p>Thoughtful care. Lasting use.<br/>Discover our approach.</p></div><span className="circle"><ArrowRight size={19}/></span></Link></section>}
const quotes=[{quote:'Exceptional quality and craftsmanship.',name:'Arjun R., Bengaluru'},{quote:'Timeless design, beautifully considered.',name:'Sample customer review'}];
export function Testimonials(){const [index,setIndex]=useState(0);return <section className="testimonials" data-reveal><div><p className="eyebrow">A shared appreciation</p><h2>Loved by Our Community</h2><span className="sample-label">Illustrative testimonial from the design reference</span></div><blockquote aria-live="polite"><div className="stars">{[1,2,3,4,5].map(n=><Star size={12} fill="currentColor" key={n}/>)}</div><p>“{quotes[index].quote}”</p><cite>— {quotes[index].name}</cite></blockquote><div className="testimonial-controls"><button className="circle" aria-label="Previous testimonial" onClick={()=>setIndex((index+quotes.length-1)%quotes.length)}><ChevronLeft size={17}/></button><button className="circle" aria-label="Next testimonial" onClick={()=>setIndex((index+1)%quotes.length)}><ChevronRight size={17}/></button></div></section>}
const heroSlides=[
 {src:'/images/hero-clean.webp',alt:'Cognac leather duffle bag resting on linen with green foliage',pos:'65% 65%'},
 {src:'/images/messenger.webp',alt:'Handcrafted cognac heritage leather messenger bag with brass buckles',pos:'center center'},
 {src:'/images/shoes.webp',alt:'Handcrafted tan Oxford leather shoes',pos:'center center'}
];
const flexItems=[
 {src:'/images/hero-clean.webp',alt:'Cognac leather duffle bag resting on linen',title:'Classic Leather Duffle',subtitle:'Travel · Cognac'},
 {src:'/images/collection-bags.webp',alt:'Cognac leather tote bag with brass hardware',title:'Structured Leather Tote',subtitle:'Collection · Saddle'},
 {src:'/images/messenger.webp',alt:'Handcrafted cognac heritage leather messenger bag',title:'Heritage Messenger',subtitle:'Everyday · Cognac'},
 {src:'/images/shoes.webp',alt:'Brown leather Oxford shoes',title:'Oxford Leather Shoes',subtitle:'Footwear · Tan'},
 {src:'/images/wallet.webp',alt:'Espresso leather bi-fold wallet with brass snap',title:'Bi-Fold Wallet',subtitle:'Small Goods · Espresso'},
 {src:'/images/craftsmanship.webp',alt:'Artisan hand-stitching brown leather',title:'Artisan Hand-Stitching',subtitle:'Crafted in Ambur'},
 {src:'/images/duffle.webp',alt:'Classic leather duffle profile view',title:'Weekend Holdall',subtitle:'Travel · Heritage'},
 {src:'/images/ambur.webp',alt:'Ambur townscape illustration',title:'Ambur Heritage',subtitle:'Tamil Nadu'}
];
export default function Home(){
 const [category,setCategory]=useState('All');
 const [{index:slide,prev,dir},setSlideState]=useState({index:0,prev:null,dir:1});
 const [paused,setPaused]=useState(false);
 const heroMedia=useRef();

 const goTo=next=>{
  setSlideState(curr=>{
   if(next===curr.index)return curr;
   const last=heroSlides.length-1;
   const nextDir=(next>curr.index&&!(curr.index===0&&next===last))||(curr.index===last&&next===0)?1:-1;
   return{index:next,prev:curr.index,dir:nextDir};
  });
 };

 useEffect(()=>{
  if(paused||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const id=setInterval(()=>{
   setSlideState(curr=>({index:(curr.index+1)%heroSlides.length,prev:curr.index,dir:1}));
  },4500);
  return()=>clearInterval(id);
 },[paused]);

 useGSAP(()=>{
  if(prev===null||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const slides=heroMedia.current?.querySelectorAll('.hero-slide');
  if(!slides?.length)return;
  const activeEl=slides[slide];
  const prevEl=slides[prev];
  gsap.killTweensOf(slides);
  if(prevEl){
   gsap.fromTo(prevEl,{xPercent:0,opacity:1},{xPercent:-24*dir,opacity:0,duration:.7,ease:'power3.inOut',clearProps:'transform,opacity'});
  }
  if(activeEl){
   gsap.fromTo(activeEl,{xPercent:100*dir,opacity:1},{xPercent:0,opacity:1,duration:.7,ease:'power3.inOut',clearProps:'transform,opacity'});
  }
 },{scope:heroMedia,dependencies:[slide]});

 return <><section className="hero" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocus={()=>setPaused(true)} onBlur={()=>setPaused(false)}><div className="hero-copy"><h1><span>Discover</span><span>Premium</span><span>Leather Goods</span></h1><p>Handcrafted leather products from<br className="desktop-break"/> Ambur, Tamil Nadu — a legacy of quality,<br className="desktop-break"/> craftsmanship and trust.</p><Button to="/products">Shop the Collection</Button><div className="hero-decoration" role="tablist" aria-label="Hero showcase slides">{heroSlides.map((s,i)=><button key={s.src} type="button" role="tab" aria-selected={i===slide} aria-label={`Show slide ${i+1}`} className={i===slide?'active':''} onClick={()=>goTo(i)}><i/></button>)}</div></div><div className="hero-image" ref={heroMedia}>{heroSlides.map((s,i)=>{const cls=`hero-slide${i===slide?' active':i===prev?' prev':''}`;return <div key={s.src} className={cls} aria-hidden={i!==slide}><img src={s.src} alt={s.alt} width="536" height="470" style={{objectPosition:s.pos}} fetchPriority={i===0?'high':undefined}/></div>;})}<span className="heritage-seal">Ambur<br/>Leather<br/>Heritage</span></div></section><BrandMarquee/><div className="home-content"><section className="collections" data-reveal><div className="collection-intro"><p className="eyebrow">Featured collections</p><h2>Explore<br className="wide-only"/> Our Leather<br className="wide-only"/> Range</h2><p>Timeless essentials crafted<br/>for modern life.</p><Link to="/products" className="text-link">View all collections <ArrowRight size={17}/></Link></div><div className="collection-grid">{collections.map(c=><Link to={`/products?category=${c.category}`} className="collection-card" key={c.category}><img src={`/images/${c.image}.webp`} alt={c.alt} width="330" height="182" loading="lazy"/><div><h3><span className="collection-full">{c.name}</span><span className="collection-short">{c.short}</span></h3><span className="collection-explore">Explore <ArrowRight size={14}/></span><span className="circle"><ArrowRight size={17}/></span></div></Link>)}</div></section><Craftsmanship/><Heritage/><section className="shop-section" data-reveal><div className="category-row"><h2>Shop by Category</h2><CategoryTabs value={category} onChange={setCategory}/><Link className="text-link all-products" to="/products">View All Products <ArrowRight size={15}/></Link></div><div className="best-sellers"><div className="best-intro"><h2>Best Sellers</h2><p>Our most loved leather essentials.</p></div><ProductGrid category={category}/></div></section><Story/><Testimonials/></div><section className="flex-showcase" aria-label="Atelier gallery"><div className="flex-showcase-head"><div><p className="eyebrow">Atelier gallery</p><h2>Crafted in Motion</h2></div><Link to="/products" className="text-link">Explore full catalogue <ArrowRight size={16}/></Link></div><div className="flex-showcase-stage"><FlexCarousel items={flexItems} preset="liquid" cardHeight={0.54} gap={16} radius={18} fit="landscape" focusOnClick autoplay interval={3.5} captions captureWheel={false}/></div></section></>}
