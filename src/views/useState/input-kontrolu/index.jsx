import React, { useState } from "react";
import "./style.css";

function InputKontrol() {
  const [name, setName] = useState("Sezer");

  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    yas: "",
    // ad 
    // soyad
    // select box ile cinsiyet
    // select box ile şehir 
    // Doğum tarihi
  });


  const handleInputChange = (e) => {
    const value = e.target.value;
    setName(value);
  };



  const handleFormChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    // setFormData(
    //   {
    //     ...formData,
    //     [name]: value
    //   }
    // )

    setFormData((prev) => (
      {
        ...prev,
        [name]: value
      }
    ))



  }

  console.log(formData)

  // null?.map((item) => {
  //   console.log(item)
  // })


  return (
    <div>
      <div className="input-control-container">
        <h2>Input Kontrolü Uygulaması</h2>

        {/* Tek Input Örneği */}
        <div className="input-section">
          <h3>Tek Input Kontrolü</h3>
          <label htmlFor="name">İsim:</label>
          <input
            type="text"
            id="name"
            onChange={handleInputChange}
            placeholder="İsminizi girin"
            className="input-field"
          />
          <div className="display-value">
            <strong>Girilen değer:</strong> {name || "(boş)"}
          </div>
          <div className="display-info">
            <p>Karakter sayısı: {name?.length} </p>
            <p>Büyük harf: {name?.toUpperCase()} </p>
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
              onChange={handleFormChange}
              placeholder="ornek@email.com"
              className="input-field"
            />
          </div>
              <div className="form-group">
            <label htmlFor="yas">Yaş:</label>
            <input
              type="text"
              id="yas"
              onChange={handleFormChange}
              name="yas"
              placeholder="Yaşınızı giriniz"
              className="input-field"
            />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Telefon:</label>
            <input
              type="tel"
              id="phone"
              onChange={handleFormChange}
              name="phone"
              placeholder="0555 123 45 67"
              className="input-field"
            />
          </div>
          <div className="display-value">
            <strong>Form Verileri:
              <pre>
                {JSON.stringify(formData, null, 2)}
              </pre>
            </strong>
          </div>
        </div>

        <button className="clear-btn">Temizle</button>
      </div>
    </div>
  );
}

export { InputKontrol };
