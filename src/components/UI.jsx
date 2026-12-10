import {useEffect,useRef,useState} from 'react';
import {Link,NavLink,useLocation,useNavigate} from 'react-router-dom';
import {ArrowRight,ChevronDown,Heart,Menu,Search,ShoppingBag,MapPin,Truck,ShieldCheck,Headphones,X,Instagram,Mail,Leaf,Scissors,Diamond,Minus,Plus} from 'lucide-react';
import FooterVisual from './FooterVisual';
import gsap from 'gsap';
import {useGSAP} from '@gsap/react';
import {useShop} from '../store';
export function Button({to,children,variant='',className='',...props}) {const cls=`button ${variant} ${className}`;return to?<Link className={cls} to={to} {...props}>{children}<ArrowRight size={17}/></Link>:<button className={cls} {...props}>{children}<ArrowRight size={17}/></button>}
export function Brand(){return <Link to="/" className="brand" aria-label="Star Leather home">STAR LEATHER<span>.</span></Link>}
export function Header(){
 const {cart,wishlist}=useShop(),[menu,setMenu]=useState(false),[search,setSearch]=useState(false),[query,setQuery]=useState('');
 const location=useLocation(),navigate=useNavigate(),panel=useRef(),menuButton=useRef(),searchButton=useRef();
 useEffect(()=>{setMenu(false);setSearch(false)},[location.pathname,location.search]);
 useEffect(()=>{if(!menu&&!search)return;const close=e=>{if(e.key==='Escape'){setMenu(false);setSearch(false);(search?searchButton:menuButton).current?.focus()}};document.addEventListener('keydown',close);return()=>document.removeEventListener('keydown',close)},[menu,search]);
 useGSAP(()=>{if(menu&&!matchMedia('(prefers-reduced-motion: reduce)').matches)gsap.from(panel.current,{height:0,opacity:0,duration:.35,ease:'power2.out',clearProps:'height,opacity'});},{dependencies:[menu],scope:panel});
 return <><div className="announcement"><span><MapPin/> Ambur, Tamil Nadu, India <span className="location-extra">¦ The Leather Capital of India</span></span><div><span><Truck/> <span className="shipping-full">Free Shipping on Orders Above ₹2,999*</span><span className="shipping-short">Free Shipping Above ₹2,999*</span></span><span className="announcement-extra"><ShieldCheck/> Authentic Leather</span><Link to="/contact" className="announcement-extra"><Headphones/> Support</Link></div></div>
 <header className="header"><button ref={menuButton} className="icon-button menu-trigger" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} aria-controls="mobile-menu" onClick={()=>{setMenu(!menu);setSearch(false)}}>{menu?<X/>:<Menu/>}</button><Brand/><nav className="desktop-nav" aria-label="Main navigation">{[['/','Home'],['/about','About'],['/products','Products'],['/services','Services']].map(([url,label])=><NavLink key={url} to={url}>{label}{['Products','Services'].includes(label)&&<ChevronDown size={13}/>}</NavLink>)}</nav><div className="header-actions"><button ref={searchButton} className="icon-button" aria-label="Search products" aria-expanded={search} aria-controls="site-search" onClick={()=>{setSearch(!search);setMenu(false)}}><Search/></button><Link to="/wishlist" className="icon-button wishlist-nav" aria-label={`Wishlist, ${wishlist.length} items`}><Heart/>{wishlist.length>0&&<span className="count">{wishlist.length}</span>}</Link><Link to="/cart" className="icon-button" aria-label={`Shopping bag, ${cart.reduce((n,p)=>n+p.quantity,0)} items`}><ShoppingBag/><span className="count">{cart.reduce((n,p)=>n+p.quantity,0)}</span></Link></div></header>
 {menu&&<nav id="mobile-menu" ref={panel} className="mobile-menu" aria-label="Mobile navigation">{[['/','Home'],['/about','About'],['/products','Products'],['/services','Services'],['/wishlist','Wishlist'],['/contact','Contact']].map(([to,label])=><NavLink key={to} to={to}>{label}<ArrowRight size={18}/></NavLink>)}</nav>}
 {search&&<form id="site-search" className="search-panel" onSubmit={e=>{e.preventDefault();navigate(`/products?q=${encodeURIComponent(query)}`)}}><label htmlFor="global-search">Find your next everyday essential</label><div><input id="global-search" autoFocus type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search bags, footwear, wallets…"/><Button type="submit">Search</Button></div></form>}</>
}
export function Features(){return <div className="features">{[[Leaf,'Genuine Leather','Ethically sourced*'],[Scissors,'Ambur Craftsmanship','A tradition of expertise'],[Diamond,'Built to Last','Durable & timeless']].map(([Icon,title,copy])=><div key={title}><span className="feature-icon"><Icon strokeWidth={1.3}/></span><div><strong>{title}</strong><p>{copy}</p></div></div>)}</div>}
export function Quantity({value,onChange,id='quantity'}){return <div className="quantity" aria-label="Quantity"><button aria-label="Decrease quantity" disabled={value<=1} onClick={()=>onChange(value-1)}><Minus size={16}/></button><label className="sr-only" htmlFor={id}>Quantity</label><input id={id} type="number" min="1" max="20" value={value} onChange={e=>onChange(Math.max(1,Math.min(20,Math.floor(Number(e.target.value))||1)))}/><button aria-label="Increase quantity" disabled={value>=20} onClick={()=>onChange(value+1)}><Plus size={16}/></button></div>}
export function Newsletter(){const [email,setEmail]=useState(''),[sent,setSent]=useState(false);return <form className="newsletter" onSubmit={e=>{e.preventDefault();setSent(true)}}><label className="sr-only" htmlFor="newsletter-email">Your email address</label><input id="newsletter-email" type="email" required maxLength={254} autoComplete="email" placeholder="Your email address" value={email} onChange={e=>{setEmail(e.target.value);setSent(false)}}/><button aria-label="Subscribe to newsletter"><ArrowRight size={18}/></button>{sent&&<p role="status">Preview only — your email has not been submitted.</p>}</form>}
export function Footer(){
 return(
  <footer className="site-footer">
   <div className="footer-shell">
    <div className="footer-top">
     <div className="footer-brand-col">
      <Link to="/" className="footer-logo" aria-label="Star Leather home">
       <svg viewBox="0 0 36 36" width="24" height="24" aria-hidden="true">
        <path d="M12 4 C15 7, 21 7, 24 4 L30 8 C27 13, 27 18, 32 22 L29 29 C24 27, 21 30, 22 34 L18 35 L14 34 C15 30, 12 27, 7 29 L4 22 C9 18, 9 13, 6 8 Z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round"/>
       </svg>
       <span>STAR LEATHER<b>.</b></span>
      </Link>
      <p className="footer-desc">Handcrafted leather goods from Ambur, Tamil Nadu — built for the everyday, crafted to last.</p>
      <Newsletter/>
      <div className="footer-icons">
       <Link to="/contact" aria-label="Email or enquire"><Mail size={16}/></Link>
       <Link to="/about" aria-label="Ambur workshop story"><MapPin size={16}/></Link>
       <Link to="/services" aria-label="Craftsmanship and leather care"><Instagram size={16}/></Link>
      </div>
     </div>

     <div className="footer-columns">
      <div>
       <h2>Collection</h2>
       <Link to="/products?category=Bags">Bags &amp; Duffle</Link>
       <Link to="/products?category=Footwear">Oxford Footwear</Link>
       <Link to="/products?category=Wallets">Wallets</Link>
       <Link to="/products">All Products</Link>
      </div>
      <div>
       <h2>Heritage</h2>
       <Link to="/about">Our Story</Link>
       <Link to="/about#responsibility">Responsible Choice</Link>
       <Link to="/services">Artisan Craft</Link>
      </div>
      <div>
       <h2>Customer Care</h2>
       <Link to="/contact">Contact Us</Link>
       <Link to="/services">Leather Care</Link>
       <Link to="/wishlist">Wishlist</Link>
       <Link to="/cart">Shopping Bag</Link>
      </div>
      <div>
       <h2>Studio</h2>
       <Link to="/contact">Ambur, Tamil Nadu</Link>
       <Link to="/products">Free Shipping*</Link>
       <Link to="/about">Preview Notes</Link>
      </div>
     </div>
    </div>

    <div className="footer-meta">
     <span>© {new Date().getFullYear()} STAR LEATHER. All rights reserved.</span>
     <span>Crafted in Ambur · *Illustrative prices &amp; preview catalogue</span>
    </div>

    <div className="footer-stage">
     <FooterVisual/>
     <div className="footer-giant" aria-hidden="true">STAR LEATHER</div>
    </div>
   </div>
  </footer>
 );
}
export function EmptyState({title,children}){return <div className="empty-state"><ShoppingBag size={36} strokeWidth={1}/><h2>{title}</h2><p>{children}</p><Button to="/products">Explore the collection</Button></div>}
