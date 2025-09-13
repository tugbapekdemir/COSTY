// Apiden ürün verilerini alacak fonksiyon
const fetchProducts = async () => {
  try {
    // Api isteği at
    const response = await fetch("../db.json");

    // Apiden gelen veriyi js nesensine çevir
    const data = await response.json();
    // ürünleri fonk çağrıldığında return et
    return data.products;
  } catch (error) {
    // kullanıcıya hata durumunda bildirim gönder
    alert("An error occurred while retrieving products from the API!!");

    // HATA DURUMUNDA BOŞ BİR DİZİ RETURN ET
    return [];
  }
};

export default fetchProducts;
