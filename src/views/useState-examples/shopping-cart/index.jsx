import { useState } from "react";
import "./style.css";

/**
 * SHOPPING CART (ALIŞVERİŞ SEPETİ) UYGULAMASI
 * 
 * KAPSAM:
 * - Array state yönetimi
 * - Liste ekleme/çıkarma işlemleri
 * - Array içinde obje yönetimi
 * - State güncelleme ile array manipülasyonu
 * - Filter ve map kullanımı
 * - Toplam hesaplama
 * 
 * ÖĞRENİLECEKLER:
 * - useState ile array tanımlama
 * - Array'e eleman ekleme (spread operator)
 * - Array'den eleman çıkarma (filter)
 * - Array içindeki elemanları güncelleme
 * - Array state'i ile hesaplamalar
 * - Liste render etme
 */

export default function ShoppingCart() {
  // Ürün listesi state'i
  const [cart, setCart] = useState([]);
  
  // Yeni ürün için input state'i
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    quantity: 1,
  });

  // Ürün ekleme fonksiyonu
  const handleAddProduct = () => {
    if (newProduct.name.trim() && newProduct.price) {
      const product = {
        id: Date.now(), // Benzersiz ID
        name: newProduct.name,
        price: parseFloat(newProduct.price),
        quantity: parseInt(newProduct.quantity),
      };

      // Mevcut array'e yeni ürünü ekle
      setCart([...cart, product]);

      // Input'ları temizle
      setNewProduct({
        name: "",
        price: "",
        quantity: 1,
      });
    }
  };

  // Ürün silme fonksiyonu
  const handleRemoveProduct = (id) => {
    // ID'si eşleşmeyenleri tut (silinen hariç)
    setCart(cart.filter((product) => product.id !== id));
  };

  // Miktar artırma
  const handleIncreaseQuantity = (id) => {
    setCart(
      cart.map((product) =>
        product.id === id
          ? { ...product, quantity: product.quantity + 1 }
          : product
      )
    );
  };

  // Miktar azaltma
  const handleDecreaseQuantity = (id) => {
    setCart(
      cart.map((product) =>
        product.id === id && product.quantity > 1
          ? { ...product, quantity: product.quantity - 1 }
          : product
      )
    );
  };

  // Toplam fiyat hesaplama
  const totalPrice = cart.reduce(
    (total, product) => total + product.price * product.quantity,
    0
  );

  // Toplam ürün sayısı
  const totalItems = cart.reduce(
    (total, product) => total + product.quantity,
    0
  );

  return (
    <div className="shopping-cart-container">
      <h2>Alışveriş Sepeti Uygulaması</h2>

      {/* Ürün Ekleme Formu */}
      <div className="add-product-section">
        <h3>Yeni Ürün Ekle</h3>
        <div className="form-group">
          <input
            type="text"
            placeholder="Ürün adı"
            value={newProduct.name}
            onChange={(e) =>
              setNewProduct({ ...newProduct, name: e.target.value })
            }
            className="input-field"
          />
          <input
            type="number"
            placeholder="Fiyat"
            value={newProduct.price}
            onChange={(e) =>
              setNewProduct({ ...newProduct, price: e.target.value })
            }
            className="input-field"
            min="0"
            step="0.01"
          />
          <input
            type="number"
            placeholder="Miktar"
            value={newProduct.quantity}
            onChange={(e) =>
              setNewProduct({ ...newProduct, quantity: e.target.value })
            }
            className="input-field"
            min="1"
          />
          <button onClick={handleAddProduct} className="add-btn">
            Ekle
          </button>
        </div>
      </div>

      {/* Sepet Özeti */}
      <div className="cart-summary">
        <div className="summary-item">
          <strong>Toplam Ürün:</strong> {cart.length} çeşit
        </div>
        <div className="summary-item">
          <strong>Toplam Adet:</strong> {totalItems} adet
        </div>
        <div className="summary-item total-price">
          <strong>Toplam Fiyat:</strong> {totalPrice.toFixed(2)} ₺
        </div>
      </div>

      {/* Sepet Listesi */}
      <div className="cart-list">
        <h3>Sepetim ({cart.length} ürün)</h3>
        {cart.length === 0 ? (
          <div className="empty-cart">
            <p>Sepetiniz boş</p>
            <p>Yukarıdan ürün ekleyebilirsiniz</p>
          </div>
        ) : (
          <div className="product-list">
            {cart.map((product) => (
              <div key={product.id} className="product-item">
                <div className="product-info">
                  <h4>{product.name}</h4>
                  <p className="product-price">
                    {product.price.toFixed(2)} ₺ / adet
                  </p>
                </div>
                <div className="product-controls">
                  <div className="quantity-controls">
                    <button
                      onClick={() => handleDecreaseQuantity(product.id)}
                      className="qty-btn"
                    >
                      -
                    </button>
                    <span className="quantity">{product.quantity}</span>
                    <button
                      onClick={() => handleIncreaseQuantity(product.id)}
                      className="qty-btn"
                    >
                      +
                    </button>
                  </div>
                  <div className="product-total">
                    {(product.price * product.quantity).toFixed(2)} ₺
                  </div>
                  <button
                    onClick={() => handleRemoveProduct(product.id)}
                    className="remove-btn"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

