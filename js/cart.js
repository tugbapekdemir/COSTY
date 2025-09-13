import { getFromLocale, saveToLocale } from "./helper.js";
import {
  renderCartItems,
  renderCartQuantity,
  renderCartTotal,
  renderNotFound,
} from "./ui.js";

// localestroge sepete eklenen ürünleri al
let cart = getFromLocale("cart");

// sepete ürün eklyecek fonksiyon
const addToCart = (e, products) => {
  const productId = +e.target.dataset.id;
  const foundedProduct = products.find((product) => product.id === productId);
  const exitingProduct = cart.find((item) => item.id === productId);
  if (exitingProduct) {
    // ürünü bir artır
    exitingProduct.quantity++;
  } else {
    const cartItem = {
      // id: foundedProduct.id,
      // title: foundedProduct.title,
      // price: foundedProduct.price,
      // image: foundedProduct.image,
      ...foundedProduct,
      quantity: 1,
    };

    // sepete eklenen olan ürünü cart dizisine ekle
    cart.push(cartItem);
  }

  // sepet dizisini localestroge kayıt et
  saveToLocale("cart", cart);

  //   sepete ekle butonu içeriğini added olarak güncelle
  e.target.textContent = "Added";

  // 2s sonra sepete ekle ...
  setTimeout(() => {
    e.target.textContent = "Add to cart";
  }, 2000);

  //   header içerisindeki sepet ikonu

  renderCartQuantity(cart);
};

// sepetten eleman kaldıracak fonksiyon
const removeFromCart = (e) => {
  // silme işlemi için onay al
  const response = confirm("Do you confirm to delete this product?");

  // eğer silme işlemi onaylandıysa
  if (response) {
    // tıklanan elemanın id eriş
    const productId = Number(e.target.dataset.id);

    // id si bilinen ürünü sepetten çıkar

    cart = cart.filter((item) => item.id !== productId);

    // güncel sepete göre localestroge güncele
    saveToLocale("cart", cart);
    // sepetteki ürünlerin toplam fiyatına renderla
    renderCartTotal(cart);

    // günc. sepete göre arayüzü renderla eğer sepette eleman varsa...
    if (cart.length > 0) {
      renderCartItems(cart);
    } else {
      renderNotFound();
    }
  }

  //   sepet ikonunun yanındaki miktarı güncelle
  renderCartQuantity(cart);
};

// sepetteki ürün miktarının güncelleyen fonksiyon
const onQuantityChange = (e) => {
  // id sine eriş
  const productId = parseInt(e.target.dataset.id);

  // günc. elem. değerine eriş

  const newQuantity = parseInt(e.target.value);

  // yeni miktar sıfırdan büyük mü
  if (newQuantity > 0) {
    // günc. elem. dizi içerisinde bul
    const updateItem = cart.find((item) => item.id === productId);
    // bulunan ürünün değerini güncelle
    updateItem.quantity = newQuantity;
    // güncel sepet dizisini localsrtoge aktar
    saveToLocale("cart", cart);
    // toplam fiyatı renderla
    renderCartTotal(cart);

    // header içerisindeki sepet ikonunu yanındakı miktarı güncelle
    renderCartQuantity(cart);
  } else {
    // sıfırdan büyük değilse uarıda bulun
    alert("plase enter a value grater than 0");
    //  fonksiyonu durdur
    return;
  }
};
export { addToCart, removeFromCart, onQuantityChange };
