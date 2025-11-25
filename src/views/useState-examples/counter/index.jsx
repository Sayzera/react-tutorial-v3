import { useState } from "react";
import "./style.css";

/**
 * COUNTER (SAYAÇ) UYGULAMASI
 * 
 * KAPSAM:
 * - useState hook'unun temel kullanımı
 * - State'in nasıl tanımlandığı ve güncellendiği
 * - setState fonksiyonunun kullanımı
 * - State değiştiğinde component'in yeniden render edilmesi
 * - Artırma ve azaltma işlemleri
 * 
 * ÖĞRENİLECEKLER:
 * - useState import edilmesi
 * - useState(initialValue) ile state tanımlama
 * - [state, setState] destructuring yapısı
 * - setState ile state güncelleme
 * - State'in component içinde kullanımı
 */

export default function Counter() {
  // useState hook'u ile count state'ini tanımlıyoruz
  // İlk değer olarak 0 veriyoruz
  const [count, setCount] = useState(0);

  // Artırma fonksiyonu
  const handleIncrement = () => {
    setCount(count + 1); // Mevcut değere 1 ekle
  };

  // Azaltma fonksiyonu
  const handleDecrement = () => {
    setCount(count - 1); // Mevcut değerden 1 çıkar
  };

  // Sıfırlama fonksiyonu
  const handleReset = () => {
    setCount(0); // Değeri 0'a eşitle
  };

  return (
    <div className="counter-container">
      <h2>Sayaç Uygulaması</h2>
      <div className="counter-display">
        <span className="count-value">{count}</span>
      </div>
      <div className="counter-buttons">
        <button onClick={handleDecrement} className="btn btn-decrement">
          -
        </button>
        <button onClick={handleReset} className="btn btn-reset">
          Sıfırla
        </button>
        <button onClick={handleIncrement} className="btn btn-increment">
          +
        </button>
      </div>
      <div className="counter-info">
        <p>Mevcut değer: {count}</p>
        <p>Değer tipi: {typeof count}</p>
      </div>
    </div>
  );
}

