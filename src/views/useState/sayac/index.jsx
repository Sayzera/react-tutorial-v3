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

function Sayac() {
  // useState hook'u ile count state'ini tanımlıyoruz
  // İlk değer olarak 0 veriyoruz



  return (
    <div className="counter-container">
      <h2>Sayaç Uygulaması</h2>
      <div className="counter-display">
        <span className="count-value">0</span>
      </div>
      <div className="counter-buttons">
        <button  className="btn btn-decrement">
          -
        </button>
        <button  className="btn btn-reset">
          Sıfırla
        </button>
        <button  className="btn btn-increment">
          +
        </button>
      </div>
      <div className="counter-info">
        <p>Mevcut değer: 0</p>
        <p>Değer tipi: {typeof count}</p>
      </div>
    </div>
  );
}

export {
  Sayac
}