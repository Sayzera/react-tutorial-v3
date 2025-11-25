import { useState } from "react";
import "./style.css";

/**
 * TOGGLE SWITCH (AÇ/KAPA) UYGULAMASI
 * 
 * KAPSAM:
 * - Boolean state yönetimi
 * - Toggle (aç/kapa) işlemleri
 * - Conditional rendering ile state'e göre görünüm değiştirme
 * - State'e göre stil değiştirme
 * - Checkbox ve button ile toggle işlemleri
 * 
 * ÖĞRENİLECEKLER:
 * - Boolean state kullanımı
 * - ! operatörü ile toggle işlemi
 * - State'e göre koşullu render
 * - State'e göre dinamik className
 * - Checkbox'un checked prop'u ile state bağlama
 */

export default function ToggleSwitch() {
  // Boolean state - açık/kapalı durumu
  const [isOn, setIsOn] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showContent, setShowContent] = useState(true);

  // Toggle fonksiyonu - mevcut değerin tersini al
  const toggleSwitch = () => {
    setIsOn(!isOn);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const toggleContent = () => {
    setShowContent(!showContent);
  };

  return (
    <div className={`toggle-container ${isDarkMode ? "dark-mode" : ""}`}>
      <h2>Toggle Switch Uygulaması</h2>

      {/* Örnek 1: Basit Toggle */}
      <div className="toggle-section">
        <h3>Örnek 1: Basit Aç/Kapa</h3>
        <div className="toggle-wrapper">
          <button onClick={toggleSwitch} className={`toggle-btn ${isOn ? "on" : "off"}`}>
            {isOn ? "AÇIK" : "KAPALI"}
          </button>
          <p className="status-text">
            Durum: <span className={isOn ? "status-on" : "status-off"}>{isOn ? "Açık" : "Kapalı"}</span>
          </p>
        </div>
      </div>

      {/* Örnek 2: Checkbox ile Toggle */}
      <div className="toggle-section">
        <h3>Örnek 2: Checkbox Toggle</h3>
        <div className="toggle-wrapper">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={isDarkMode}
              onChange={toggleDarkMode}
              className="checkbox-input"
            />
            <span className="checkbox-text">Karanlık Mod</span>
          </label>
          <p className="status-text">
            {isDarkMode ? "🌙 Karanlık mod aktif" : "☀️ Aydınlık mod aktif"}
          </p>
        </div>
      </div>

      {/* Örnek 3: Conditional Rendering */}
      <div className="toggle-section">
        <h3>Örnek 3: Koşullu Görünüm</h3>
        <button onClick={toggleContent} className="toggle-content-btn">
          {showContent ? "İçeriği Gizle" : "İçeriği Göster"}
        </button>
        {showContent && (
          <div className="content-box">
            <p>Bu içerik sadece showContent true olduğunda görünür!</p>
            <p>useState ile conditional rendering örneği.</p>
          </div>
        )}
        {!showContent && (
          <div className="content-box empty">
            <p>İçerik gizlendi...</p>
          </div>
        )}
      </div>

      {/* Örnek 4: Dinamik Stil */}
      <div className="toggle-section">
        <h3>Örnek 4: Dinamik Stil Değişimi</h3>
        <div className={`dynamic-box ${isOn ? "active" : "inactive"}`}>
          <p>Bu kutu duruma göre renk değiştiriyor</p>
          <p>Durum: {isOn ? "Aktif" : "Pasif"}</p>
        </div>
      </div>
    </div>
  );
}

