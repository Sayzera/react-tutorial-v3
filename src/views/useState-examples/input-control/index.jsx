import { useState } from "react";
import "./style.css";

/**
 * INPUT CONTROL (INPUT KONTROLÜ) UYGULAMASI
 * 
 * KAPSAM:
 * - Form input'larında state yönetimi
 * - Controlled component kavramı
 * - onChange event handler ile state güncelleme
 * - Input değerinin state'ten okunması
 * - Çoklu input yönetimi
 * - Real-time değer gösterimi
 * 
 * ÖĞRENİLECEKLER:
 * - Input'un value prop'una state bağlama
 * - onChange ile state güncelleme
 * - event.target.value kullanımı
 * - Controlled vs Uncontrolled component
 * - Form state yönetimi temelleri
 */

export default function InputControl() {
  // Tek bir input için state
  const [name, setName] = useState("");

  // Çoklu input için state (obje kullanarak)
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
  });

  // Name input için handler
  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  // Form data için handler (obje güncelleme)
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData, // Mevcut değerleri koru
      [name]: value, // Sadece değişen alanı güncelle
    });
  };

  // Formu temizle
  const handleClear = () => {
    setName("");
    setFormData({
      email: "",
      phone: "",
    });
  };

  return (
    <div className="input-control-container">
      <h2>Input Kontrolü Uygulaması</h2>

      {/* Tek Input Örneği */}
      <div className="input-section">
        <h3>Tek Input Kontrolü</h3>
        <label htmlFor="name">İsim:</label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={handleNameChange}
          placeholder="İsminizi girin"
          className="input-field"
        />
        <div className="display-value">
          <strong>Girilen değer:</strong> {name || "(boş)"}
        </div>
        <div className="display-info">
          <p>Karakter sayısı: {name.length}</p>
          <p>Büyük harf: {name.toUpperCase()}</p>
        </div>
      </div>

      {/* Çoklu Input Örneği */}
      <div className="input-section">
        <h3>Çoklu Input Kontrolü</h3>
        <div className="form-group">
          <label htmlFor="email">E-posta:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleFormChange}
            placeholder="ornek@email.com"
            className="input-field"
          />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Telefon:</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleFormChange}
            placeholder="0555 123 45 67"
            className="input-field"
          />
        </div>
        <div className="display-value">
          <strong>Form Verileri:</strong>
          <pre>{JSON.stringify(formData, null, 2)}</pre>
        </div>
      </div>

      <button onClick={handleClear} className="clear-btn">
        Temizle
      </button>
    </div>
  );
}

