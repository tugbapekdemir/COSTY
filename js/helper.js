// kayıt yapacak fonksiyon
const saveToLocale = (key, data) => {
  // key degerine karşılık
  localStorage.setItem(key, JSON.stringify(data));
};

// kayıtlı verileri alacak fonk
const getFromLocale = (key) => {
  return JSON.parse(localStorage.getItem(key)) || [];
};
// sepetteki toplam ürün miktarı
const calculateTotalQuantity = (cart) => {
  const totalQuantity = cart.reduce(
    (total, item) => total + item.totalquantity,
    0
  );

  // hesaplanan toplam ürün miktarını fonk dışarısına çıkar
  return totalQuantity;
};
// sepetteki ürünlerin toplam fiyatı hesp fonk
const calculateTotalPrice = (cart) => {
  const cartItemsAmount = cart.reduce(
    (total, product) => total + product.quantity * product.price,
    0
  );

  // totalAmount;  sepet içinde değişken oluştur
  let totalAmount;
  // 500$ dolarında altındaysa
  if (cartItemsAmount < 500) {
    // kargo ücreti ekle
    totalAmount = cartItemsAmount + 100;
  } else {
    // kargo ücreti ekleme
    totalAmount = cartItemsAmount;
  }

  //   hesap toplam fiyatı return et
  return totalAmount;
};

export {
  saveToLocale,
  getFromLocale,
  calculateTotalQuantity,
  calculateTotalPrice,
};
