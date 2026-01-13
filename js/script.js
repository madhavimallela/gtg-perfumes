// NAVBAR
const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("navMenu");

if(hamburger){
  hamburger.onclick = ()=> nav.classList.toggle("active");
}

// CART STORAGE
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount(){
  const cartCount = document.getElementById("cartCount");
  if(cartCount){
    cartCount.innerText = cart.length;
  }
}
updateCartCount();

function addToCart(name, price, img){
  cart.push({name, price, img});
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(name + " added to cart");
}

function removeItem(index){
  cart.splice(index,1);
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}

// CART PAGE
const cartDiv = document.getElementById("cartItems");
const totalDiv = document.getElementById("total");

if(cartDiv){
  let total = 0;
  cartDiv.innerHTML = "";

  cart.forEach((item,index)=>{
    total += item.price;
    cartDiv.innerHTML += `
      <div class="cart-item">
        <img src="assets/images/${item.img}" width="60">
        <span>${item.name}</span>
        <span>₹${item.price}</span>
        <button onclick="removeItem(${index})">❌</button>
      </div>
    `;
  });

  totalDiv.innerText = "Total: ₹" + total;
}
// ADD TO CART FROM INDEX PAGE
const addBtn = document.getElementById("addToCart");

if(addBtn){
  addBtn.addEventListener("click", ()=>{
    const fragrance = document.querySelector('input[name="fragrance"]:checked').value;
    const purchase = document.querySelector('input[name="purchase"]:checked').value;

    const productName = `GTG Perfume - ${fragrance} (${purchase})`;
    const price = purchase === "double" ? 999 : purchase === "single" ? 599 : 799;

    addToCart(productName, price, "product1.png");
  });
}
// COUNTER ANIMATION
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
  const updateCount = () => {
    const target = +counter.getAttribute("data-target");
    const count = +counter.innerText;
    const speed = 100;

    if(count < target){
      counter.innerText = Math.ceil(count + target / speed);
      setTimeout(updateCount, 20);
    } else {
      counter.innerText = target;
    }
  };

  updateCount();
});
// PRODUCT IMAGE SLIDER
const images = [
  "assets/images/product1.png",
  "assets/images/product2.png",
  "assets/images/product3.png"
];

let currentIndex = 0;
const mainImage = document.getElementById("mainImage");

function setImage(index){
  currentIndex = index;
  mainImage.src = images[currentIndex];
}

function nextImage(){
  currentIndex = (currentIndex + 1) % images.length;
  mainImage.src = images[currentIndex];
}

function prevImage(){
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  mainImage.src = images[currentIndex];
}


