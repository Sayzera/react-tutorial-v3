import { useState } from "react";
import Counter from "./views/useState-examples/counter";
import InputControl from "./views/useState-examples/input-control";
import ToggleSwitch from "./views/useState-examples/toggle-switch";
import ColorPicker from "./views/useState-examples/color-picker";
import ShoppingCart from "./views/useState-examples/shopping-cart";
import FormValidation from "./views/useState-examples/form-validation";
import "./app.css";

export default function App() {
  const [activeExample, setActiveExample] = useState("home");

  const examples = [
    { id: "counter", name: "1. Sayaç", component: Counter },
    { id: "input", name: "2. Input Kontrolü", component: InputControl },
    { id: "toggle", name: "3. Toggle Switch", component: ToggleSwitch },
    { id: "color", name: "4. Renk Seçici", component: ColorPicker },
    { id: "cart", name: "5. Alışveriş Sepeti", component: ShoppingCart },
    { id: "form", name: "6. Form Doğrulama", component: FormValidation },
  ];

  const ActiveComponent = examples.find((ex) => ex.id === activeExample)?.component;

  return (
    <div className="app-container">
      <nav className="examples-nav">
        <h2>React useState Örnekleri</h2>
        <div className="nav-links">
          <button
            onClick={() => setActiveExample("home")}
            className={`nav-link ${activeExample === "home" ? "active" : ""}`}
          >
            Ana Sayfa
          </button>
          {examples.map((example) => (
            <button
              key={example.id}
              onClick={() => setActiveExample(example.id)}
              className={`nav-link ${activeExample === example.id ? "active" : ""}`}
            >
              {example.name}
            </button>
          ))}
        </div>
      </nav>

      <main className="main-content">
        {activeExample === "home" ? (
          <div className="home-page">
            <h1>React useState Hook Örnekleri</h1>
            <p className="subtitle">
              useState hook'unun farklı kullanım senaryolarını öğrenin
            </p>
            <div className="examples-grid">
              {examples.map((example) => (
                <div
                  key={example.id}
                  className="example-card"
                  onClick={() => setActiveExample(example.id)}
                >
                  <h3>{example.name}</h3>
                  <p>
                    {example.id === "counter" && "Temel useState kullanımı, state güncelleme, artırma/azaltma"}
                    {example.id === "input" && "Form state yönetimi, controlled component, çoklu input"}
                    {example.id === "toggle" && "Boolean state, conditional rendering, dinamik stil"}
                    {example.id === "color" && "State ile stil değiştirme, inline style, dinamik görünüm"}
                    {example.id === "cart" && "Array state yönetimi, ekleme/çıkarma, liste manipülasyonu"}
                    {example.id === "form" && "Kompleks state yönetimi, validasyon, hata yönetimi"}
                  </p>
                  <button className="view-btn">Görüntüle →</button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          ActiveComponent && <ActiveComponent />
        )}
      </main>
    </div>
  );
}
