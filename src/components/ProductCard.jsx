import {Link} from 'react-router-dom';
import {Heart,Star} from 'lucide-react';
import {useShop} from '../store';
import {money} from '../utils';
export default function ProductCard({product}) {
 const {wishlist,toggleWishlist}=useShop(),saved=wishlist.includes(product.id);
 return <article className="product-card" data-flip-id={product.id}><div className="product-photo"><Link to={`/products/${product.id}`} tabIndex={-1} aria-hidden="true"><img src={`/images/${product.image}.webp`} alt="" loading="lazy" width="240" height="134"/></Link><button className={`favorite ${saved?'saved':''}`} aria-label={`${saved?'Remove':'Save'} ${product.name}${saved?' from':' to'} wishlist`} aria-pressed={saved} onClick={()=>toggleWishlist(product.id)}><Heart size={17} fill={saved?'currentColor':'none'}/></button></div><div className="product-info"><Link to={`/products/${product.id}`}><h3>{product.name}</h3></Link><div><strong>{money(product.price)}</strong><span className="rating"><Star size={13} fill="currentColor"/><span>{product.rating}</span><small>({product.reviews})</small></span></div></div></article>
}
