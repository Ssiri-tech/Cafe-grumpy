let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
let autoTimer = setInterval(() => changeSlide(1), 5000);

function showSlide(index) {
  slides.forEach(s => s.classList.remove('active'));
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add('active')
}

function changeSlide(direction) {
  clearInterval(autoTimer);
  showSlide(currentSlide + direction);
  autoTimer = setInterval(() => changeSlide(1), 5000);
}

// popup section
function showPopUp(index) {
  document.getElementById(`popup${index}`).style.display = 'block';
  document.getElementById('overlay').style.display = 'block';
}
function hidePopUp(index) {
  document.getElementById(`popup${index}`).style.display = 'none';
  document.getElementById('overlay').style.display = 'none';
}


let productsHTML = '';

produtcs.forEach((product, index) => {
  productsHTML += `
    <div>
      <div class="img-wrap">
        <img src="${product.image}" alt="logo">
          <div class="card-overlay">
          <button class="quick-view-btn" onclick="showPopUp(${index})">QUICK VIEW</button>
          </div>
      </div>
          <p class="name">${product.name}</p>
          <p class="cost">${(product.priceCents / 100).toFixed(2)}</p>

      <div class="popup" id="popup${index}">
        <button class="close-btn" onclick="hidePopUp(${index})">&times;</button>
        <img src="${product.image}" alt="popup img" class="popup-img1">
        <p class="img1-name">${product.name}</p>
        <p class="img1-cost">${(product.priceCents / 100).toFixed(2)}</p>
       
          <div class="quantity-section">
            <p>Quantity</p>
            <button class="add-btn" onclick="increaseQuantity(${index})">+</button>
            <span id="quantity${index}">0</span>
            <button class="remove-btn" onclick="decreaseQuantity(${index})">-</button>
          </div>
        
        <button class="basket" onclick="addToCart(${index}, '${product.id}')" >ADD TO CART</button>
        
      </div>
    </div>
`;
});

document.querySelector('.js-products-grid').innerHTML = productsHTML;
// make butttons interactive 
let quantities = [0,0,0,0,0,0,0,0];

function increaseQuantity(index) {
  quantities[index]++;

  document.getElementById(`quantity${index}`).innerText = quantities[index];
}
function decreaseQuantity(index) {
  if (quantities[index] > 0) {
    quantities[index]--;
  
   document.getElementById(`quantity${index}`).innerText = quantities[index];
  }
}

// add to cart

  function addToCart(index, productId) {
    const selectedQuantity = quantities[index];

     if (selectedQuantity === 0) {
      alert('Please select quantity');
      return
     }
  

    let matchingItem;

    cart.forEach((item) => {
      if (item.productId === productId) {
        matchingItem = item;
      }
    });

    if(matchingItem) {
      matchingItem.quantity += selectedQuantity;
    } else {
        cart.push({
        productId: productId,
        quantity: selectedQuantity
      });
    }

    let cartQuantity = 0;

    cart.forEach((item) => {
      cartQuantity += item.quantity;
    });

    quantities[index] = 0;
    document.getElementById(`quantity${index}`).innerText = 0;

    hidePopUp(index);

    document.querySelector('.js-cart-quantity').innerText = cartQuantity; 
  };





