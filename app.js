// ===== LUXE NOIR - ECOMMERCE APP =====

// PRODUCT DATA - 16 products across 4 categories
const PRODUCTS = [
  {id:1,name:'Cashmere Overcoat',category:'Outerwear',price:289,originalPrice:389,rating:4.8,reviewCount:124,image:'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=500&fit=crop',description:'Luxurious cashmere-blend overcoat with a tailored silhouette. Perfect for elegant winter layering.',sizes:['S','M','L','XL'],colors:['#1a1a1a','#3d2b1f','#696969'],isNew:false,isBestseller:true},
  {id:2,name:'Silk Evening Dress',category:'Dresses',price:199,originalPrice:299,rating:4.9,reviewCount:89,image:'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop',description:'Flowing silk evening dress with subtle draping. A timeless piece for special occasions.',sizes:['XS','S','M','L'],colors:['#0a0a0a','#800020','#1a1a3e'],isNew:true,isBestseller:true},
  {id:3,name:'Tailored Wool Blazer',category:'Outerwear',price:245,originalPrice:320,rating:4.7,reviewCount:156,image:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop',description:'Impeccably tailored wool blazer with peak lapels. The cornerstone of refined dressing.',sizes:['S','M','L','XL'],colors:['#1a1a1a','#2f2f2f','#1a1a3e'],isNew:false,isBestseller:false},
  {id:4,name:'Leather Crossbody Bag',category:'Accessories',price:175,originalPrice:225,rating:4.6,reviewCount:201,image:'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=500&fit=crop',description:'Hand-stitched Italian leather crossbody bag with gold-tone hardware. Effortless luxury.',sizes:[],colors:['#1a1a1a','#3d2b1f','#f5f5dc'],isNew:false,isBestseller:true},
  {id:5,name:'Merino Wool Turtleneck',category:'Tops',price:120,originalPrice:160,rating:4.5,reviewCount:178,image:'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=500&fit=crop',description:'Ultra-soft merino wool turtleneck in a relaxed fit. Essential layering piece.',sizes:['XS','S','M','L','XL'],colors:['#f5f5dc','#1a1a1a','#696969','#3d2b1f'],isNew:false,isBestseller:false},
  {id:6,name:'Gold Chain Necklace',category:'Accessories',price:89,originalPrice:129,rating:4.8,reviewCount:245,image:'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=500&fit=crop',description:'18k gold-plated chain necklace with minimalist pendant. Subtle elegance for everyday wear.',sizes:[],colors:['#c9a84c','#c0c0c0'],isNew:true,isBestseller:true},
  {id:7,name:'Pleated Midi Skirt',category:'Dresses',price:135,originalPrice:185,rating:4.4,reviewCount:92,image:'https://images.unsplash.com/photo-1583496661160-fb5886a0uj9a?w=400&h=500&fit=crop',description:'Elegant pleated midi skirt in fluid fabric. Pairs beautifully with our silk blouses.',sizes:['XS','S','M','L'],colors:['#1a1a1a','#800020','#2f4f2f'],isNew:true,isBestseller:false},
  {id:8,name:'Structured Leather Tote',category:'Accessories',price:225,originalPrice:295,rating:4.7,reviewCount:167,image:'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=500&fit=crop',description:'Architectural leather tote with interior organizer. Where function meets high fashion.',sizes:[],colors:['#1a1a1a','#3d2b1f','#800020'],isNew:false,isBestseller:true},
  {id:9,name:'Linen Summer Shirt',category:'Tops',price:95,originalPrice:130,rating:4.3,reviewCount:134,image:'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop',description:'Breathable pure linen shirt with mother-of-pearl buttons. Relaxed summer sophistication.',sizes:['S','M','L','XL'],colors:['#f5f5dc','#e6e6fa','#87ceeb'],isNew:false,isBestseller:false},
  {id:10,name:'Velvet Cocktail Dress',category:'Dresses',price:265,originalPrice:350,rating:4.9,reviewCount:78,image:'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=500&fit=crop',description:'Sumptuous velvet cocktail dress with wrap detail. Make an entrance at every occasion.',sizes:['XS','S','M','L'],colors:['#0a0a2e','#800020','#2f4f2f'],isNew:true,isBestseller:false},
  {id:11,name:'Cashmere Scarf',category:'Accessories',price:85,originalPrice:115,rating:4.6,reviewCount:312,image:'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=400&h=500&fit=crop',description:'Pure cashmere scarf in oversized proportions. Wrap yourself in understated luxury.',sizes:[],colors:['#1a1a1a','#696969','#3d2b1f','#800020'],isNew:false,isBestseller:true},
  {id:12,name:'Wool Trench Coat',category:'Outerwear',price:345,originalPrice:450,rating:4.8,reviewCount:98,image:'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&h=500&fit=crop',description:'Classic double-breasted wool trench coat. An investment in timeless British style.',sizes:['S','M','L','XL'],colors:['#3d2b1f','#1a1a1a','#696969'],isNew:true,isBestseller:false},
  {id:13,name:'Silk Blouse',category:'Tops',price:155,originalPrice:210,rating:4.5,reviewCount:189,image:'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400&h=500&fit=crop',description:'Lustrous silk blouse with French cuffs. The epitome of refined workwear.',sizes:['XS','S','M','L'],colors:['#f5f5dc','#1a1a1a','#e6e6fa'],isNew:false,isBestseller:false},
  {id:14,name:'Designer Sunglasses',category:'Accessories',price:165,originalPrice:220,rating:4.4,reviewCount:276,image:'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=500&fit=crop',description:'Acetate frame sunglasses with gradient lenses. UV400 protection meets haute couture.',sizes:[],colors:['#1a1a1a','#3d2b1f','#800020'],isNew:false,isBestseller:false},
  {id:15,name:'Knit Polo Shirt',category:'Tops',price:110,originalPrice:150,rating:4.3,reviewCount:145,image:'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=400&h=500&fit=crop',description:'Fine-gauge knit polo in premium cotton. Smart-casual versatility at its finest.',sizes:['S','M','L','XL'],colors:['#1a1a1a','#0a0a2e','#2f4f2f'],isNew:false,isBestseller:false},
  {id:16,name:'Wrap Maxi Dress',category:'Dresses',price:215,originalPrice:280,rating:4.7,reviewCount:112,image:'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop',description:'Flowing wrap maxi dress in printed silk. Effortless elegance from day to evening.',sizes:['XS','S','M','L'],colors:['#1a1a1a','#800020','#0a0a2e'],isNew:true,isBestseller:true}
];

const CATEGORIES = [
  {name:'Outerwear',image:'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=400&fit=crop'},
  {name:'Dresses',image:'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop'},
  {name:'Tops',image:'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=400&fit=crop'},
  {name:'Accessories',image:'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop'}
];

const TESTIMONIALS = [
  {name:'Sophia Laurent',role:'Fashion Editor',avatar:'https://i.pravatar.cc/80?img=1',text:'LUXE NOIR has redefined my wardrobe. The quality and craftsmanship are unmatched. Every piece feels like it was made just for me.',rating:5},
  {name:'James Morrison',role:'Creative Director',avatar:'https://i.pravatar.cc/80?img=3',text:'Finally, a brand that understands minimalist luxury. The attention to detail in every stitch is remarkable.',rating:5},
  {name:'Elena Vasquez',role:'Style Consultant',avatar:'https://i.pravatar.cc/80?img=5',text:'My clients constantly ask about my outfits. LUXE NOIR is now my go-to recommendation for elevated essentials.',rating:5}
];

// ===== STATE MANAGEMENT =====
let state = {
  cart: JSON.parse(localStorage.getItem('ln_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('ln_wishlist') || '[]'),
  user: JSON.parse(localStorage.getItem('ln_user') || 'null'),
  orders: JSON.parse(localStorage.getItem('ln_orders') || '[]'),
  currentPage: 'home',
  shopFilters: {category:'',maxPrice:500,minRating:0,search:'',sort:'popular'},
  shopPage: 1,
  productsPerPage: 8,
  promoCode: '',
  promoDiscount: 0,
  checkoutStep: 1,
  checkoutData: {name:'',email:'',phone:'',address:'',city:'',zip:'',payMethod:'card',cardNum:'',cardExp:'',cardCvv:''}
};

function saveState(){
  localStorage.setItem('ln_cart',JSON.stringify(state.cart));
  localStorage.setItem('ln_wishlist',JSON.stringify(state.wishlist));
  if(state.user) localStorage.setItem('ln_user',JSON.stringify(state.user));
  localStorage.setItem('ln_orders',JSON.stringify(state.orders));
}


// ===== TOAST NOTIFICATIONS =====
function showToast(msg,type='success'){
  const c=document.getElementById('toast-container');
  const t=document.createElement('div');
  t.className='toast '+type;
  t.innerHTML='<i class="fas fa-'+(type==='success'?'check-circle':'exclamation-circle')+'"></i>'+msg;
  c.appendChild(t);
  setTimeout(()=>{t.classList.add('removing');setTimeout(()=>t.remove(),300)},2500);
}

// ===== NAVIGATION =====
function navigateTo(page,data){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  const el=document.getElementById('page-'+page);
  if(el){el.classList.add('active');state.currentPage=page;}
  window.scrollTo({top:0,behavior:'smooth'});
  switch(page){
    case 'home':renderHome();break;
    case 'shop':renderShop();break;
    case 'product':renderProduct(data);break;
    case 'wishlist':renderWishlist();break;
    case 'checkout':renderCheckout();break;
    case 'account':renderAccount();break;
    case 'order-success':renderOrderSuccess(data);break;
  }
  window.location.hash=page;
}

function closeMobile(){document.getElementById('mobile-menu').classList.remove('open')}

// ===== STARS HELPER =====
function starsHTML(r){
  let s='';
  for(let i=1;i<=5;i++){
    if(i<=Math.floor(r))s+='<i class="fas fa-star"></i>';
    else if(i-r<1)s+='<i class="fas fa-star-half-alt"></i>';
    else s+='<i class="far fa-star"></i>';
  }
  return s;
}

// ===== PRODUCT CARD =====
function productCardHTML(p){
  const inWish=state.wishlist.includes(p.id);
  const disc=Math.round((1-p.price/p.originalPrice)*100);
  return `<div class="product-card" data-id="${p.id}">
    <div class="card-img" onclick="navigateTo('product',${p.id})">
      <img src="${p.image}" alt="${p.name}" loading="lazy">
      <div class="card-badges">
        ${p.isNew?'<span class="card-badge new">New</span>':''}
        ${disc>0?'<span class="card-badge sale">-'+disc+'%</span>':''}
      </div>
      <button class="card-wishlist ${inWish?'active':''}" onclick="event.stopPropagation();toggleWishlist(${p.id})">
        <i class="${inWish?'fas':'far'} fa-heart"></i>
      </button>
    </div>
    <div class="card-body">
      <div class="card-category">${p.category}</div>
      <div class="card-name" onclick="navigateTo('product',${p.id})">${p.name}</div>
      <div class="card-price">
        <span class="price-current">$${p.price}</span>
        ${p.originalPrice>p.price?'<span class="price-original">$'+p.originalPrice+'</span>':''}
      </div>
      <div class="card-rating">
        <span class="stars">${starsHTML(p.rating)}</span>
        <span>${p.rating} (${p.reviewCount})</span>
      </div>
      <div class="card-actions">
        <button class="add-cart-btn" onclick="event.stopPropagation();addToCart(${p.id})">
          <i class="fas fa-shopping-bag"></i> Add to Cart
        </button>
      </div>
    </div>
  </div>`;
}

// ===== CART FUNCTIONS =====
function addToCart(id,qty=1,size='',color=''){
  const existing=state.cart.find(i=>i.id===id&&i.size===size&&i.color===color);
  if(existing){existing.qty+=qty;}
  else{state.cart.push({id,qty,size,color});}
  saveState();updateBadges();renderCartDrawer();
  showToast('Added to cart ✓');
}

function removeFromCart(idx){
  state.cart.splice(idx,1);
  saveState();updateBadges();renderCartDrawer();
  showToast('Item removed','error');
}

function updateCartQty(idx,delta){
  state.cart[idx].qty+=delta;
  if(state.cart[idx].qty<1)state.cart[idx].qty=1;
  saveState();renderCartDrawer();
}

function getCartTotal(){
  let sub=0;
  state.cart.forEach(item=>{
    const p=PRODUCTS.find(pr=>pr.id===item.id);
    if(p)sub+=p.price*item.qty;
  });
  return sub;
}

function updateBadges(){
  const cartCount=state.cart.reduce((a,i)=>a+i.qty,0);
  document.getElementById('cart-badge').textContent=cartCount;
  document.getElementById('cart-badge').style.display=cartCount?'flex':'none';
  const wishCount=state.wishlist.length;
  document.getElementById('wishlist-badge').textContent=wishCount;
  document.getElementById('wishlist-badge').style.display=wishCount?'flex':'none';
}

// ===== WISHLIST =====
function toggleWishlist(id){
  const idx=state.wishlist.indexOf(id);
  if(idx>-1){state.wishlist.splice(idx,1);showToast('Removed from wishlist','error');}
  else{state.wishlist.push(id);showToast('Added to wishlist ✓');}
  saveState();updateBadges();
  if(state.currentPage==='wishlist')renderWishlist();
  if(state.currentPage==='shop')renderShop();
  if(state.currentPage==='home')renderHome();
  if(state.currentPage==='product')renderProduct(window._currentProductId);
}

function moveToCartFromWishlist(id){
  addToCart(id);
  const idx=state.wishlist.indexOf(id);
  if(idx>-1)state.wishlist.splice(idx,1);
  saveState();updateBadges();renderWishlist();
}

// ===== PROMO CODE =====
function applyPromo(code){
  if(code.toUpperCase()==='SAVE10'){
    state.promoCode='SAVE10';state.promoDiscount=10;
    showToast('Promo applied! 10% off ✓');
  }else{
    state.promoCode='';state.promoDiscount=0;
    showToast('Invalid promo code','error');
  }
  renderCartDrawer();
}


// ===== RENDER CART DRAWER =====
function renderCartDrawer(){
  const body=document.getElementById('cart-drawer-body');
  const footer=document.getElementById('cart-drawer-footer');
  if(!state.cart.length){
    body.innerHTML='<div class="cart-empty"><i class="fas fa-shopping-bag"></i><p>Your bag is empty</p></div>';
    footer.innerHTML='';return;
  }
  let html='';
  state.cart.forEach((item,idx)=>{
    const p=PRODUCTS.find(pr=>pr.id===item.id);
    if(!p)return;
    html+=`<div class="cart-item">
      <img src="${p.image}" alt="${p.name}">
      <div class="cart-item-info">
        <h4>${p.name}</h4>
        <p class="ci-meta">${item.size?'Size: '+item.size:''} ${item.color?'Color: '+item.color:''}</p>
        <span class="ci-price">$${(p.price*item.qty).toFixed(2)}</span>
      </div>
      <div class="cart-item-actions">
        <button class="remove-btn" onclick="removeFromCart(${idx})"><i class="fas fa-trash-alt"></i></button>
        <div class="ci-qty">
          <button onclick="updateCartQty(${idx},-1)">-</button>
          <span>${item.qty}</span>
          <button onclick="updateCartQty(${idx},1)">+</button>
        </div>
      </div>
    </div>`;
  });
  body.innerHTML=html;
  const sub=getCartTotal();
  const disc=state.promoDiscount?sub*(state.promoDiscount/100):0;
  const tax=(sub-disc)*0.1;
  const ship=sub>200?0:12.99;
  const total=sub-disc+tax+ship;
  footer.innerHTML=`
    <div class="promo-row">
      <input type="text" placeholder="Promo code" id="promo-input" value="${state.promoCode}">
      <button onclick="applyPromo(document.getElementById('promo-input').value)">Apply</button>
    </div>
    <div class="cart-summary-row"><span>Subtotal</span><span>$${sub.toFixed(2)}</span></div>
    ${disc>0?'<div class="cart-summary-row"><span>Discount ('+state.promoDiscount+'%)</span><span>-$'+disc.toFixed(2)+'</span></div>':''}
    <div class="cart-summary-row"><span>Tax (10%)</span><span>$${tax.toFixed(2)}</span></div>
    <div class="cart-summary-row"><span>Shipping</span><span>${ship===0?'Free':'$'+ship.toFixed(2)}</span></div>
    <div class="cart-summary-row total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
    <div style="display:flex;gap:10px;margin-top:16px">
      <button class="btn-secondary" style="flex:1" onclick="toggleCart()">Continue Shopping</button>
      <button class="btn-primary" style="flex:1;justify-content:center" onclick="toggleCart();navigateTo('checkout')">Checkout</button>
    </div>`;
}

function toggleCart(){
  document.getElementById('cart-drawer').classList.toggle('open');
  document.getElementById('cart-overlay').classList.toggle('open');
  renderCartDrawer();
}

// ===== RENDER HOME =====
function renderHome(){
  // Categories
  document.getElementById('categories-grid').innerHTML=CATEGORIES.map(c=>
    `<div class="category-card" onclick="state.shopFilters.category='${c.name}';navigateTo('shop')">
      <img src="${c.image}" alt="${c.name}" loading="lazy">
      <div class="cat-overlay"><span class="cat-name">${c.name}</span></div>
    </div>`
  ).join('');
  // Bestsellers
  document.getElementById('bestsellers-grid').innerHTML=PRODUCTS.filter(p=>p.isBestseller).slice(0,4).map(productCardHTML).join('');
  // New arrivals
  document.getElementById('newarrivals-grid').innerHTML=PRODUCTS.filter(p=>p.isNew).slice(0,4).map(productCardHTML).join('');
  // Testimonials
  document.getElementById('testimonials-grid').innerHTML=TESTIMONIALS.map(t=>
    `<div class="testimonial-card">
      <div class="tc-stars">${starsHTML(t.rating)}</div>
      <p class="tc-text">"${t.text}"</p>
      <div class="tc-author">
        <img class="tc-avatar" src="${t.avatar}" alt="${t.name}">
        <div><div class="tc-name">${t.name}</div><div class="tc-role">${t.role}</div></div>
      </div>
    </div>`
  ).join('');
  // Countdown
  startCountdown();
}

function startCountdown(){
  const end=new Date();end.setHours(end.getHours()+23,59,59);
  function update(){
    const now=new Date();const diff=end-now;
    if(diff<=0)return;
    const h=Math.floor(diff/3600000);const m=Math.floor((diff%3600000)/60000);const s=Math.floor((diff%60000)/1000);
    const el=document.getElementById('countdown');
    if(el)el.innerHTML=`
      <div class="cd-item"><span class="cd-num">${String(h).padStart(2,'0')}</span><span class="cd-label">Hours</span></div>
      <div class="cd-item"><span class="cd-num">${String(m).padStart(2,'0')}</span><span class="cd-label">Minutes</span></div>
      <div class="cd-item"><span class="cd-num">${String(s).padStart(2,'0')}</span><span class="cd-label">Seconds</span></div>`;
  }
  update();setInterval(update,1000);
}

// ===== RENDER SHOP =====
function getFilteredProducts(){
  let products=[...PRODUCTS];
  const f=state.shopFilters;
  if(f.category)products=products.filter(p=>p.category===f.category);
  if(f.maxPrice<500)products=products.filter(p=>p.price<=f.maxPrice);
  if(f.minRating>0)products=products.filter(p=>p.rating>=f.minRating);
  if(f.search){const s=f.search.toLowerCase();products=products.filter(p=>p.name.toLowerCase().includes(s)||p.category.toLowerCase().includes(s)||p.description.toLowerCase().includes(s));}
  switch(f.sort){
    case 'price-low':products.sort((a,b)=>a.price-b.price);break;
    case 'price-high':products.sort((a,b)=>b.price-a.price);break;
    case 'newest':products.sort((a,b)=>b.isNew-a.isNew);break;
    case 'rating':products.sort((a,b)=>b.rating-a.rating);break;
    default:products.sort((a,b)=>b.reviewCount-a.reviewCount);
  }
  return products;
}

function renderShop(){
  // Filter categories
  const catDiv=document.getElementById('filter-categories');
  if(catDiv){
    catDiv.innerHTML=CATEGORIES.map(c=>
      `<label><input type="checkbox" ${state.shopFilters.category===c.name?'checked':''} onchange="state.shopFilters.category=this.checked?'${c.name}':'';state.shopPage=1;renderShop()"> ${c.name}</label>`
    ).join('');
  }
  // Filter ratings
  const ratDiv=document.getElementById('filter-ratings');
  if(ratDiv){
    ratDiv.innerHTML=[4,3,2,1].map(r=>
      `<div class="rating-opt ${state.shopFilters.minRating===r?'active':''}" onclick="state.shopFilters.minRating=state.shopFilters.minRating===${r}?0:${r};state.shopPage=1;renderShop()">
        <span class="stars">${starsHTML(r)}</span> & up
      </div>`
    ).join('');
  }
  const filtered=getFilteredProducts();
  const visible=filtered.slice(0,state.shopPage*state.productsPerPage);
  document.getElementById('shop-products-grid').innerHTML=visible.length?visible.map(productCardHTML).join(''):'<p style="color:var(--text2);grid-column:1/-1;text-align:center;padding:40px">No products found matching your criteria.</p>';
  const btn=document.getElementById('load-more-btn');
  if(btn)btn.style.display=visible.length<filtered.length?'inline-flex':'none';
}

function loadMore(){state.shopPage++;renderShop();}
function clearFilters(){state.shopFilters={category:'',maxPrice:500,minRating:0,search:'',sort:'popular'};state.shopPage=1;document.getElementById('price-slider').value=500;document.getElementById('price-max-label').textContent='$500';document.getElementById('shop-search-input').value='';document.getElementById('sort-select').value='popular';renderShop();}


// ===== RENDER PRODUCT DETAIL =====
function renderProduct(id){
  window._currentProductId=id;
  const p=PRODUCTS.find(pr=>pr.id===id);
  if(!p)return;
  const disc=Math.round((1-p.price/p.originalPrice)*100);
  const inWish=state.wishlist.includes(p.id);
  const related=PRODUCTS.filter(pr=>pr.category===p.category&&pr.id!==p.id).slice(0,4);
  const imgs=[p.image,p.image.replace('w=400','w=401'),p.image.replace('w=400','w=402')];
  document.getElementById('product-detail').innerHTML=`
    <div class="pd-grid">
      <div class="pd-gallery">
        <div class="pd-thumbs">
          ${imgs.map((img,i)=>`<div class="pd-thumb ${i===0?'active':''}" onclick="document.querySelector('.pd-main-img img').src='${img}';document.querySelectorAll('.pd-thumb').forEach(t=>t.classList.remove('active'));this.classList.add('active')"><img src="${img}" alt="thumb"></div>`).join('')}
        </div>
        <div class="pd-main-img"><img src="${p.image}" alt="${p.name}"></div>
      </div>
      <div class="pd-info">
        <div class="pd-category">${p.category}</div>
        <h1 class="pd-name">${p.name}</h1>
        <div class="pd-price">
          <span class="pd-current">$${p.price}</span>
          <span class="pd-original">$${p.originalPrice}</span>
          ${disc>0?'<span class="pd-discount">-'+disc+'% OFF</span>':''}
        </div>
        <div class="pd-rating"><span class="stars">${starsHTML(p.rating)}</span> ${p.rating} (${p.reviewCount} reviews)</div>
        <p class="pd-desc">${p.description}</p>
        ${p.sizes&&p.sizes.length?`<div class="pd-variants"><h4>Size</h4><div class="variant-options" id="size-options">
          ${p.sizes.map((s,i)=>`<button class="variant-btn ${i===0?'active':''}" onclick="document.querySelectorAll('#size-options .variant-btn').forEach(b=>b.classList.remove('active'));this.classList.add('active');window._selectedSize='${s}'">${s}</button>`).join('')}
        </div></div>`:''}
        ${p.colors&&p.colors.length?`<div class="pd-variants"><h4>Color</h4><div class="variant-options" id="color-options">
          ${p.colors.map((c,i)=>`<button class="color-btn ${i===0?'active':''}" style="background:${c}" onclick="document.querySelectorAll('#color-options .color-btn').forEach(b=>b.classList.remove('active'));this.classList.add('active');window._selectedColor='${c}'"></button>`).join('')}
        </div></div>`:''}
        <div class="pd-qty">
          <button onclick="let v=document.getElementById('qty-input');v.value=Math.max(1,parseInt(v.value)-1)">-</button>
          <input type="number" id="qty-input" value="1" min="1" max="10">
          <button onclick="let v=document.getElementById('qty-input');v.value=Math.min(10,parseInt(v.value)+1)">+</button>
        </div>
        <div class="pd-actions">
          <button class="btn-primary" onclick="addToCart(${p.id},parseInt(document.getElementById('qty-input').value),window._selectedSize||'',window._selectedColor||'')"><i class="fas fa-shopping-bag"></i> Add to Cart</button>
          <button class="btn-primary" style="background:var(--bg3);color:var(--text)" onclick="addToCart(${p.id},parseInt(document.getElementById('qty-input').value),window._selectedSize||'',window._selectedColor||'');navigateTo('checkout')">Buy Now</button>
          <button class="btn-secondary btn-small" onclick="toggleWishlist(${p.id})"><i class="${inWish?'fas':'far'} fa-heart"></i></button>
        </div>
        <div class="pd-accordion">
          <div class="acc-item"><div class="acc-header" onclick="this.nextElementSibling.classList.toggle('open');this.querySelector('i').classList.toggle('fa-minus')">Description <i class="fas fa-plus"></i></div><div class="acc-body">${p.description} Crafted with premium materials and meticulous attention to detail.</div></div>
          <div class="acc-item"><div class="acc-header" onclick="this.nextElementSibling.classList.toggle('open');this.querySelector('i').classList.toggle('fa-minus')">Specifications <i class="fas fa-plus"></i></div><div class="acc-body">Material: Premium blend<br>Care: Dry clean recommended<br>Origin: Ethically sourced<br>SKU: LN-${String(p.id).padStart(4,'0')}</div></div>
          <div class="acc-item"><div class="acc-header" onclick="this.nextElementSibling.classList.toggle('open');this.querySelector('i').classList.toggle('fa-minus')">Shipping Info <i class="fas fa-plus"></i></div><div class="acc-body">Free shipping on orders over $200. Standard delivery: 3-5 business days. Express delivery: 1-2 business days (+$15). International shipping available.</div></div>
        </div>
      </div>
    </div>
    <div class="section">
      <h2 class="section-title" style="margin-bottom:24px">Related Products</h2>
      <div class="products-grid">${related.map(productCardHTML).join('')}</div>
    </div>`;
  window._selectedSize=p.sizes&&p.sizes.length?p.sizes[0]:'';
  window._selectedColor=p.colors&&p.colors.length?p.colors[0]:'';
}

// ===== RENDER WISHLIST =====
function renderWishlist(){
  const c=document.getElementById('wishlist-content');
  if(!state.wishlist.length){
    c.innerHTML='<div class="wishlist-empty"><i class="far fa-heart"></i><p>Your wishlist is empty</p><button class="btn-primary" style="margin-top:16px" onclick="navigateTo('shop')">Discover Products</button></div>';return;
  }
  const items=state.wishlist.map(id=>PRODUCTS.find(p=>p.id===id)).filter(Boolean);
  c.innerHTML='<div class="products-grid">'+items.map(p=>{
    return productCardHTML(p).replace('</div></div></div>',`</div><button class="add-cart-btn" style="margin-top:6px" onclick="event.stopPropagation();moveToCartFromWishlist(${p.id})"><i class="fas fa-shopping-bag"></i> Move to Cart</button></div></div></div>`);
  }).join('')+'</div>';
}


// ===== RENDER CHECKOUT =====
function renderCheckout(){
  const steps=document.getElementById('checkout-steps');
  const content=document.getElementById('checkout-content');
  const s=state.checkoutStep;
  steps.innerHTML=[
    {n:1,label:'Shipping'},{n:2,label:'Payment'},{n:3,label:'Review'}
  ].map(st=>`<div class="step ${s===st.n?'active':''} ${s>st.n?'done':''}"><span class="step-num">${s>st.n?'✓':st.n}</span><span>${st.label}</span></div>`).join('');

  if(s===1){
    content.innerHTML=`<div class="checkout-form"><h2 style="margin-bottom:24px">Shipping Information</h2>
      <div class="form-grid">
        <div class="form-group"><label>Full Name *</label><input id="ck-name" value="${state.checkoutData.name}" placeholder="John Doe"></div>
        <div class="form-group"><label>Email *</label><input id="ck-email" type="email" value="${state.checkoutData.email}" placeholder="john@example.com"></div>
        <div class="form-group"><label>Phone *</label><input id="ck-phone" value="${state.checkoutData.phone}" placeholder="+1 234 567 890"></div>
        <div class="form-group"><label>City</label><input id="ck-city" value="${state.checkoutData.city}" placeholder="New York"></div>
        <div class="form-group full"><label>Address *</label><input id="ck-address" value="${state.checkoutData.address}" placeholder="123 Main Street"></div>
        <div class="form-group"><label>ZIP Code</label><input id="ck-zip" value="${state.checkoutData.zip}" placeholder="10001"></div>
      </div>
      <div style="display:flex;gap:12px;margin-top:20px">
        <button class="btn-secondary" onclick="navigateTo('shop')">Back to Shop</button>
        <button class="btn-primary" onclick="validateShipping()">Continue to Payment <i class="fas fa-arrow-right"></i></button>
      </div>
    </div>`;
  } else if(s===2){
    content.innerHTML=`<div class="checkout-form"><h2 style="margin-bottom:24px">Payment Method</h2>
      <div class="payment-options">
        <div class="pay-opt ${state.checkoutData.payMethod==='card'?'active':''}" onclick="state.checkoutData.payMethod='card';renderCheckout()"><i class="fas fa-credit-card"></i><br>Credit Card</div>
        <div class="pay-opt ${state.checkoutData.payMethod==='upi'?'active':''}" onclick="state.checkoutData.payMethod='upi';renderCheckout()"><i class="fas fa-mobile-alt"></i><br>UPI</div>
        <div class="pay-opt ${state.checkoutData.payMethod==='cod'?'active':''}" onclick="state.checkoutData.payMethod='cod';renderCheckout()"><i class="fas fa-money-bill-wave"></i><br>Cash on Delivery</div>
      </div>
      ${state.checkoutData.payMethod==='card'?`<div class="form-grid">
        <div class="form-group full"><label>Card Number *</label><input id="ck-cardnum" maxlength="19" value="${state.checkoutData.cardNum}" placeholder="1234 5678 9012 3456" oninput="this.value=this.value.replace(/[^0-9]/g,'').replace(/(.{4})/g,'$1 ').trim()"></div>
        <div class="form-group"><label>Expiry *</label><input id="ck-cardexp" maxlength="5" value="${state.checkoutData.cardExp}" placeholder="MM/YY" oninput="this.value=this.value.replace(/[^0-9/]/g,'');if(this.value.length===2&&!this.value.includes('/'))this.value+='/'"></div>
        <div class="form-group"><label>CVV *</label><input id="ck-cardcvv" maxlength="4" type="password" value="${state.checkoutData.cardCvv}" placeholder="***"></div>
      </div>`:'<p style="color:var(--text2);padding:20px 0">'+(state.checkoutData.payMethod==='upi'?'You will be redirected to complete UPI payment after placing order.':'Pay with cash when your order is delivered.')+'</p>'}
      <div style="display:flex;gap:12px;margin-top:20px">
        <button class="btn-secondary" onclick="state.checkoutStep=1;renderCheckout()">Back</button>
        <button class="btn-primary" onclick="validatePayment()">Review Order <i class="fas fa-arrow-right"></i></button>
      </div>
    </div>`;
  } else if(s===3){
    const sub=getCartTotal();
    const disc=state.promoDiscount?sub*(state.promoDiscount/100):0;
    const tax=(sub-disc)*0.1;
    const ship=sub>200?0:12.99;
    const total=sub-disc+tax+ship;
    content.innerHTML=`<div class="checkout-form"><h2 style="margin-bottom:24px">Order Review</h2>
      <div class="order-review-items">
        ${state.cart.map(item=>{const p=PRODUCTS.find(pr=>pr.id===item.id);if(!p)return'';return `<div class="ori"><img src="${p.image}" alt="${p.name}"><div class="ori-info"><h4>${p.name}</h4><p>Qty: ${item.qty} ${item.size?'| Size: '+item.size:''}</p></div><span class="ori-price">$${(p.price*item.qty).toFixed(2)}</span></div>`;}).join('')}
      </div>
      <div class="cart-summary-row"><span>Subtotal</span><span>$${sub.toFixed(2)}</span></div>
      ${disc>0?'<div class="cart-summary-row"><span>Discount</span><span>-$'+disc.toFixed(2)+'</span></div>':''}
      <div class="cart-summary-row"><span>Tax (10%)</span><span>$${tax.toFixed(2)}</span></div>
      <div class="cart-summary-row"><span>Shipping</span><span>${ship===0?'Free':'$'+ship.toFixed(2)}</span></div>
      <div class="cart-summary-row total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
      <div style="margin-top:12px;padding:16px;background:var(--bg3);border-radius:8px;font-size:14px;color:var(--text2)">
        <p><strong>Ship to:</strong> ${state.checkoutData.name}, ${state.checkoutData.address}, ${state.checkoutData.city} ${state.checkoutData.zip}</p>
        <p><strong>Payment:</strong> ${state.checkoutData.payMethod==='card'?'Credit Card ending '+state.checkoutData.cardNum.slice(-4):state.checkoutData.payMethod.toUpperCase()}</p>
      </div>
      <div style="display:flex;gap:12px;margin-top:20px">
        <button class="btn-secondary" onclick="state.checkoutStep=2;renderCheckout()">Back</button>
        <button class="btn-primary" onclick="placeOrder()"><i class="fas fa-lock"></i> Place Order</button>
      </div>
    </div>`;
  }
}

function validateShipping(){
  const d=state.checkoutData;
  d.name=document.getElementById('ck-name').value.trim();
  d.email=document.getElementById('ck-email').value.trim();
  d.phone=document.getElementById('ck-phone').value.trim();
  d.address=document.getElementById('ck-address').value.trim();
  d.city=document.getElementById('ck-city').value.trim();
  d.zip=document.getElementById('ck-zip').value.trim();
  if(!d.name||!d.email||!d.phone||!d.address){showToast('Please fill all required fields','error');return;}
  if(!/^[^s@]+@[^s@]+.[^s@]+$/.test(d.email)){showToast('Invalid email format','error');return;}
  state.checkoutStep=2;renderCheckout();
}

function validatePayment(){
  const d=state.checkoutData;
  if(d.payMethod==='card'){
    d.cardNum=(document.getElementById('ck-cardnum')||{}).value||'';
    d.cardExp=(document.getElementById('ck-cardexp')||{}).value||'';
    d.cardCvv=(document.getElementById('ck-cardcvv')||{}).value||'';
    const num=d.cardNum.replace(/s/g,'');
    if(num.length<13||num.length>19){showToast('Card number must be 13-19 digits','error');return;}
    if(!/^d{2}/d{2}$/.test(d.cardExp)){showToast('Invalid expiry format (MM/YY)','error');return;}
    if(d.cardCvv.length<3){showToast('CVV must be at least 3 digits','error');return;}
  }
  state.checkoutStep=3;renderCheckout();
}

function placeOrder(){
  const orderId='LN-'+Date.now().toString(36).toUpperCase()+Math.random().toString(36).substr(2,4).toUpperCase();
  const order={id:orderId,items:[...state.cart],total:getCartTotal(),date:new Date().toISOString(),status:'Confirmed'};
  state.orders.push(order);
  state.cart=[];state.promoCode='';state.promoDiscount=0;state.checkoutStep=1;
  state.checkoutData={name:'',email:'',phone:'',address:'',city:'',zip:'',payMethod:'card',cardNum:'',cardExp:'',cardCvv:''};
  saveState();updateBadges();
  navigateTo('order-success',orderId);
}


// ===== ORDER SUCCESS =====
function renderOrderSuccess(orderId){
  document.getElementById('order-success-content').innerHTML=`
    <div class="success-icon"><i class="fas fa-check"></i></div>
    <h1>Order Placed!</h1>
    <p class="order-id">Order ID: ${orderId}</p>
    <p>Thank you for your purchase. You will receive a confirmation email shortly.</p>
    <div style="display:flex;gap:12px;justify-content:center;margin-top:20px">
      <button class="btn-primary" onclick="navigateTo('shop')">Continue Shopping</button>
      <button class="btn-secondary" onclick="navigateTo('account')">View Orders</button>
    </div>`;
}

// ===== ACCOUNT =====
function renderAccount(){
  const c=document.getElementById('account-content');
  if(state.user){
    c.innerHTML=`<div class="user-dashboard">
      <div class="user-header">
        <div class="user-avatar">${state.user.name.charAt(0).toUpperCase()}</div>
        <div><h2>Welcome, ${state.user.name}</h2><p>${state.user.email}</p></div>
        <button class="btn-secondary btn-small" style="margin-left:auto" onclick="logout()">Logout</button>
      </div>
      <h3 style="margin-bottom:16px">My Orders</h3>
      ${state.orders.length?state.orders.map(o=>`<div class="order-card">
        <h4>Order ${o.id}</h4>
        <p>Date: ${new Date(o.date).toLocaleDateString()} | Items: ${o.items.length} | Status: ${o.status}</p>
        <p style="color:var(--gold);font-weight:600;margin-top:4px">Total: $${o.total.toFixed(2)}</p>
      </div>`).join(''):'<p style="color:var(--text2)">No orders yet.</p>'}
    </div>`;
    document.getElementById('user-name-nav').textContent=state.user.name.split(' ')[0];
  } else {
    c.innerHTML=`<div class="auth-container">
      <div class="auth-tabs">
        <div class="auth-tab active" id="tab-login" onclick="switchAuthTab('login')">Login</div>
        <div class="auth-tab" id="tab-register" onclick="switchAuthTab('register')">Register</div>
      </div>
      <div id="auth-login">
        <div class="auth-form">
          <div class="form-group"><label>Email</label><input id="login-email" type="email" placeholder="your@email.com"></div>
          <div class="form-group"><label>Password</label><input id="login-pass" type="password" placeholder="Your password"></div>
          <button class="btn-primary" style="width:100%;justify-content:center;margin-top:8px" onclick="loginUser()">Login</button>
        </div>
      </div>
      <div id="auth-register" style="display:none">
        <div class="auth-form">
          <div class="form-group"><label>Full Name</label><input id="reg-name" placeholder="John Doe"></div>
          <div class="form-group"><label>Email</label><input id="reg-email" type="email" placeholder="your@email.com"></div>
          <div class="form-group"><label>Password</label><input id="reg-pass" type="password" placeholder="Min 6 characters"></div>
          <button class="btn-primary" style="width:100%;justify-content:center;margin-top:8px" onclick="registerUser()">Create Account</button>
        </div>
      </div>
    </div>`;
  }
}

function switchAuthTab(tab){
  document.getElementById('tab-login').classList.toggle('active',tab==='login');
  document.getElementById('tab-register').classList.toggle('active',tab==='register');
  document.getElementById('auth-login').style.display=tab==='login'?'block':'none';
  document.getElementById('auth-register').style.display=tab==='register'?'block':'none';
}

function registerUser(){
  const name=document.getElementById('reg-name').value.trim();
  const email=document.getElementById('reg-email').value.trim();
  const pass=document.getElementById('reg-pass').value;
  if(!name||!email||!pass){showToast('Please fill all fields','error');return;}
  if(pass.length<6){showToast('Password must be at least 6 characters','error');return;}
  if(!/^[^s@]+@[^s@]+.[^s@]+$/.test(email)){showToast('Invalid email','error');return;}
  state.user={name,email,pass};saveState();
  showToast('Account created successfully ✓');
  renderAccount();updateUserNav();
}

function loginUser(){
  const email=document.getElementById('login-email').value.trim();
  const pass=document.getElementById('login-pass').value;
  if(!email||!pass){showToast('Please fill all fields','error');return;}
  const saved=JSON.parse(localStorage.getItem('ln_user')||'null');
  if(saved&&saved.email===email&&saved.pass===pass){
    state.user=saved;showToast('Welcome back, '+saved.name+'! ✓');
    renderAccount();updateUserNav();
  } else {
    showToast('Invalid credentials','error');
  }
}

function logout(){
  state.user=null;localStorage.removeItem('ln_user');
  document.getElementById('user-name-nav').textContent='';
  showToast('Logged out');renderAccount();
}

function updateUserNav(){
  if(state.user){document.getElementById('user-name-nav').textContent=state.user.name.split(' ')[0];}
}

function subscribeNewsletter(){
  const email=document.getElementById('newsletter-email').value.trim();
  if(!email||!/^[^s@]+@[^s@]+.[^s@]+$/.test(email)){showToast('Please enter a valid email','error');return;}
  document.getElementById('newsletter-email').value='';
  showToast('Subscribed successfully! ✓');
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded',function(){
  // Cart toggle
  document.getElementById('cart-toggle-btn').addEventListener('click',toggleCart);
  document.getElementById('close-cart').addEventListener('click',toggleCart);
  document.getElementById('cart-overlay').addEventListener('click',toggleCart);

  // Search toggle mobile
  document.getElementById('search-toggle-btn').addEventListener('click',function(){
    document.getElementById('nav-search-bar').classList.toggle('show');
  });

  // Hamburger
  document.getElementById('hamburger').addEventListener('click',function(){
    document.getElementById('mobile-menu').classList.toggle('open');
  });

  // Nav search
  document.getElementById('nav-search-input').addEventListener('input',function(e){
    state.shopFilters.search=e.target.value;state.shopPage=1;
    navigateTo('shop');
  });

  // Shop search
  document.getElementById('shop-search-input').addEventListener('input',function(e){
    state.shopFilters.search=e.target.value;state.shopPage=1;renderShop();
  });

  // Price slider
  document.getElementById('price-slider').addEventListener('input',function(e){
    state.shopFilters.maxPrice=parseInt(e.target.value);
    document.getElementById('price-max-label').textContent='$'+e.target.value;
    state.shopPage=1;renderShop();
  });

  // Sort
  document.getElementById('sort-select').addEventListener('change',function(e){
    state.shopFilters.sort=e.target.value;state.shopPage=1;renderShop();
  });

  // Filter sidebar toggle (mobile)
  document.getElementById('filter-toggle').addEventListener('click',function(){
    document.getElementById('shop-sidebar').classList.add('open');
  });
  document.getElementById('filter-close').addEventListener('click',function(){
    document.getElementById('shop-sidebar').classList.remove('open');
  });

  // User button
  document.getElementById('user-btn').addEventListener('click',function(){navigateTo('account');});

  // Hash routing
  function handleHash(){
    const hash=window.location.hash.replace('#','') || 'home';
    if(hash.startsWith('product-')){navigateTo('product',parseInt(hash.split('-')[1]));}
    else{navigateTo(hash);}
  }
  window.addEventListener('hashchange',handleHash);

  // Init
  updateBadges();
  updateUserNav();
  handleHash();
});
