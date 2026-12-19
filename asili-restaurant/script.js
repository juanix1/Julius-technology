// Add the restaurant's real WhatsApp number here before enabling customer orders.
// Use country code only, without +, spaces or leading zero (Kenya: 2547XXXXXXXX).
const WHATSAPP_NUMBER = "254758543572";

const dishes = [
 {id:1,name:"Nyama Choma",title:"Nyama<br><em>Choma.</em>",category:"Kenyan",price:1250,description:"Fire-kissed, slow-grilled and made for sharing. A Kenyan classic, served the Asili way.",image:"https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=88",tag:"THE KENYAN CLASSIC"},
 {id:2,name:"Swahili Chicken Biryani",title:"Swahili<br><em>Biryani.</em>",category:"Swahili",price:850,description:"Fragrant spiced rice, tender chicken and the unmistakable warmth of the coast.",image:"https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=1200&q=88",tag:"COASTAL SIGNATURE"},
 {id:3,name:"Beef Pilau",title:"Beef<br><em>Pilau.</em>",category:"Kenyan",price:550,description:"Slow-cooked beef, fragrant rice and a generous blend of warming Swahili spices.",image:"https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1200&q=88",tag:"A FAMILY FAVOURITE"},
 {id:4,name:"Pwani Coconut Fish",title:"Pwani<br><em>Fish.</em>",category:"Swahili",price:1100,description:"Fresh fish in a gently spiced coconut sauce, inspired by the Kenyan coastline.",image:"https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1200&q=88",tag:"TASTE OF THE COAST"},
 {id:5,name:"Mombasa Mishkaki",title:"Mombasa<br><em>Mishkaki.</em>",category:"Swahili",price:700,description:"Char-grilled skewers, marinated with coastal spices and served hot from the grill.",image:"https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=1200&q=88",tag:"STRAIGHT FROM THE GRILL"},
 {id:6,name:"Viazi Karai",title:"Viazi<br><em>Karai.</em>",category:"Swahili",price:300,description:"Golden potato bites in a crisp spiced coating, with a tangy tamarind dip.",image:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1200&q=88",tag:"COASTAL STREET FOOD"},
 {id:7,name:"Maharagwe ya Nazi",title:"Maharagwe<br><em>ya Nazi.</em>",category:"Swahili",price:400,description:"Soft beans simmered in creamy coconut milk with gentle coastal seasoning.",image:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=88",tag:"PLANT-BASED FAVOURITE"},
 {id:8,name:"Fresh Passion Juice",title:"Fresh<br><em>Passion.</em>",category:"Drinks",price:220,description:"Freshly prepared passion fruit juice. Bright, chilled and refreshing.",image:"https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=1200&q=88",tag:"FRESHLY PRESSED"}
];
const $ = id => document.getElementById(id);
let activeSlide=0,activeCategory="All",cart=[],slideTimer,slidesPaused=window.matchMedia("(prefers-reduced-motion: reduce)").matches,cartReturnFocus=null;
function money(value){return "KSh "+value.toLocaleString("en-KE");}
function setSlide(index){
 activeSlide=(index+dishes.length)%dishes.length;const dish=dishes[activeSlide],image=$("heroImage");image.classList.add("switching");
 setTimeout(()=>{$("dishNumber").textContent=String(dish.id).padStart(2,"0")+" / ASILI SIGNATURE";$("dishTitle").innerHTML=dish.title;$("dishDescription").textContent=dish.description;$("dishPrice").textContent=money(dish.price);$("captionNumber").textContent=String(dish.id).padStart(2,"0");image.src=dish.image;image.alt=dish.name;image.onload=()=>{image.classList.remove("switching");image.style.animation="none";void image.offsetWidth;image.style.animation="";};$("slideProgress").style.width=((activeSlide+1)/dishes.length*100)+"%";},220);
}
function restartTimer(){clearInterval(slideTimer);if(!slidesPaused)slideTimer=setInterval(()=>setSlide(activeSlide+1),6500);}\nfunction updateSlidePause(){const button=$("pauseSlides");button.textContent=slidesPaused?"Play":"Pause";button.setAttribute("aria-label",slidesPaused?"Play automatic slideshow":"Pause automatic slideshow");button.setAttribute("aria-pressed",String(slidesPaused));}\n$("pauseSlides").addEventListener("click",()=>{slidesPaused=!slidesPaused;updateSlidePause();restartTimer();});
$("prevSlide").addEventListener("click",()=>{setSlide(activeSlide-1);restartTimer();});
$("nextSlide").addEventListener("click",()=>{setSlide(activeSlide+1);restartTimer();});
function renderMenu(){
 const query=$("menuSearch").value.trim().toLowerCase();
 const visible=dishes.filter(d=>(activeCategory==="All"||d.category===activeCategory)&&(d.name.toLowerCase().includes(query)||d.description.toLowerCase().includes(query)));
 $("menuGrid").innerHTML=visible.length?visible.map((d,i)=>`<article class="menu-card" style="animation-delay:${i*55}ms"><div class="menu-card-image"><img loading="lazy" src="${d.image}" alt="${d.name}"><span>${String(d.id).padStart(2,"0")} / ${d.tag}</span></div><div class="menu-card-info"><div class="menu-card-top"><h3>${d.name}</h3><span class="menu-card-price">${money(d.price)}</span></div><p>${d.description}</p><button class="add-button" data-add="${d.id}">ADD TO BASKET +</button></div></article>`).join(""):'<p class="empty-cart">No dishes found. Try another search.</p>';
 document.querySelectorAll("[data-add]").forEach(btn=>btn.addEventListener("click",()=>addToCart(Number(btn.dataset.add))));
}
$("categoryTabs").addEventListener("click",e=>{const btn=e.target.closest("button[data-category]");if(!btn)return;activeCategory=btn.dataset.category;document.querySelectorAll("#categoryTabs button").forEach(b=>{const selected=b===btn;b.classList.toggle("active",selected);b.setAttribute("aria-pressed",String(selected));});renderMenu();});
$("menuSearch").addEventListener("input",renderMenu);
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});renderCart();showToast("Added to your basket");}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);renderCart();}
function renderCart(){
 const count=cart.reduce((sum,x)=>sum+x.qty,0),total=cart.reduce((sum,x)=>sum+x.qty*dishes.find(d=>d.id===x.id).price,0);
 $("cartCount").textContent=count;$("cartTotal").textContent=money(total);
 $("cartItems").innerHTML=cart.length?cart.map(x=>{const d=dishes.find(z=>z.id===x.id);return `<div class="cart-item"><img src="${d.image}" alt=""><div class="cart-item-main"><strong>${d.name}</strong><small>${money(d.price)}</small></div><div class="quantity"><button data-qty="${d.id}" data-delta="-1" aria-label="Remove one">−</button><span>${x.qty}</span><button data-qty="${d.id}" data-delta="1" aria-label="Add one">+</button></div></div>`;}).join(""):'<p class="empty-cart">Your basket is waiting for something delicious.</p>';
 document.querySelectorAll("[data-qty]").forEach(b=>b.addEventListener("click",()=>changeQty(Number(b.dataset.qty),Number(b.dataset.delta))));
}
function toggleCart(open){
 const drawer=$("cartDrawer");
 if(open)cartReturnFocus=document.activeElement;
 drawer.classList.toggle("open",open);$("cartOverlay").classList.toggle("open",open);drawer.setAttribute("aria-hidden",String(!open));
 document.querySelectorAll("header,main,footer").forEach(section=>{section.inert=open;});
 if(open)$("closeCart").focus();else if(cartReturnFocus&&cartReturnFocus.focus)cartReturnFocus.focus();
}
document.addEventListener("keydown",event=>{
 if(!$("cartDrawer").classList.contains("open"))return;
 if(event.key==="Escape"){event.preventDefault();toggleCart(false);return;}
 if(event.key==="Tab"){
  const items=[...$("cartDrawer").querySelectorAll('button:not([disabled]),a[href],[tabindex]:not([tabindex="-1"])')].filter(el=>el.offsetWidth||el.offsetHeight||el.getClientRects().length);
  if(!items.length){event.preventDefault();$("cartDrawer").focus();return;}
  if(event.shiftKey&&document.activeElement===items[0]){event.preventDefault();items[items.length-1].focus();}
  else if(!event.shiftKey&&document.activeElement===items[items.length-1]){event.preventDefault();items[0].focus();}
 }
});
$("openCart").addEventListener("click",()=>toggleCart(true));$("closeCart").addEventListener("click",()=>toggleCart(false));$("cartOverlay").addEventListener("click",()=>toggleCart(false));
$("checkout").addEventListener("click",()=>{
 if(!cart.length){showToast("Add a dish to your basket first");return;}
 const lines=cart.map(x=>{const d=dishes.find(z=>z.id===x.id);return `${x.qty} x ${d.name} — ${money(x.qty*d.price)}`;});
 const total=cart.reduce((sum,x)=>sum+x.qty*dishes.find(d=>d.id===x.id).price,0);
 const message=`Hello Asili Restaurant! I'd like to place an order:\n\n${lines.join("\n")}\n\nSubtotal: ${money(total)}\n\nPlease confirm availability and delivery/pickup details.`;
 if(!/^254\d{9}$/.test(WHATSAPP_NUMBER)){showToast("WhatsApp ordering will be available once the restaurant number is added.");return;}
 window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank","noopener,noreferrer");
});
let toastTimeout;function showToast(message){$("toast").textContent=message;$("toast").classList.add("show");clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>$("toast").classList.remove("show"),1900);}
$("year").textContent=new Date().getFullYear();updateSlidePause();renderMenu();renderCart();restartTimer();