// ===============================
// LOGA Nathan Mobile Store
// script.js - Part 1
// ===============================

// Phone Database

const phones = [

{
name:"iPhone 16 Pro Max",
price:"₹1,59,900",
brand:"Apple",
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800",
display:"6.9-inch Super Retina XDR",
processor:"Apple A18 Pro",
ram:"8GB",
storage:"256GB",
camera:"48MP Triple Camera",
battery:"4700mAh"
},

{
name:"Samsung Galaxy S25 Ultra",
price:"₹1,29,999",
brand:"Samsung",
image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800",
display:"6.8-inch AMOLED",
processor:"Snapdragon 8 Elite",
ram:"12GB",
storage:"256GB",
camera:"200MP Camera",
battery:"5000mAh"
},

{
name:"Google Pixel 9 Pro",
price:"₹99,999",
brand:"Google",
image:"https://images.unsplash.com/photo-1580910051074-3eb694886505?w=800",
display:"6.7-inch OLED",
processor:"Tensor G4",
ram:"12GB",
storage:"256GB",
camera:"50MP Camera",
battery:"5050mAh"
},

{
name:"OnePlus 13",
price:"₹74,999",
brand:"OnePlus",
image:"https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=800",
display:"6.8-inch AMOLED",
processor:"Snapdragon 8 Elite",
ram:"12GB",
storage:"256GB",
camera:"50MP Triple Camera",
battery:"6000mAh"
},

{
name:"Nothing Phone 3",
price:"₹59,999",
brand:"Nothing",
image:"https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800",
display:"6.7-inch OLED",
processor:"Snapdragon",
ram:"12GB",
storage:"256GB",
camera:"50MP",
battery:"5000mAh"
},

{
name:"Xiaomi 15 Ultra",
price:"₹89,999",
brand:"Xiaomi",
image:"https://images.unsplash.com/photo-1512054502232-10a0a035d672?w=800",
display:"6.8-inch AMOLED",
processor:"Snapdragon",
ram:"16GB",
storage:"512GB",
camera:"Leica Camera",
battery:"5500mAh"
}

];

// ===============================
// Load Cards
// ===============================

const grid = document.getElementById("phoneGrid");

phones.forEach((phone,index)=>{

grid.innerHTML += `

<div class="phone-card">

<img src="${phone.image}">

<div class="phone-info">

<h3>${phone.name}</h3>

<p>${phone.brand}</p>

<div class="price">${phone.price}</div>

<button onclick="showProduct(${index})">

View Details

</button>

</div>

</div>

`;

});

// ===============================
// Product Popup
// ===============================

const productModal=document.getElementById("productModal");
const productDetails=document.getElementById("productDetails");

function showProduct(index){

let p=phones[index];

productDetails.innerHTML=`

<h2>${p.name}</h2>

<img src="${p.image}" style="width:100%;border-radius:20px;margin:20px 0;">

<h3 style="color:#0071e3">${p.price}</h3>

<br>

<p><strong>Display:</strong> ${p.display}</p>

<p><strong>Processor:</strong> ${p.processor}</p>

<p><strong>RAM:</strong> ${p.ram}</p>

<p><strong>Storage:</strong> ${p.storage}</p>

<p><strong>Camera:</strong> ${p.camera}</p>

<p><strong>Battery:</strong> ${p.battery}</p>

<br>

<button style="margin-bottom:10px;">Buy Now</button>

<button>Add To Wishlist</button>

`;

productModal.style.display="flex";

}

document.getElementById("closeProduct").onclick=()=>{

productModal.style.display="none";

};

// ===============================
// Search Popup
// ===============================

const searchBtn=document.getElementById("searchBtn");
const searchModal=document.getElementById("searchModal");
const closeSearch=document.getElementById("closeSearch");

searchBtn.onclick=()=>{

searchModal.style.display="flex";

};

closeSearch.onclick=()=>{

searchModal.style.display="none";

};

const input=document.getElementById("searchInput");
const results=document.getElementById("searchResults");

input.addEventListener("keyup",()=>{

let value=input.value.toLowerCase();

results.innerHTML="";

phones
.filter(phone=>phone.name.toLowerCase().includes(value))
.forEach((phone,index)=>{

results.innerHTML+=`

<div class="search-item" onclick="showProduct(${index})">

<span>${phone.name}</span>

<strong>${phone.price}</strong>

</div>

`;

});

});

// ===============================
// script.js - Part 2
// ===============================

// -------- Staff Login --------

const loginBtn = document.getElementById("loginBtn");
const loginModal = document.getElementById("loginModal");
const closeLogin = document.getElementById("closeLogin");

loginBtn.onclick = () => {
    loginModal.style.display = "flex";
};

closeLogin.onclick = () => {
    loginModal.style.display = "none";
};

// -------- Cart Button --------

const cartBtn = document.getElementById("cartBtn");

cartBtn.onclick = () => {
    alert("🛒 Cart page is coming soon!\n\nThis is a showcase website.");
};

// -------- Hero Button --------

document.getElementById("shopNow").onclick = () => {

    document.getElementById("phones").scrollIntoView({
        behavior:"smooth"
    });

};

// -------- Offer Button --------

const offerBtn=document.querySelector(".offer-box button");

if(offerBtn){

offerBtn.onclick=()=>{

alert("🎉 Congratulations!\n\nFlat ₹5000 OFF on selected smartphones.");

};

}

// -------- Contact Button --------

const callBtn=document.querySelector("#contact button");

if(callBtn){

callBtn.onclick=()=>{

window.location.href="tel:+919876543210";

};

}

// -------- Close Modals When Clicking Outside --------

window.onclick=function(e){

if(e.target===searchModal){

searchModal.style.display="none";

}

if(e.target===loginModal){

loginModal.style.display="none";

}

if(e.target===productModal){

productModal.style.display="none";

}

};

// -------- Small Fade Animation --------

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0px)";

}

});

},{
threshold:0.15
});

document.querySelectorAll("section").forEach(sec=>{

sec.style.opacity="0";
sec.style.transform="translateY(60px)";
sec.style.transition="1s";

observer.observe(sec);

});

// -------- Navbar Shadow on Scroll --------

window.addEventListener("scroll",()=>{

const header=document.querySelector("header");

if(window.scrollY>50){

header.style.boxShadow="0 10px 30px rgba(0,0,0,.08)";

}else{

header.style.boxShadow="none";

}

});

// -------- Welcome Message --------

window.addEventListener("load",()=>{

setTimeout(()=>{

console.log("Welcome to LOGA Nathan Mobile Store 🚀");

},500);

});

// -------- Footer Year --------

const footer=document.querySelector("footer p:last-child");

if(footer){

footer.innerHTML=`© ${new Date().getFullYear()} LOGA Nathan. All Rights Reserved.`;

}

// ===============================
// script.js - Part 3
// Premium Features
// ===============================

// -------------------------------
// Wishlist
// -------------------------------

let wishlist = [];

function addToWishlist(index){

    const phone = phones[index];

    if(!wishlist.includes(phone.name)){

        wishlist.push(phone.name);

        alert("❤️ Added to Wishlist\n\n" + phone.name);

    }else{

        alert("Already in Wishlist ❤️");

    }

}

// -------------------------------
// Replace Product Buttons
// -------------------------------

function showProduct(index){

    let p = phones[index];

    productDetails.innerHTML = `

        <h2>${p.name}</h2>

        <img src="${p.image}"
        style="width:100%;
        border-radius:20px;
        margin:25px 0;">

        <h3 style="color:#0071e3">${p.price}</h3>

        <br>

        <p><strong>Display:</strong> ${p.display}</p>

        <p><strong>Processor:</strong> ${p.processor}</p>

        <p><strong>RAM:</strong> ${p.ram}</p>

        <p><strong>Storage:</strong> ${p.storage}</p>

        <p><strong>Camera:</strong> ${p.camera}</p>

        <p><strong>Battery:</strong> ${p.battery}</p>

        <br>

        <button onclick="alert('🛍️ Demo Website\\n\\nBuy Now Coming Soon')">

            Buy Now

        </button>

        <button onclick="addToWishlist(${index})">

            ❤️ Add To Wishlist

        </button>

    `;

    productModal.style.display="flex";

}

// -------------------------------
// Scroll To Top Button
// -------------------------------

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.style.position="fixed";
topBtn.style.right="25px";
topBtn.style.bottom="25px";
topBtn.style.width="55px";
topBtn.style.height="55px";
topBtn.style.borderRadius="50%";
topBtn.style.border="none";
topBtn.style.background="#0071e3";
topBtn.style.color="white";
topBtn.style.fontSize="24px";
topBtn.style.cursor="pointer";
topBtn.style.display="none";
topBtn.style.zIndex="9999";
topBtn.style.boxShadow="0 10px 25px rgba(0,0,0,.25)";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topBtn.style.display="block";

    }else{

        topBtn.style.display="none";

    }

});

topBtn.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

// -------------------------------
// Dark Mode
// -------------------------------

const darkBtn=document.createElement("button");

darkBtn.innerHTML="🌙";

darkBtn.style.position="fixed";
darkBtn.style.left="25px";
darkBtn.style.bottom="25px";
darkBtn.style.width="55px";
darkBtn.style.height="55px";
darkBtn.style.borderRadius="50%";
darkBtn.style.border="none";
darkBtn.style.cursor="pointer";
darkBtn.style.fontSize="22px";
darkBtn.style.background="#111";
darkBtn.style.color="white";
darkBtn.style.zIndex="9999";

document.body.appendChild(darkBtn);

let dark=false;

darkBtn.onclick=()=>{

dark=!dark;

if(dark){

document.body.style.background="#111";
document.body.style.color="white";

document.querySelectorAll(".phone-card,.feature,.acc-card,.offer-box,.modal-content")
.forEach(el=>{

el.style.background="#1d1d1f";
el.style.color="white";

});

}else{

location.reload();

}

};

// -------------------------------
// Phone Card Hover Animation
// -------------------------------

document.addEventListener("mouseover",(e)=>{

if(e.target.closest(".phone-card")){

e.target.closest(".phone-card").style.transform="translateY(-12px) scale(1.02)";

}

});

document.addEventListener("mouseout",(e)=>{

if(e.target.closest(".phone-card")){

e.target.closest(".phone-card").style.transform="translateY(0px)";

}

});

// -------------------------------
// Welcome Popup
// -------------------------------

setTimeout(()=>{

alert("👋 Welcome to LOGA Nathan\n\nPremium Mobile Showcase");

},1000);

// -------------------------------
// Console Message
// -------------------------------

console.log("%cLOGA Nathan Mobile Store",
"color:#0071e3;font-size:24px;font-weight:bold;");

console.log("%cApple Inspired Showcase Website",
"font-size:18px;color:green;");

// ===============================
// END OF SCRIPT
// ===============================