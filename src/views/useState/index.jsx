import { useState } from "react";
import { Sayac } from "./sayac";
import "./style.css";
import { examples } from "./routes";
function StateComponent() {
  const [activeExample, setActiveExample] = useState("1.Sayaç");

  const handleCurrentComponent = (componentName) => {
    setActiveExample(componentName);
  };

  const ActiveComponent =
    examples.find((example) => example.name == activeExample).component ||
    Sayac;

  return (
    <div className="useState-examples-container">
      <div className="examples-header">
        <p className="subtitle">
          useState hook'unun farklı kullanım senaryolarını öğrenin
        </p>
      </div>

      <div className="examples-nav">
        {examples.map((example) => (
          <button
            key={example.id}
            onClick={() => {
              handleCurrentComponent(example.name);
            }}
            className={`nav-btn ${
              activeExample === example.name ? "active" : ""
            }`}
          >
            {example.name}
          </button>
        ))}
      </div>

      <div className="example-content">
        <ActiveComponent />
      </div>
    </div>
  );
}

export default StateComponent;
