import { onQuantityChange, removeFromCart } from "./cart.js";
import { calculateTotalPrice, calculateTotalQuantity } from "./helper.js";

// ui elemanlarını bir arada tutan obje
const uiElements = {
  menuBtn: document.querySelector("#menu-btn"),
  nav: document.querySelector("nav"),
  productsList: document.querySelector("#products-list"),
  cartItems: document.querySelector(".cart-items"),
  cartQuantity: document.querySelector("#basket-btn"),
  totalAmount: document.querySelector(".cart-total"),
};
// apide alınan ürünler için birer html render edecek fonksiyon
const renderProduct = (products, callBackFunction) => {
  // bu fonk ürünler dizi içers her bir eleman için html oluştur
  const productsHtml = products.map(
    (product) => `  <div class="product">
         
          <img
            src="${product.image}"
            alt="${product.title}"
          />
        

          <div class="product-info">
            <h2>${product.title}</h2>

            <p>$${product.price.toFixed(2)}</p>

            <button class="add-to-cart" data-id="${
              product.id
            }"  >Add to cart</button>
          </div>
        </div>`
  ).
  join("");

  //   oluşturulan her bir html arayüzddeki.....
  uiElements.productsList.innerHTML = productsHtml;

  // renderproduct fonks.....
  // sepete ekle butonlarına eriş
  const addToCartButtons = document.querySelectorAll(".add-to-cart");

  // erişilen sepete ekle butonlarına bir....

  addToCartButtons.forEach((button) => {
    button.addEventListener("click", callBackFunction);
  });
};
// sepetteki ürünleri renderlayan fonksiypn

const renderCartItems = (cart) => {
  const cartItemHtml = cart
    .map(
      (item) => `  <div class="cart-item">
          
            <img
              src="${item.image}"
              alt="cart-item-image"
            />

        
            <div class="cart-item-info">
              <h2 class="cart-item-title">${item.title}</h2>

              <input
                type="number"
                min="1"
                value="${item.quantity}"
                class="cart-item-quantity"
                data-id='${item.id}'
              />
            </div>

           
            <h3 class="cart-item-price">$${item.price}</h3>

     
            <button class="remove-button" data-id='${item.id}'>Remove</button>
          </div>`
    )
    .join("");

  // oluşturulan  cartHtmli arayüze ekle

  uiElements.cartItems.innerHTML = cartItemHtml;
  // REMOVE-button clasına sahip elemanlar eriş
  const removeButtons = document.querySelectorAll(".remove-button");
  removeButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      removeFromCart(e);
    });
  });

  //   cart-itemquantity clasına

  const quantityInputs = document.querySelectorAll(".cart-item-quantity");

  // quantityinputs içerisindeki her bir....
  quantityInputs.forEach((input) => {
    // erişilen inputlara bir olay izleyicicsi ekle
    input.addEventListener("change", (e) => {
      onQuantityChange(e);
    });
  });
};

// sepette ürün bulunmadığında not-found içeriği render eden fonks

const renderNotFound = () => {
  uiElements.cartItems.innerHTML = ` 
<div class="cookieCard">
  <h1 class="cookieHeading">No items found in cart</h1>
  <p class="cookieDescription">Go to home page to add items to your cart</p>
  <div>
  <a href='../index.html' class="acceptButton">Go to home page</a>
  </div>
</div>
`;
};

// sepetteki ürün sayısına göre sepet ikonu günvelleyen fonks

const renderCartQuantity = (cart) => {
  const totalQuantity = calculateTotalQuantity(cart);
  // ui elements içerisindeki...
  uiElements.cartQuantity.setAttribute("data-quantity", totalQuantity);
};

// sepetin toplam fiyatını render edecek fonks
const renderCartTotal = (cart) => {
  // sepetim toplam fiyatını heasapla
  // sepet toplamını renderla

  uiElements.totalAmount.innerText = "${totalCartAmount.toFixed(2)}";
};

export {
  uiElements,
  renderProduct,
  renderCartItems,
  renderNotFound,
  renderCartQuantity,
  renderCartTotal,
};
