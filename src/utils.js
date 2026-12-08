import products from './data/products.json';
export const money = n => new Intl.NumberFormat('en-IN', {style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
export const categories = ['All','Bags','Footwear','Wallets','Belts','Accessories'];
export function selectProducts(list,{category='All',query='',sort='featured'}={}) {
 const result=list.filter(p=>(category==='All'||p.category===category)&&`${p.name} ${p.category} ${p.color}`.toLowerCase().includes(query.trim().toLowerCase()));
 if(sort==='price-low')result.sort((a,b)=>a.price-b.price);
 if(sort==='price-high')result.sort((a,b)=>b.price-a.price);
 if(sort==='name')result.sort((a,b)=>a.name.localeCompare(b.name));
 return result;
}
export function sanitizeStore(value) {
 const ids=new Set(products.map(p=>p.id));
 return {wishlist:[...new Set(Array.isArray(value?.wishlist)?value.wishlist.filter(id=>ids.has(id)):[])],cart:Array.isArray(value?.cart)?value.cart.filter(x=>ids.has(x?.id)&&Number.isInteger(x.quantity)&&x.quantity>0).reduce((all,x)=>{if(!all.some(y=>y.id===x.id))all.push({id:x.id,quantity:Math.min(x.quantity,20)});return all;},[]):[]};
}
