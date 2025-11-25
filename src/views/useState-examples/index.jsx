import { useState } from "react";
import Counter from "./counter";
import InputControl from "./input-control";
import ToggleSwitch from "./toggle-switch";
import ColorPicker from "./color-picker";
import ShoppingCart from "./shopping-cart";
import FormValidation from "./form-validation";
import "./style.css";

/**
 * useState ÖRNEKLERİ ANA SAYFASI
 * 
 * Bu sayfa tüm useState örneklerini içerir ve
 * aralarında geçiş yapmanızı sağlar.
 */

export default function UseStateExamples() {
  const [activeExample, setActiveExample] = useState("counter");

  const examples = [
    { id: "counter", name: "1. Sayaç", component: Counter },
    { id: "input", name: "2. Input Kontrolü", component: InputControl },
    { id: "toggle", name: "3. Toggle Switch", component: ToggleSwitch },
    { id: "color", name: "4. Renk Seçici", component: ColorPicker },
    { id: "cart", name: "5. Alışveriş Sepeti", component: ShoppingCart },
    { id: "form", name: "6. Form Doğrulama", component: FormValidation },
  ];

  const ActiveComponent = examples.find((ex) => ex.id === activeExample)?.component || Counter;

  return (
    <div className="useState-examples-container">
      <div className="examples-header">
        <h1>React useState Hook Örnekleri</h1>
        <p className="subtitle">
          useState hook'unun farklı kullanım senaryolarını öğrenin
        </p>
      </div>

      <div className="examples-nav">
        {examples.map((example) => (
          <button
            key={example.id}
            onClick={() => setActiveExample(example.id)}
            className={`nav-btn ${activeExample === example.id ? "active" : ""}`}
          >
            {example.name}
          </button>
        ))}
      </div>

      <div className="example-content">
        <ActiveComponent />
      </div>

      <div className="examples-info">
        <h3>Örnekler Hakkında</h3>
        <div className="info-grid">
          <div className="info-card">
            <h4>1. Sayaç</h4>
            <p>Temel useState kullanımı, state güncelleme, artırma/azaltma</p>
          </div>
          <div className="info-card">
            <h4>2. Input Kontrolü</h4>
            <p>Form state yönetimi, controlled component, çoklu input</p>
          </div>
          <div className="info-card">
            <h4>3. Toggle Switch</h4>
            <p>Boolean state, conditional rendering, dinamik stil</p>
          </div>
          <div className="info-card">
            <h4>4. Renk Seçici</h4>
            <p>State ile stil değiştirme, inline style, dinamik görünüm</p>
          </div>
          <div className="info-card">
            <h4>5. Alışveriş Sepeti</h4>
            <p>Array state yönetimi, ekleme/çıkarma, liste manipülasyonu</p>
          </div>
          <div className="info-card">
            <h4>6. Form Doğrulama</h4>
            <p>Kompleks state yönetimi, validasyon, hata yönetimi</p>
          </div>
        </div>
      </div>
    </div>
  );
}

