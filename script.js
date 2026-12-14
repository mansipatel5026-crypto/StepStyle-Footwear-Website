const products = [
 {id:1,name:"Velocity Red Sneakers",category:"Men",type:"Sneakers",price:2199,tag:"BESTSELLER",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80"},
 {id:2,name:"Cloud Walk Trainers",category:"Women",type:"Sneakers",price:2499,tag:"NEW",image:"https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=700&q=80"},
 {id:3,name:"Classic Everyday Loafers",category:"Men",type:"Loafers",price:1899,tag:"",image:"https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&w=700&q=80"},
 {id:4,name:"Sandy Strap Sandals",category:"Women",type:"Sandals",price:999,tag:"",image:"https://images.unsplash.com/photo-1562273138-f46be4ebdf33?auto=format&fit=crop&w=700&q=80"},
 {id:5,name:"Street Flex High Tops",category:"Men",type:"Sneakers",price:2799,tag:"TRENDING",image:"https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=700&q=80"},
 {id:6,name:"Luna Classic Heels",category:"Women",type:"Heels",price:1699,tag:"",image:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=700&q=80"},
 {id:7,name:"Urban Comfort Slides",category:"Men",type:"Sandals",price:799,tag:"",image:"https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=700&q=80"},
 {id:8,name:"Blush Daily Sneakers",category:"Women",type:"Sneakers",price:2299,tag:"NEW",image:"https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=700&q=80"}
];
let activeFilter="All", cart=[];
const grid=document.getElementById("productGrid"), toast=document.getElementById("toast");
const money=n=>"₹"+n.toLocaleString("en-IN");
function showToast(message){toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2200)}
function renderProducts(){
 let list=products.filter(p=>(activeFilter==="All"||p.category===activeFilter||p.type===activeFilter)&&(`${p.name} ${p.category} ${p.type}`).toLowerCase().includes(document.getElementById("searchInput").value.toLowerCase()));
 const sort=document.getElementById("sortSelect").value;
 if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);
 grid.innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-image"><img src="${p.image}" alt="${p.name} for ${p.category.toLowerCase()}" loading="lazy">${p.tag?`<span class="product-tag">${p.tag}</span>`:""}<button class="quick-add" onclick="addToCart(${p.id})">ADD TO BAG +</button></div><div class="product-info"><span class="category">${p.category} / ${p.type}</span><h3>${p.name}</h3><p>${money(p.price)}</p></div></article>`).join(""):'<p>No footwear found. Try another search.</p>';
}
function addToCart(id){const p=products.find(x=>x.id===id);const found=cart.find(x=>x.id===id);if(found)found.qty++;else cart.push({...p,qty:1});updateCart();showToast(p.name+" added to your bag");}
function updateCart(){const count=cart.reduce((s,p)=>s+p.qty,0);document.getElementById("cartCount").textContent=count;document.getElementById("drawerCount").textContent="("+count+")";document.getElementById("cartTotal").textContent=money(cart.reduce((s,p)=>s+p.price*p.qty,0));document.getElementById("cartItems").innerHTML=cart.length?cart.map(p=>`<div class="cart-line"><img src="${p.image}" alt=""><div><strong>${p.name}</strong><small>${p.qty} × ${money(p.price)}</small></div><button class="remove-item" onclick="removeFromCart(${p.id})">Remove</button></div>`).join(""):'<p class="empty-cart">Your bag is waiting for a great pair.</p>';}
function removeFromCart(id){cart=cart.filter(p=>p.id!==id);updateCart();}
document.querySelectorAll("#filterTabs button").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll("#filterTabs button").forEach(b=>b.classList.remove("active"));btn.classList.add("active");activeFilter=btn.dataset.filter;renderProducts()}));
document.getElementById("sortSelect").addEventListener("change",renderProducts);
document.getElementById("searchToggle").onclick=()=>{document.getElementById("searchPanel").classList.toggle("open");document.getElementById("searchInput").focus()};
document.getElementById("searchClose").onclick=()=>document.getElementById("searchPanel").classList.remove("open");
document.getElementById("searchInput").addEventListener("input",()=>{activeFilter="All";document.querySelectorAll("#filterTabs button").forEach(b=>b.classList.toggle("active",b.dataset.filter==="All"));renderProducts()});
document.getElementById("cartOpen").onclick=()=>document.getElementById("cartOverlay").classList.add("open");
document.getElementById("cartClose").onclick=()=>document.getElementById("cartOverlay").classList.remove("open");
document.getElementById("cartOverlay").addEventListener("click",e=>{if(e.target.id==="cartOverlay")e.currentTarget.classList.remove("open")});
document.getElementById("checkoutBtn").onclick=()=>showToast("This is a demo store — checkout is not connected yet.");
document.getElementById("newsletterForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("newsletterMsg").textContent="Thanks for joining the StepStyle list! (Demo form)";e.target.reset()});
document.getElementById("menuToggle").onclick=()=>document.getElementById("mainNav").classList.toggle("open");
document.querySelectorAll(".collection-card").forEach(card=>card.addEventListener("click",()=>{activeFilter=card.dataset.category;document.querySelectorAll("#filterTabs button").forEach(b=>b.classList.toggle("active",b.dataset.filter===activeFilter));renderProducts()}));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();
