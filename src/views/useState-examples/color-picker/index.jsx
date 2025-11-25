import { useState } from "react";
import "./style.css";

/**
 * COLOR PICKER (RENK SEÇİCİ) UYGULAMASI
 * 
 * KAPSAM:
 * - State ile dinamik stil değiştirme
 * - Inline style kullanımı
 * - Renk seçimi ve uygulama
 * - State'e göre görsel geri bildirim
 * - Çoklu renk state yönetimi
 * 
 * ÖĞRENİLECEKLER:
 * - State ile style prop kullanımı
 * - Inline style objesi oluşturma
 * - Renk değerlerinin state'te tutulması
 * - Dinamik className ve style birleşimi
 * - Kullanıcı etkileşimi ile görsel değişim
 */

export default function ColorPicker() {
  // Tek renk state'i
  const [backgroundColor, setBackgroundColor] = useState("#ffffff");
  const [textColor, setTextColor] = useState("#000000");

  // Önceden tanımlı renkler
  const predefinedColors = [
    { name: "Kırmızı", value: "#f44336" },
    { name: "Mavi", value: "#2196f3" },
    { name: "Yeşil", value: "#4caf50" },
    { name: "Sarı", value: "#ffeb3b" },
    { name: "Mor", value: "#9c27b0" },
    { name: "Turuncu", value: "#ff9800" },
  ];

  // Arka plan rengini değiştir
  const handleBackgroundColorChange = (color) => {
    setBackgroundColor(color);
  };

  // Metin rengini değiştir
  const handleTextColorChange = (color) => {
    setTextColor(color);
  };

  // Rastgele renk seç
  const handleRandomColor = () => {
    const randomBg = "#" + Math.floor(Math.random() * 16777215).toString(16);
    const randomText = "#" + Math.floor(Math.random() * 16777215).toString(16);
    setBackgroundColor(randomBg);
    setTextColor(randomText);
  };

  // Dinamik stil objesi
  const dynamicStyle = {
    backgroundColor: backgroundColor,
    color: textColor,
    padding: "2rem",
    borderRadius: "12px",
    transition: "all 0.3s ease",
    border: "3px solid",
    borderColor: backgroundColor,
  };

  return (
    <div className="color-picker-container">
      <h2>Renk Seçici Uygulaması</h2>

      {/* Renk Önizleme Alanı */}
      <div className="preview-section">
        <div style={dynamicStyle} className="preview-box">
          <h3>Önizleme Kutusu</h3>
          <p>Bu kutu seçtiğiniz renklere göre değişiyor!</p>
          <p>Arka Plan: {backgroundColor}</p>
          <p>Metin Rengi: {textColor}</p>
        </div>
      </div>

      {/* Arka Plan Rengi Seçimi */}
      <div className="color-section">
        <h3>Arka Plan Rengi</h3>
        <div className="color-input-group">
          <label htmlFor="bg-color">Renk Seç:</label>
          <input
            type="color"
            id="bg-color"
            value={backgroundColor}
            onChange={(e) => handleBackgroundColorChange(e.target.value)}
            className="color-input"
          />
          <input
            type="text"
            value={backgroundColor}
            onChange={(e) => handleBackgroundColorChange(e.target.value)}
            placeholder="#ffffff"
            className="color-text-input"
          />
        </div>
        <div className="color-buttons">
          {predefinedColors.map((color) => (
            <button
              key={color.value}
              onClick={() => handleBackgroundColorChange(color.value)}
              className="color-btn"
              style={{ backgroundColor: color.value }}
              title={color.name}
            >
              {color.name}
            </button>
          ))}
        </div>
      </div>

      {/* Metin Rengi Seçimi */}
      <div className="color-section">
        <h3>Metin Rengi</h3>
        <div className="color-input-group">
          <label htmlFor="text-color">Renk Seç:</label>
          <input
            type="color"
            id="text-color"
            value={textColor}
            onChange={(e) => handleTextColorChange(e.target.value)}
            className="color-input"
          />
          <input
            type="text"
            value={textColor}
            onChange={(e) => handleTextColorChange(e.target.value)}
            placeholder="#000000"
            className="color-text-input"
          />
        </div>
        <div className="color-buttons">
          {predefinedColors.map((color) => (
            <button
              key={color.value}
              onClick={() => handleTextColorChange(color.value)}
              className="color-btn"
              style={{ backgroundColor: color.value }}
              title={color.name}
            >
              {color.name}
            </button>
          ))}
        </div>
      </div>

      {/* Rastgele Renk Butonu */}
      <div className="random-section">
        <button onClick={handleRandomColor} className="random-btn">
          🎲 Rastgele Renkler
        </button>
      </div>
    </div>
  );
}

