// ═══ DATA ═══
const PRODUCTS=[
  {id:'arcteryx',name:'Arcteryx Beta AR Mens Waterproof Jacket',price:1790,cat:'jackets',badge:'bestseller',
   img:'https://static.wixstatic.com/media/856146_5598f8a39a8d4575a5df41ed8b5dc45d~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85,enc_avif,quality_auto/856146_5598f8a39a8d4575a5df41ed8b5dc45d~mv2.jpg',
   desc:'Premium waterproof jacket built for mountain terrain. Features GORE-TEX Pro with 3-layer construction for maximum breathability and protection against the harshest conditions.'},
  {id:'glennaker',name:"Men's Glennaker Lake™ II Rain Jacket",price:1500,oldPrice:14500,cat:'jackets',badge:'sale',
   img:'https://static.wixstatic.com/media/856146_cc44ba6287044bdda0c82d0ae4ddc018~mv2.avif/v1/fill/w_600,h_600,al_c,q_85,enc_avif,quality_auto/856146_cc44ba6287044bdda0c82d0ae4ddc018~mv2.avif',
   desc:'Lightweight packable rain jacket with a 3-point adjustable hood. Perfect for unpredictable weather on the trail. Packs into its own pocket.'},
  {id:'runner',name:'Everyday Comfort Runner',price:110,cat:'footwear',badge:'new',
   img:'https://static.wixstatic.com/media/856146_18267df926b34e78b667ebcedc04dc85~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85,enc_avif,quality_auto/856146_18267df926b34e78b667ebcedc04dc85~mv2.jpg',
   desc:'Cushioned everyday runners with breathable mesh upper. Great for trail walks and casual adventures. Responsive foam midsole for all-day comfort.'},
  {id:'trail',name:'Trail Blazer Shoe',price:135,cat:'footwear',
   img:'https://static.wixstatic.com/media/856146_3e8c271d640842c4bd4aa8f242ef645c~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85,enc_avif,quality_auto/856146_3e8c271d640842c4bd4aa8f242ef645c~mv2.jpg',
   desc:'Aggressive lug sole trail shoes built for off-road terrain. Waterproof lining keeps feet dry on wet trails. Protective rock plate under the forefoot.'},
  {id:'perf',name:'Performance Runner',price:120,cat:'footwear',
   img:'https://static.wixstatic.com/media/856146_3a9bb115ec7140db9528d4acc9b9f930~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85,enc_avif,quality_auto/856146_3a9bb115ec7140db9528d4acc9b9f930~mv2.jpg',
   desc:'Lightweight performance runners designed for speed and efficiency. Carbon-fiber plate provides explosive responsiveness for race day or fast training.'},
  {id:'airfryer',name:'Air Fryer Oven',price:150,cat:'kitchen',
   img:'https://static.wixstatic.com/media/856146_7d4024c9931d43b4ab0dd0886c62d35f~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85,enc_avif,quality_auto/856146_7d4024c9931d43b4ab0dd0886c62d35f~mv2.jpg',
   desc:'Compact camp kitchen air fryer. Crispy meals with 80% less oil. Ideal for basecamp cooking after a long day on the trail.'},
  {id:'kettle',name:'Electric Kettle',price:55,cat:'kitchen',
   img:'https://static.wixstatic.com/media/856146_3019876fa1b24dbba0444f65c0942ee8~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85,enc_avif,quality_auto/856146_3019876fa1b24dbba0444f65c0942ee8~mv2.jpg',
   desc:'Fast-boil camp kettle with precision temperature control. Essential for morning coffee on the trail. Keeps water hot for up to 2 hours.'},
  {id:'blender',name:'Smart Blender',price:95,cat:'kitchen',
   img:'https://static.wixstatic.com/media/856146_7c8ddcf76d364180a94052f6434af763~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85,enc_avif,quality_auto/856146_7c8ddcf76d364180a94052f6434af763~mv2.jpg',
   desc:'Portable smart blender for smoothies and trail nutrition shakes. USB rechargeable with 600ml capacity. Perfect for pre-hike fuel.'},
  {id:'botanical',name:'Minimalist Botanical Print',price:90,cat:'art',
   img:'https://static.wixstatic.com/media/856146_7eee3367b9764e829ba153ff00166a10~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85,enc_avif,quality_auto/856146_7eee3367b9764e829ba153ff00166a10~mv2.jpg',
   desc:'Fine art botanical print on archival paper. Celebrates the flora of the Philippine highlands. Available in multiple sizes.'},
  {id:'geogrid',name:'Geometric Grid Art',price:180,cat:'art',
   img:'https://static.wixstatic.com/media/856146_e083f16091a842a7a005315253cb2ad9~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85,enc_avif,quality_auto/856146_e083f16091a842a7a005315253cb2ad9~mv2.jpg',
   desc:'Bold geometric mountain landscape print. Limited edition, hand-signed by the artist. Ships rolled in a protective tube.'},
  {id:'abstract',name:'Abstract Landscape Canvas',price:220,cat:'art',
   img:'https://static.wixstatic.com/media/856146_f9573574d7ee427285ee732f1070cd25~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85,enc_avif,quality_auto/856146_f9573574d7ee427285ee732f1070cd25~mv2.jpg',
   desc:'Original abstract canvas painting inspired by Bukidnon highlands. Stretched on wooden frame, ready to hang.'},
];
const BLOGS=[
  {id:1,cat:'Gear Reviews',title:'Best Rain Jackets for Philippine Weather',date:'Feb 28, 2026',
   img:'https://static.wixstatic.com/media/82fcd3_96d44a9d74054006a7b9ccd5fcec4637~mv2_d_4418_3073_s_4_2.jpg/v1/fill/w_600,h_400,al_c,q_85,enc_avif,quality_auto/82fcd3_96d44a9d74054006a7b9ccd5fcec4637~mv2_d_4418_3073_s_4_2.jpg',
   excerpt:"The Philippines throws everything at you — sudden downpours, humid heat, and mountain fog. Here's how to choose the right rain jacket for every condition."},
  {id:2,cat:'Trail Stories',title:'5 Days on the Kitanglad Trail',date:'Feb 10, 2026',
   img:'https://static.wixstatic.com/media/82fcd3_2740861c485d420c865a8738236a50d9~mv2_d_4804_3203_s_4_2.jpg/v1/fill/w_600,h_400,al_c,q_85,enc_avif,quality_auto/82fcd3_2740861c485d420c865a8738236a50d9~mv2_d_4804_3203_s_4_2.jpg',
   excerpt:"We set out at dawn with 12kg packs, entering the mossy forest below Mt. Kitanglad's summit. Five unforgettable days in Bukidnon's most sacred mountain."},
  {id:3,cat:'Camping Tips',title:'How to Set Up a Leave-No-Trace Campsite',date:'Jan 22, 2026',
   img:'https://static.wixstatic.com/media/82fcd3_f158f908b5da4ae1aaec990543c59c22~mv2_d_3861_2574_s_4_2.jpg/v1/fill/w_600,h_400,al_c,q_85,enc_avif,quality_auto/82fcd3_f158f908b5da4ae1aaec990543c59c22~mv2_d_3861_2574_s_4_2.jpg',
   excerpt:'Responsible camping means leaving nature better than you found it. Follow these 7 principles for a guilt-free wilderness experience.'},
  {id:4,cat:'Sustainability',title:"Mountimar's 25 Rivers Initiative",date:'Jan 5, 2026',
   img:'https://static.wixstatic.com/media/82fcd3_2b738e7ad01043ec8d052042438ba82b~mv2_d_6000_4000_s_4_2.jpg/v1/fill/w_600,h_400,al_c,q_85,enc_avif,quality_auto/82fcd3_2b738e7ad01043ec8d052042438ba82b~mv2_d_6000_4000_s_4_2.jpg',
   excerpt:'Over three years, our team partnered with local barangays to revitalize 25 river systems across Northern Mindanao.'},
];

// ═══ STATE ═══
let cart=[], wishlist=[], currentUser=null;
let activeCat='all', sortMode='default';
let coPagePayment='card';

// ═══ UTILS ═══
const fmt = n => '₱' + n.toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2});
const ship = () => cartTotal() >= 1000 ? 0 : 99;
const cartTotal = () => cart.reduce((s,i)=>{const p=PRODUCTS.find(x=>x.id===i.id);return s+(p?p.price*i.qty:0);},0);
let toastT;
function showToast(msg){
  const t=document.getElementById('toast');
  t.textContent=msg; t.classList.add('show');
  clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove('show'),2800);
}

// ═══ NAVIGATION ═══
function nav(page){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('nav a').forEach(a=>a.classList.remove('active'));
  const pageEl = document.getElementById('page-'+page);
  if(!pageEl){ showToast('Page not found'); return; }
  pageEl.classList.add('active');
  const navEl=document.getElementById('nav-'+page);
  if(navEl) navEl.classList.add('active');
  window.scrollTo(0,0);
  if(page==='shop')     { renderShop(); }
  if(page==='blog')     { renderBlog(); }
  if(page==='wishlist') { renderWishlist(); }
  if(page==='cart')     { renderCartPage(); }
  if(page==='checkout') { initCoPage(); }
  if(page==='account')  { initAcctPage(); }
}

// ═══ PRODUCT CARD ═══
function prodCard(p){
  const w=wishlist.includes(p.id);
  const badge=p.badge ? `<span class="prod-badge b-${p.badge}">${p.badge==='bestseller'?'Best Seller':p.badge==='sale'?'Sale':'New'}</span>` : '';
  const price=p.oldPrice ? `<span class="old">${fmt(p.oldPrice)}</span>${fmt(p.price)}` : fmt(p.price);
  return `<div class="product-card" onclick="openProdModal('${p.id}')">
    <div class="prod-img"><img src="${p.img}" alt="${p.name}" loading="lazy">${badge}
      <button class="prod-wish${w?' wished':''}" onclick="event.stopPropagation();toggleWish('${p.id}',this)">${w?'♥':'♡'}</button>
    </div>
    <div class="prod-info">
      <p class="prod-name">${p.name}</p>
      <p class="prod-price">${price}</p>
      <button class="prod-add" onclick="event.stopPropagation();addToCart('${p.id}',1,this)">Add to Cart</button>
    </div>
  </div>`;
}

// ═══ SHOP ═══
function renderShop(){
  let p=[...PRODUCTS].filter(x=>activeCat==='all'||x.cat===activeCat);
  if(sortMode==='price-asc') p.sort((a,b)=>a.price-b.price);
  else if(sortMode==='price-desc') p.sort((a,b)=>b.price-a.price);
  else if(sortMode==='name') p.sort((a,b)=>a.name.localeCompare(b.name));
  document.getElementById('shopGrid').innerHTML=p.map(x=>prodCard(x)).join('');
  document.getElementById('prodCount').textContent=p.length+' product'+(p.length!==1?'s':'');
}
function filterCat(cat,el){
  activeCat=cat;
  document.querySelectorAll('.cat-tab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  renderShop();
}
function sortProducts(v){ sortMode=v; renderShop(); }
function renderFeatured(){ document.getElementById('homeFeatured').innerHTML=PRODUCTS.slice(0,8).map(p=>prodCard(p)).join(''); }

// ═══ PRODUCT MODAL ═══
let modalQty=1, modalId=null;
function openProdModal(id){
  const p=PRODUCTS.find(x=>x.id===id); if(!p)return;
  modalId=id; modalQty=1;
  const w=wishlist.includes(id);
  const badge=p.badge?`<span class="pm-badge b-${p.badge}">${p.badge==='bestseller'?'Best Seller':p.badge==='sale'?'Sale':'New'}</span>`:'';
  const price=p.oldPrice?`<span class="old">${fmt(p.oldPrice)}</span> ${fmt(p.price)}`:fmt(p.price);
  document.getElementById('pmImg').innerHTML=`<img src="${p.img}" alt="${p.name}"><button class="pm-close-btn" onclick="closeProdModal()">✕</button>`;
  document.getElementById('pmBody').innerHTML=`
    ${badge}<h2 class="pm-name">${p.name}</h2>
    <p class="pm-price">${price}</p>
    <p class="pm-desc">${p.desc}</p>
    <div class="pm-qty-row"><label>Qty</label>
      <div class="qty-ctrl">
        <button onclick="pmQty(-1)">−</button><span id="pmQn">1</span><button onclick="pmQty(1)">+</button>
      </div>
    </div>
    <div class="pm-action-row">
      <button class="btn green sm" onclick="addToCart('${p.id}',parseInt(document.getElementById('pmQn').textContent),this);closeProdModal()">Add to Cart</button>
      <button class="btn${w?' outline-w':' outline-d'} sm" id="pmWishBtn" onclick="toggleWish('${p.id}',this)">${w?'♥ Wishlisted':'♡ Wishlist'}</button>
    </div>`;
  document.getElementById('prodModalOv').classList.add('open');
  document.body.style.overflow='hidden';
}
function pmQty(d){ modalQty=Math.max(1,modalQty+d); document.getElementById('pmQn').textContent=modalQty; }
function closeProdModal(){ document.getElementById('prodModalOv').classList.remove('open'); document.body.style.overflow=''; }

// ═══ CART STATE ═══
function addToCart(id,qty,btn){
  qty=qty||1;
  const ex=cart.find(i=>i.id===id);
  if(ex) ex.qty+=qty; else cart.push({id,qty});
  updateCartBadge();
  if(btn){
    const o=btn.textContent; btn.textContent='✓ Added!'; btn.classList.add('added');
    setTimeout(()=>{btn.textContent=o;btn.classList.remove('added');},1400);
  }
  showToast('Added to cart! 🛒');
  openCart();
}
function removeFromCart(id){ cart=cart.filter(i=>i.id!==id); updateCartBadge(); refreshCartViews(); }
function changeQty(id,d){
  const i=cart.find(x=>x.id===id); if(!i)return;
  i.qty+=d;
  if(i.qty<=0) removeFromCart(id);
  else { updateCartBadge(); refreshCartViews(); }
}
function updateCartBadge(){
  const c=cart.reduce((s,i)=>s+i.qty,0);
  const b=document.getElementById('cartBadge');
  b.textContent=c; b.classList.toggle('show',c>0);
}
function refreshCartViews(){
  // update mini-cart drawer if open
  renderMiniCart();
  // update cart page if visible
  const cp=document.getElementById('page-cart');
  if(cp && cp.classList.contains('active')) renderCartPage();
  // update checkout sidebar if visible
  const co=document.getElementById('page-checkout');
  if(co && co.classList.contains('active')) renderCoSide();
}

// ═══ MINI CART DRAWER ═══
function renderMiniCart(){
  const el=document.getElementById('cdItems');
  const foot=document.getElementById('cdFoot');
  document.getElementById('cdTotal').textContent=fmt(cartTotal());
  foot.style.display=cart.length?'block':'none';
  if(!cart.length){
    el.innerHTML='<div class="cd-empty"><span class="big">🏕️</span><p>Your cart is empty.<br>Add some gear!</p></div>';
    return;
  }
  el.innerHTML=cart.map(item=>{
    const p=PRODUCTS.find(x=>x.id===item.id); if(!p)return'';
    return `<div class="cart-item">
      <div class="ci-img"><img src="${p.img}" alt="${p.name}"></div>
      <div class="ci-info">
        <p class="ci-name">${p.name}</p>
        <p class="ci-price">${fmt(p.price)} each</p>
        <div class="ci-qty">
          <button class="q-btn" onclick="changeQty('${item.id}',-1)">−</button>
          <span style="font-size:13px;font-weight:600;min-width:20px;text-align:center">${item.qty}</span>
          <button class="q-btn" onclick="changeQty('${item.id}',1)">+</button>
          <span style="font-size:12px;color:var(--moss);font-weight:600;margin-left:6px">${fmt(p.price*item.qty)}</span>
        </div>
      </div>
      <button class="ci-rm" onclick="removeFromCart('${item.id}')">✕</button>
    </div>`;
  }).join('');
}
function openCart(){
  renderMiniCart();
  document.getElementById('cartOv').classList.add('open');
  document.getElementById('cartDrawer').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeCart(){
  document.getElementById('cartOv').classList.remove('open');
  document.getElementById('cartDrawer').classList.remove('open');
  document.body.style.overflow='';
}
function toggleCart(){ document.getElementById('cartDrawer').classList.contains('open') ? closeCart() : openCart(); }

// ═══ CART PAGE ═══
let appliedCoupon=null;
const COUPONS={'SAVE10':{type:'pct',val:10},'MOUNTIMAR15':{type:'pct',val:15},'FREESHIP':{type:'ship'}};
function renderCartPage(){
  const tbody=document.getElementById('cartPageRows');
  const empty=document.getElementById('cartPageEmpty');
  const table=document.getElementById('cartPageTable');
  const couponRow=document.getElementById('cartCouponRow');
  if(!cart.length){
    empty.style.display='block'; table.style.display='none'; couponRow.style.display='none';
    renderCartSummary(); return;
  }
  empty.style.display='none'; table.style.display='table'; couponRow.style.display='flex';
  tbody.innerHTML=cart.map(item=>{
    const p=PRODUCTS.find(x=>x.id===item.id); if(!p)return'';
    return `<tr class="cart-page-row">
      <td>
        <div style="display:flex;align-items:center;gap:14px">
          <img src="${p.img}" alt="${p.name}" style="width:68px;height:68px;border-radius:4px;object-fit:cover;flex-shrink:0;cursor:pointer" onclick="openProdModal('${p.id}')">
          <div>
            <p style="font-size:13px;font-weight:500;color:var(--forest);margin-bottom:3px;line-height:1.4">${p.name}</p>
            <p style="font-family:'Barlow Condensed',sans-serif;font-size:9px;letter-spacing:1.5px;text-transform:uppercase;color:var(--stone)">${p.cat}</p>
            <button style="font-size:10px;color:var(--red);background:none;border:none;cursor:pointer;padding:0;margin-top:4px" onclick="removeFromCart('${p.id}')">Remove</button>
          </div>
        </div>
      </td>
      <td style="font-family:'Barlow Condensed',sans-serif;font-size:13px;font-weight:600;color:var(--stone)">${fmt(p.price)}</td>
      <td>
        <div style="display:flex;align-items:center;gap:7px">
          <button class="cq-btn" onclick="changeQty('${item.id}',-1)">−</button>
          <span style="font-size:13px;font-weight:600;min-width:22px;text-align:center">${item.qty}</span>
          <button class="cq-btn" onclick="changeQty('${item.id}',1)">+</button>
        </div>
      </td>
      <td style="font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:700;color:var(--moss)">${fmt(p.price*item.qty)}</td>
    </tr>`;
  }).join('');
  renderCartSummary();
}
function renderCartSummary(){
  const sub=cartTotal();
  let discount=0;
  let shippingCost=ship();
  if(appliedCoupon){
    if(appliedCoupon.type==='pct') discount=Math.round(sub*appliedCoupon.val/100);
    if(appliedCoupon.type==='ship') shippingCost=0;
  }
  const total=sub - discount + shippingCost;
  const disc=document.getElementById('cartDiscountRow');
  const couponTag=document.getElementById('cartCouponTag');
  if(appliedCoupon && discount>0){
    disc.style.display='flex';
    document.getElementById('cartDiscount').textContent='-'+fmt(discount);
  } else { disc.style.display='none'; }
  if(appliedCoupon && appliedCoupon.type==='ship') shippingCost=0;
  document.getElementById('cartSubtotal').textContent=fmt(sub);
  document.getElementById('cartShipping').textContent=shippingCost===0?'FREE':fmt(shippingCost);
  document.getElementById('cartShipBadge').style.display=sub>=1000&&!appliedCoupon?'inline':'none';
  document.getElementById('cartTotal').textContent=fmt(total);
  if(couponTag){
    couponTag.style.display=appliedCoupon?'flex':'none';
    if(appliedCoupon) document.getElementById('couponTagLabel').textContent=appliedCoupon.code;
  }
}
function applyCoupon(){
  const input=document.getElementById('couponInput');
  const code=input.value.trim().toUpperCase();
  if(!code){showToast('Enter a coupon code');return;}
  const c=COUPONS[code];
  if(!c){showToast('❌ Invalid coupon code');return;}
  appliedCoupon={...c,code};
  input.value='';
  const label=c.type==='pct'?`${c.val}% off`:'Free shipping';
  showToast(`✅ Coupon "${code}" applied — ${label}!`);
  renderCartSummary();
}
function removeCoupon(){
  appliedCoupon=null;
  renderCartSummary();
  showToast('Coupon removed');
}

// ═══ WISHLIST ═══
function toggleWish(id,btn){
  if(wishlist.includes(id)){
    wishlist=wishlist.filter(x=>x!==id);
    if(btn){btn.textContent='♡';btn.classList.remove('wished');}
    showToast('Removed from wishlist');
  } else {
    wishlist.push(id);
    if(btn){btn.textContent='♥';btn.classList.add('wished');}
    showToast('Saved to wishlist ♥');
  }
  const wb=document.getElementById('wishBadge');
  wb.textContent=wishlist.length; wb.classList.toggle('show',wishlist.length>0);
}
function renderWishlist(){
  const grid=document.getElementById('wishGrid'),empty=document.getElementById('wishEmpty');
  if(!wishlist.length){grid.innerHTML='';empty.style.display='block';return;}
  empty.style.display='none';
  grid.innerHTML=PRODUCTS.filter(p=>wishlist.includes(p.id)).map(p=>prodCard(p)).join('');
}

// ═══ BLOG ═══
function renderBlog(){
  document.getElementById('blogMain').innerHTML=BLOGS.map(b=>`
    <div class="blog-post">
      <img src="${b.img}" class="blog-post-img" alt="${b.title}">
      <div class="blog-post-body">
        <p class="blog-cat">${b.cat}</p>
        <h2 class="blog-title">${b.title}</h2>
        <p class="blog-excerpt">${b.excerpt}</p>
        <div class="blog-meta"><span>📅 ${b.date}</span><span>5 min read</span></div>
        <button class="btn outline-d sm" style="margin-top:14px" onclick="showToast('Full article coming soon!')">Read More →</button>
      </div>
    </div>`).join('');
  document.getElementById('recentPosts').innerHTML=BLOGS.slice(0,3).map(b=>`
    <div class="rp" onclick="showToast('Opening: ${b.title.substring(0,25)}...')">
      <img src="${b.img}" alt="">
      <div><p class="rp-title">${b.title}</p><p class="rp-date">${b.date}</p></div>
    </div>`).join('');
}

// ═══ SEARCH ═══
let searchT;
function doSearch(){
  clearTimeout(searchT);
  searchT=setTimeout(()=>{
    const q=document.getElementById('searchInput').value.trim().toLowerCase();
    const dr=document.getElementById('srDrop');
    if(!q){dr.classList.remove('show');return;}
    const m=PRODUCTS.filter(p=>p.name.toLowerCase().includes(q)||p.cat.includes(q)).slice(0,5);
    if(!m.length){dr.innerHTML='<p class="sr-none">No products found</p>';dr.classList.add('show');return;}
    dr.innerHTML=m.map(p=>`<div class="sr-item" onmousedown="openProdModal('${p.id}');document.getElementById('searchInput').value='';document.getElementById('srDrop').classList.remove('show')">
      <img src="${p.img}" class="sr-img" alt="">
      <div><p class="sr-name">${p.name}</p><p class="sr-price">${fmt(p.price)}</p></div>
    </div>`).join('');
    dr.classList.add('show');
  },220);
}

// ═══ CHECKOUT PAGE ═══
function initCoPage(){
  const empty=document.getElementById('coPageEmpty');
  const main=document.getElementById('coPageMain');
  const suc=document.getElementById('coPageSuc');
  const steps=document.getElementById('coPageSteps');
  suc.style.display='none';
  steps.style.display='flex';
  if(!cart.length){
    empty.style.display='block'; main.style.display='none';
  } else {
    empty.style.display='none'; main.style.display='grid';
    coPageStep(1);
    renderCoSide();
  }
}
function coPageStep(n){
  [1,2,3].forEach(i=>{
    document.getElementById('coPS'+i).classList.toggle('active',i===n);
    const s=document.getElementById('cps'+i);
    s.className='cps-step'+(i<n?' done':i===n?' active':'');
  });
  if(n===3) buildCpReview();
  renderCoSide();
  // scroll to top of form
  document.getElementById('coPageMain').scrollIntoView({behavior:'smooth',block:'start'});
}
function coPageNext(n){
  if(n===2 && !valCpS1()) return;
  if(n===3 && !valCpS2()) return;
  coPageStep(n);
}
function cpChk(fgId,inputId,fn){
  const v=document.getElementById(inputId).value;
  const ok=fn(v);
  document.getElementById(fgId).classList.toggle('has-error',!ok);
  return ok;
}
function valCpS1(){
  return[
    cpChk('cpfg-fn','cpFn',v=>v.trim().length>0),
    cpChk('cpfg-ln','cpLn',v=>v.trim().length>0),
    cpChk('cpfg-em','cpEm',v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)),
    cpChk('cpfg-ph','cpPh',v=>v.trim().length>=7),
    cpChk('cpfg-ad','cpAd',v=>v.trim().length>0),
    cpChk('cpfg-ci','cpCi',v=>v.trim().length>0),
    cpChk('cpfg-pr','cpPr',v=>v.trim().length>0),
    cpChk('cpfg-zp','cpZp',v=>v.trim().length>0),
  ].every(Boolean);
}
function valCpS2(){
  if(coPagePayment!=='card') return true;
  return[
    cpChk('cpfg-cn','cpCN',v=>v.trim().length>0),
    cpChk('cpfg-cnum','cpNum',v=>v.replace(/\s/g,'').length>=13),
    cpChk('cpfg-exp','cpExp',v=>/\d{2}\s?\/\s?\d{2}/.test(v)),
    cpChk('cpfg-cvv','cpCvv',v=>v.length>=3),
  ].every(Boolean);
}
function coPageSelPay(t){
  coPagePayment=t;
  ['card','gcash','cod'].forEach(x=>document.getElementById('cpp-'+x).classList.toggle('sel',x===t));
  document.getElementById('cpCardF').style.display=t==='card'?'block':'none';
  document.getElementById('cpGcashF').style.display=t==='gcash'?'block':'none';
  document.getElementById('cpCodF').style.display=t==='cod'?'block':'none';
}
function buildCpReview(){
  const g=id=>document.getElementById(id).value;
  const payL={card:'💳 Credit / Debit Card',gcash:'📱 GCash',cod:'💵 Cash on Delivery'};
  const sh=ship();
  let discount=0;
  if(appliedCoupon){
    if(appliedCoupon.type==='pct') discount=Math.round(cartTotal()*appliedCoupon.val/100);
    if(appliedCoupon.type==='ship') sh=0;
  }
  const total=cartTotal()-discount+sh;
  document.getElementById('cpReview').innerHTML=`
    <div style="background:var(--cream);border-radius:4px;padding:16px;margin-bottom:12px">
      <p style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--moss);margin-bottom:8px">Shipping To</p>
      <p style="font-size:13px;color:var(--forest);line-height:1.9">${g('cpFn')} ${g('cpLn')}<br>${g('cpAd')}<br>${g('cpCi')}, ${g('cpPr')} ${g('cpZp')}<br>${g('cpEm')} · ${g('cpPh')}</p>
    </div>
    <div style="background:var(--cream);border-radius:4px;padding:16px;margin-bottom:12px">
      <p style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--moss);margin-bottom:8px">Payment</p>
      <p style="font-size:13px;color:var(--forest)">${payL[coPagePayment]}</p>
    </div>
    <div style="background:var(--cream);border-radius:4px;padding:16px">
      <p style="font-family:'Barlow Condensed',sans-serif;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--moss);margin-bottom:10px">Order Items</p>
      ${cart.map(i=>{const p=PRODUCTS.find(x=>x.id===i.id);return`<div style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid var(--sand);font-size:12px"><span style="color:var(--stone)">${p.name} × ${i.qty}</span><strong style="font-family:'Barlow Condensed',sans-serif;color:var(--forest)">${fmt(p.price*i.qty)}</strong></div>`}).join('')}
      ${discount>0?`<div style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid var(--sand);font-size:12px"><span style="color:var(--stone)">Discount (${appliedCoupon.code})</span><strong style="color:var(--red)">-${fmt(discount)}</strong></div>`:''}
      <div style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid var(--sand);font-size:12px"><span style="color:var(--stone)">Shipping</span><strong style="font-family:'Barlow Condensed',sans-serif;color:var(--moss)">${sh===0?'FREE 🚚':fmt(sh)}</strong></div>
      <div style="display:flex;justify-content:space-between;padding:11px 0 4px;font-size:15px"><span style="color:var(--forest);font-weight:600">Total</span><strong style="font-family:'Barlow Condensed',sans-serif;color:var(--moss);font-size:19px">${fmt(total)}</strong></div>
    </div>`;
}
function renderCoSide(){
  if(!cart.length) return;
  const sh=appliedCoupon&&appliedCoupon.type==='ship'?0:ship();
  document.getElementById('cpSideItems').innerHTML=cart.map(i=>{
    const p=PRODUCTS.find(x=>x.id===i.id);
    return `<div class="co-side-item">
      <img src="${p.img}" alt="${p.name}">
      <span class="co-side-name">${p.name}<br><span style="color:var(--stone);font-size:10px">Qty: ${i.qty}</span></span>
      <span class="co-side-price">${fmt(p.price*i.qty)}</span>
    </div>`;
  }).join('');
  document.getElementById('cpSideTotals').innerHTML=`
    <div class="co-tot-row"><span>Subtotal</span><strong>${fmt(cartTotal())}</strong></div>
    <div class="co-tot-row"><span>Shipping</span><strong>${sh===0?'FREE 🚚':fmt(sh)}</strong></div>
    <div class="co-tot-row co-grand"><span>Total</span><strong>${fmt(cartTotal()+sh)}</strong></div>`;
}
function coPagePlace(){
  const btn=document.getElementById('cpPlaceBtn');
  btn.textContent='⏳ Processing...'; btn.disabled=true;
  setTimeout(()=>{
    const orderId='MNT-'+Math.floor(100000+Math.random()*900000);
    document.getElementById('coPageOrdNo').textContent=orderId;
    document.getElementById('coPageMain').style.display='none';
    document.getElementById('coPageSteps').style.display='none';
    document.getElementById('coPageSuc').style.display='block';
    btn.textContent='Place Order ✓'; btn.disabled=false;
    // add to account orders
    addOrderToHistory(orderId);
    // clear cart
    cart=[]; appliedCoupon=null; updateCartBadge();
  },1800);
}
function coPageFinish(){
  document.getElementById('coPageSuc').style.display='none';
  document.getElementById('coPageSteps').style.display='flex';
  showToast('🎉 Thank you for shopping with Mountimar!');
  nav('home');
}

// ═══ MY ACCOUNT ═══
let orderHistory=[
  {id:'MNT-849201',date:'Mar 10, 2026',items:'Arcteryx Jacket × 1',total:1790,status:'shipped'},
  {id:'MNT-773540',date:'Feb 28, 2026',items:'Trail Blazer Shoe × 2',total:270,status:'completed'},
  {id:'MNT-651022',date:'Jan 15, 2026',items:'Smart Blender × 1',total:95+99,status:'completed'},
];
function addOrderToHistory(id){
  const items=cart.map(i=>{const p=PRODUCTS.find(x=>x.id===i.id);return`${p.name} × ${i.qty}`;}).join(', ');
  const sh=appliedCoupon&&appliedCoupon.type==='ship'?0:ship();
  orderHistory.unshift({id,date:new Date().toLocaleDateString('en-PH',{month:'short',day:'numeric',year:'numeric'}),items,total:cartTotal()+sh,status:'processing'});
}
function initAcctPage(){
  if(!currentUser){
    document.getElementById('acctGate').style.display='block';
    document.getElementById('acctMain').style.display='none';
  } else {
    document.getElementById('acctGate').style.display='none';
    document.getElementById('acctMain').style.display='grid';
    // update profile display
    const initials=currentUser.name.split(' ').map(w=>w[0]||'').join('').toUpperCase().substring(0,2);
    document.getElementById('acctAvatarLetter').textContent=initials;
    document.getElementById('acctDisplayName').textContent=currentUser.name;
    document.getElementById('acctDisplayEmail').textContent=currentUser.email;
    // pre-fill profile form
    const parts=currentUser.name.split(' ');
    const pf=document.getElementById('profFn'),pl=document.getElementById('profLn'),pe=document.getElementById('profEm');
    if(pf) pf.value=parts[0]||'';
    if(pl) pl.value=parts.slice(1).join(' ')||'';
    if(pe) pe.value=currentUser.email||'';
    // update dashboard stats
    document.getElementById('dOrders').textContent=orderHistory.length;
    document.getElementById('dWish').textContent=wishlist.length;
    // render orders table
    renderAcctOrders();
    // render wishlist
    renderAcctWishlist();
    // show dashboard panel
    acctPanel('dashboard');
  }
}
function acctPanel(panel){
  document.querySelectorAll('.acct-panel').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.acct-menu-item').forEach(m=>m.classList.remove('active'));
  document.getElementById('ap-'+panel).classList.add('active');
  const mi=document.getElementById('ami-'+panel);
  if(mi) mi.classList.add('active');
  if(panel==='wishlist') renderAcctWishlist();
  if(panel==='orders') renderAcctOrders();
}
function renderAcctOrders(){
  const tbody=document.getElementById('acctOrdersBody');
  if(!tbody)return;
  const statusClasses={processing:'s-processing',shipped:'s-shipped',completed:'s-completed',cancelled:'s-cancelled'};
  const statusLabels={processing:'Processing',shipped:'Shipped',completed:'Completed',cancelled:'Cancelled'};
  tbody.innerHTML=orderHistory.map(o=>`
    <tr>
      <td><strong>${o.id}</strong></td>
      <td>${o.date}</td>
      <td style="max-width:180px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${o.items}</td>
      <td><strong style="font-family:'Barlow Condensed',sans-serif;color:var(--moss)">${fmt(o.total)}</strong></td>
      <td><span class="ostatus ${statusClasses[o.status]||'s-processing'}">${statusLabels[o.status]||o.status}</span></td>
      <td><button class="btn outline-d sm" style="font-size:9px;padding:6px 12px" onclick="showToast('Order ${o.id} details coming soon!')">View</button></td>
    </tr>`).join('');
  // Also update the dashboard recent orders preview
  const dashRecent=document.getElementById('dashRecentOrders');
  if(dashRecent){
    dashRecent.innerHTML=orderHistory.slice(0,3).map(o=>`
      <tr>
        <td><strong>${o.id}</strong></td>
        <td>${o.date}</td>
        <td style="max-width:140px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${o.items}</td>
        <td><strong style="font-family:'Barlow Condensed',sans-serif;color:var(--moss)">${fmt(o.total)}</strong></td>
        <td><span class="ostatus ${statusClasses[o.status]||'s-processing'}">${statusLabels[o.status]||o.status}</span></td>
      </tr>`).join('');
  }
  document.getElementById('dOrders').textContent=orderHistory.length;
}
function renderAcctWishlist(){
  const grid=document.getElementById('acctWishGrid');
  const empty=document.getElementById('acctWishEmpty');
  if(!grid)return;
  const items=PRODUCTS.filter(p=>wishlist.includes(p.id));
  document.getElementById('dWish').textContent=wishlist.length;
  if(!items.length){grid.innerHTML='';if(empty)empty.style.display='block';return;}
  if(empty)empty.style.display='none';
  grid.innerHTML=items.map(p=>`
    <div class="acct-wish-card" onclick="openProdModal('${p.id}')">
      <img src="${p.img}" alt="${p.name}">
      <div class="acct-wish-info">
        <p class="acct-wish-name">${p.name}</p>
        <p class="acct-wish-price">${fmt(p.price)}</p>
        <button class="btn green sm" style="width:100%;margin-top:8px;padding:7px" onclick="event.stopPropagation();addToCart('${p.id}',1,this)">Add to Cart</button>
      </div>
      <button class="acct-wish-rm" onclick="event.stopPropagation();removeFromWishlistAcct('${p.id}')">✕</button>
    </div>`).join('');
}
function removeFromWishlistAcct(id){
  wishlist=wishlist.filter(x=>x!==id);
  const wb=document.getElementById('wishBadge');
  wb.textContent=wishlist.length; wb.classList.toggle('show',wishlist.length>0);
  renderAcctWishlist();
  showToast('Removed from wishlist');
}
function acctLogout(){
  currentUser=null; updateHeaderAuth();
  showToast('Logged out successfully');
  nav('home');
}
function saveProfile(){
  const fn=document.getElementById('profFn').value.trim();
  const ln=document.getElementById('profLn').value.trim();
  const em=document.getElementById('profEm').value.trim();
  if(!fn||!em){showToast('Name and email are required');return;}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){showToast('Valid email required');return;}
  currentUser.name=(fn+' '+ln).trim(); currentUser.email=em;
  updateHeaderAuth();
  const initials=currentUser.name.split(' ').map(w=>w[0]||'').join('').toUpperCase().substring(0,2);
  document.getElementById('acctAvatarLetter').textContent=initials;
  document.getElementById('acctDisplayName').textContent=currentUser.name;
  document.getElementById('acctDisplayEmail').textContent=currentUser.email;
  showToast('✅ Profile saved successfully!');
}

// ═══ AUTH ═══
function openAuth(){ document.getElementById('authOv').classList.add('open'); document.body.style.overflow='hidden'; }
function closeAuth(){ document.getElementById('authOv').classList.remove('open'); document.body.style.overflow=''; }
function authTab(t){
  document.querySelectorAll('.auth-tab').forEach((el,i)=>el.classList.toggle('active',['login','register'][i]===t));
  document.getElementById('loginPanel').classList.toggle('active',t==='login');
  document.getElementById('regPanel').classList.toggle('active',t==='register');
}
function doLogin(){
  const em=document.getElementById('liEm').value.trim();
  const pw=document.getElementById('liPw').value;
  if(!em||!pw){showToast('Please fill all fields');return;}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){showToast('Invalid email');return;}
  currentUser={name:em.split('@')[0],email:em};
  updateHeaderAuth(); closeAuth(); showToast('Welcome back, '+currentUser.name+'! 👋');
  // if on account page, refresh it
  if(document.getElementById('page-account').classList.contains('active')) initAcctPage();
}
function doRegister(){
  const fn=document.getElementById('rgFn').value.trim();
  const ln=document.getElementById('rgLn').value.trim();
  const em=document.getElementById('rgEm').value.trim();
  const pw=document.getElementById('rgPw').value;
  if(!fn||!ln||!em||!pw){showToast('Please fill all fields');return;}
  if(pw.length<6){showToast('Password must be at least 6 characters');return;}
  currentUser={name:fn+' '+ln, email:em};
  updateHeaderAuth(); closeAuth(); showToast('Account created! Welcome, '+fn+'! 🎉');
  if(document.getElementById('page-account').classList.contains('active')) initAcctPage();
}
function socialLogin(p){ currentUser={name:p+' User',email:p.toLowerCase()+'@social.com'}; updateHeaderAuth(); closeAuth(); showToast('Signed in with '+p+' ✓'); }
function updateHeaderAuth(){
  document.getElementById('headerAuth').innerHTML=currentUser
    ? `<div class="user-chip" onclick="nav('account')"><span class="user-dot"></span>${currentUser.name.split(' ')[0]} · Account</div>`
    : `<button class="btn-login" onclick="openAuth()">Log In</button>`;
}
function logOut(){ currentUser=null; updateHeaderAuth(); showToast('Logged out successfully'); }

// ═══ CONTACT ═══
function sendContact(){
  const ok=[
    (()=>{const v=document.getElementById('cfName').value;document.getElementById('cf-name').classList.toggle('has-error',!v.trim());return!!v.trim()})(),
    (()=>{const v=document.getElementById('cfEmail').value;const ok=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);document.getElementById('cf-email').classList.toggle('has-error',!ok);return ok})(),
    (()=>{const v=document.getElementById('cfMsg').value;document.getElementById('cf-msg').classList.toggle('has-error',!v.trim());return!!v.trim()})(),
  ].every(Boolean);
  if(!ok)return;
  showToast("✉️ Message sent! We'll reply within 24 hours.");
  ['cfName','cfEmail','cfMsg'].forEach(id=>document.getElementById(id).value='');
}

// ═══ NEWSLETTER ═══
function subscribe(inputId){
  const el=document.getElementById(inputId); if(!el)return;
  const v=el.value.trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){showToast('Please enter a valid email');return;}
  el.value='';
  showToast('✅ Subscribed! Welcome to the Mountimar community.');
}

// ═══ CARD INPUT FORMATTING ═══
document.addEventListener('DOMContentLoaded',()=>{
  const cpNum=document.getElementById('cpNum');
  const cpExp=document.getElementById('cpExp');
  const cpCvv=document.getElementById('cpCvv');
  if(cpNum) cpNum.addEventListener('input',function(){let v=this.value.replace(/\D/g,'').substring(0,16);this.value=v.replace(/(.{4})/g,'$1 ').trim();});
  if(cpExp) cpExp.addEventListener('input',function(){let v=this.value.replace(/\D/g,'').substring(0,4);if(v.length>=2)v=v.substring(0,2)+' / '+v.substring(2);this.value=v;});
  if(cpCvv) cpCvv.addEventListener('input',function(){this.value=this.value.replace(/\D/g,'').substring(0,4);});
  // old modal checkout card formatting
  const coNum=document.getElementById('coNum');
  const coExp=document.getElementById('coExp');
  const coCvv=document.getElementById('coCvv');
  if(coNum) coNum.addEventListener('input',function(){let v=this.value.replace(/\D/g,'').substring(0,16);this.value=v.replace(/(.{4})/g,'$1 ').trim();});
  if(coExp) coExp.addEventListener('input',function(){let v=this.value.replace(/\D/g,'').substring(0,4);if(v.length>=2)v=v.substring(0,2)+' / '+v.substring(2);this.value=v;});
  if(coCvv) coCvv.addEventListener('input',function(){this.value=this.value.replace(/\D/g,'').substring(0,4);});
});

// ═══ LEGACY CHECKOUT MODAL (mini drawer → modal) ═══
let selPayment='card';
function openCheckout(){ nav('checkout'); }
function closeCheckout(){ document.getElementById('coOv').classList.remove('open'); document.body.style.overflow=''; }
function showCoStep(n){
  [1,2,3].forEach(i=>{
    document.getElementById('coS'+i).style.display=i===n?'block':'none';
    const d=document.getElementById('sd'+i);
    d.className='s-dot'+(i<n?' done':i===n?' active':'');
  });
  if(n===2) buildSummary();
  if(n===3) buildReview();
  document.getElementById('coModal').scrollTop=0;
}
function coNext(n){
  if(n===2&&!valS1())return;
  if(n===3&&!valS2())return;
  showCoStep(n);
}
function chk(fgId,inputId,fn){const v=document.getElementById(inputId).value;const ok=fn(v);document.getElementById(fgId).classList.toggle('has-error',!ok);return ok;}
function valS1(){
  return[chk('fg-fn','coFn',v=>v.trim().length>0),chk('fg-ln','coLn',v=>v.trim().length>0),chk('fg-em','coEm',v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)),chk('fg-ph','coPh',v=>v.trim().length>=7),chk('fg-ad','coAd',v=>v.trim().length>0),chk('fg-ci','coCi',v=>v.trim().length>0),chk('fg-pr','coPr',v=>v.trim().length>0),chk('fg-zp','coZp',v=>v.trim().length>0)].every(Boolean);
}
function valS2(){
  if(selPayment!=='card')return true;
  return[chk('fg-cn','coCN',v=>v.trim().length>0),chk('fg-cnum','coNum',v=>v.replace(/\s/g,'').length>=13),chk('fg-exp','coExp',v=>/\d{2}\s?\/\s?\d{2}/.test(v)),chk('fg-cvv','coCvv',v=>v.length>=3)].every(Boolean);
}
function selPay(t){
  selPayment=t;
  ['card','gcash','cod'].forEach(x=>document.getElementById('po-'+x).classList.toggle('sel',x===t));
  document.getElementById('cardF').style.display=t==='card'?'block':'none';
  document.getElementById('gcashF').style.display=t==='gcash'?'block':'none';
  document.getElementById('codF').style.display=t==='cod'?'block':'none';
}
function buildSummary(){
  document.getElementById('coSum').innerHTML=cart.map(i=>{const p=PRODUCTS.find(x=>x.id===i.id);return`<div class="ord-line"><span>${p.name} × ${i.qty}</span><strong>${fmt(p.price*i.qty)}</strong></div>`;}).join('')+`<div class="ord-line"><span>Shipping</span><strong>${ship()===0?'FREE 🚚':fmt(ship())}</strong></div><div class="ord-line"><span>Total</span><strong>${fmt(cartTotal()+ship())}</strong></div>`;
}
function buildReview(){
  const g=id=>document.getElementById(id).value;
  const payL={card:'💳 Credit / Debit Card',gcash:'📱 GCash',cod:'💵 Cash on Delivery'};
  document.getElementById('coReview').innerHTML=`<div style="background:var(--cream);border-radius:4px;padding:16px;margin-bottom:12px"><p style="font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--moss);margin-bottom:8px">Shipping To</p><p style="font-size:13px;color:var(--forest);line-height:1.8">${g('coFn')} ${g('coLn')}<br>${g('coAd')}<br>${g('coCi')}, ${g('coPr')} ${g('coZp')}<br>${g('coEm')} · ${g('coPh')}</p></div><div style="background:var(--cream);border-radius:4px;padding:16px;margin-bottom:12px"><p style="font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--moss);margin-bottom:8px">Payment</p><p style="font-size:13px;color:var(--forest)">${payL[selPayment]}</p></div>`;
}
function placeOrder(){
  const btn=document.getElementById('placeBtn');btn.textContent='⏳ Processing...';btn.disabled=true;
  setTimeout(()=>{const id='MNT-'+Math.floor(100000+Math.random()*900000);document.getElementById('coOrdNo').textContent=id;[1,2,3].forEach(i=>{document.getElementById('coS'+i).style.display='none';document.getElementById('sd'+i).className='s-dot done';});document.getElementById('coSuc').style.display='block';btn.textContent='✓ Place Order';btn.disabled=false;},1800);
}
function finishOrder(){cart=[];updateCartBadge();closeCheckout();document.getElementById('coSuc').style.display='none';showToast('🎉 Thank you for your order!');}

// ═══ INIT ═══
renderFeatured();
updateCartBadge();
updateHeaderAuth();