import {createContext,useContext,useEffect,useState} from 'react';
import {sanitizeStore} from './utils';
const ShopContext=createContext();
const key='leather-shop-v1';
export function ShopProvider({children}) {
 const [state,setState]=useState(()=>{try{return sanitizeStore(JSON.parse(localStorage.getItem(key)));}catch{return {cart:[],wishlist:[]}}});
 const [notice,setNotice]=useState('');
 useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(state));}catch{setNotice('Your browser could not save this bag. It will remain available during this visit.')}},[state]);
 useEffect(()=>{if(!notice)return;const timer=setTimeout(()=>setNotice(''),4000);return()=>clearTimeout(timer)},[notice]);
 const toggleWishlist=id=>setState(s=>({...s,wishlist:s.wishlist.includes(id)?s.wishlist.filter(x=>x!==id):[...s.wishlist,id]}));
 const addToCart=(id,quantity=1)=>{setState(s=>({...s,cart:s.cart.some(x=>x.id===id)?s.cart.map(x=>x.id===id?{...x,quantity:Math.min(20,x.quantity+quantity)}:x):[...s.cart,{id,quantity}]}));setNotice('Added to your shopping bag.');};
 const updateQuantity=(id,quantity)=>setState(s=>({...s,cart:quantity<=0?s.cart.filter(x=>x.id!==id):s.cart.map(x=>x.id===id?{...x,quantity:Math.min(20,quantity)}:x)}));
 return <ShopContext.Provider value={{...state,toggleWishlist,addToCart,updateQuantity,setNotice}}>{children}<div className={`toast ${notice?'visible':''}`} role="status">{notice}</div></ShopContext.Provider>
}
export const useShop=()=>useContext(ShopContext);
