import fetchProducts from "./api.js";
import { addToCart } from "./cart.js";
import { getFromLocale } from "./helper.js";
import {
  renderCartItems,
  renderCartQuantity,
  renderCartTotal,
  renderNotFound,
  renderProduct,
  uiElements,
} from "./ui.js";

document.addEventListener("DOMContentLoaded", async () => {
  // menubtn tıklanınca nav kısmını aç-k<pa yap
  uiElements.menuBtn.addEventListener("click", () => {
    // nav class ekle çıkar
    uiElements.nav.classList.toggle("open");
  });

  // sepete eklenen ürünleri al
  let cart = getFromLocale("cart");
  // miktar değerini güncelle
  renderCartQuantity(cart);
  // hangi sayfadayız

  if (window.location.pathname.includes("/index.html")) {
    // apiden veri al

    const products = await fetchProducts();

    // alınan ürünleri render etme
    renderProduct(products, (e) => {
      addToCart(e, products);
    });
  } else {
    if (cart.length > 0) {
      renderCartItems(cart);
      // toplam fiyata renderlama
      renderCartTotal(cart);
    } else {
      renderNotFound();
    }
  }
});
