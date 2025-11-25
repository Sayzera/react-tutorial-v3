import { useState } from "react";
import "./style.css";

/**
 * FORM VALIDATION (FORM DOĞRULAMA) UYGULAMASI
 * 
 * KAPSAM:
 * - Kompleks form state yönetimi
 * - Form validasyonu ve hata yönetimi
 * - Çoklu state koordinasyonu
 * - State'e göre koşullu render ve mesajlar
 * - Form submit işlemi
 * - Hata mesajlarının state ile yönetimi
 * 
 * ÖĞRENİLECEKLER:
 * - Obje state ile form yönetimi
 * - Validasyon mantığı
 * - Hata state yönetimi
 * - Form submit handler
 * - State temizleme
 * - Koşullu hata mesajları
 */

export default function FormValidation() {
  // Form verileri state'i
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    age: "",
  });

  // Hata mesajları state'i
  const [errors, setErrors] = useState({});

  // Form gönderilme durumu
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Input değişiklik handler'ı
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Hata varsa ve kullanıcı düzeltiyorsa hatayı temizle
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  // Validasyon fonksiyonu
  const validateForm = () => {
    const newErrors = {};

    // İsim validasyonu
    if (!formData.name.trim()) {
      newErrors.name = "İsim gereklidir";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "İsim en az 2 karakter olmalıdır";
    }

    // Email validasyonu
    if (!formData.email.trim()) {
      newErrors.email = "E-posta gereklidir";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Geçerli bir e-posta adresi giriniz";
    }

    // Şifre validasyonu
    if (!formData.password) {
      newErrors.password = "Şifre gereklidir";
    } else if (formData.password.length < 6) {
      newErrors.password = "Şifre en az 6 karakter olmalıdır";
    }

    // Şifre tekrar validasyonu
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Şifre tekrarı gereklidir";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Şifreler eşleşmiyor";
    }

    // Yaş validasyonu
    if (!formData.age) {
      newErrors.age = "Yaş gereklidir";
    } else {
      const ageNum = parseInt(formData.age);
      if (isNaN(ageNum) || ageNum < 13 || ageNum > 120) {
        newErrors.age = "Yaş 13 ile 120 arasında olmalıdır";
      }
    }

    return newErrors;
  };

  // Form submit handler'ı
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length === 0) {
      // Form geçerli
      alert("Form başarıyla gönderildi!\n\n" + JSON.stringify(formData, null, 2));
      
      // Formu temizle
      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        age: "",
      });
      setErrors({});
      setIsSubmitted(false);
    } else {
      // Hatalar var
      setErrors(validationErrors);
    }
  };

  // Input için hata class'ı kontrolü
  const getInputClassName = (fieldName) => {
    return `input-field ${errors[fieldName] ? "error" : ""} ${
      formData[fieldName] && !errors[fieldName] ? "success" : ""
    }`;
  };

  return (
    <div className="form-validation-container">
      <h2>Form Doğrulama Uygulaması</h2>

      <form onSubmit={handleSubmit} className="validation-form">
        {/* İsim Alanı */}
        <div className="form-group">
          <label htmlFor="name">
            İsim <span className="required">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={getInputClassName("name")}
            placeholder="İsminizi giriniz"
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
          {formData.name && !errors.name && (
            <span className="success-message">✓ Geçerli</span>
          )}
        </div>

        {/* Email Alanı */}
        <div className="form-group">
          <label htmlFor="email">
            E-posta <span className="required">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={getInputClassName("email")}
            placeholder="ornek@email.com"
          />
          {errors.email && (
            <span className="error-message">{errors.email}</span>
          )}
          {formData.email && !errors.email && (
            <span className="success-message">✓ Geçerli</span>
          )}
        </div>

        {/* Şifre Alanı */}
        <div className="form-group">
          <label htmlFor="password">
            Şifre <span className="required">*</span>
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className={getInputClassName("password")}
            placeholder="En az 6 karakter"
          />
          {errors.password && (
            <span className="error-message">{errors.password}</span>
          )}
          {formData.password && !errors.password && (
            <span className="success-message">✓ Geçerli</span>
          )}
        </div>

        {/* Şifre Tekrar Alanı */}
        <div className="form-group">
          <label htmlFor="confirmPassword">
            Şifre Tekrar <span className="required">*</span>
          </label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            className={getInputClassName("confirmPassword")}
            placeholder="Şifrenizi tekrar giriniz"
          />
          {errors.confirmPassword && (
            <span className="error-message">{errors.confirmPassword}</span>
          )}
          {formData.confirmPassword &&
            !errors.confirmPassword &&
            formData.password === formData.confirmPassword && (
              <span className="success-message">✓ Şifreler eşleşiyor</span>
            )}
        </div>

        {/* Yaş Alanı */}
        <div className="form-group">
          <label htmlFor="age">
            Yaş <span className="required">*</span>
          </label>
          <input
            type="number"
            id="age"
            name="age"
            value={formData.age}
            onChange={handleChange}
            className={getInputClassName("age")}
            placeholder="13-120 arası"
            min="13"
            max="120"
          />
          {errors.age && <span className="error-message">{errors.age}</span>}
          {formData.age && !errors.age && (
            <span className="success-message">✓ Geçerli</span>
          )}
        </div>

        {/* Submit Butonu */}
        <button type="submit" className="submit-btn">
          Formu Gönder
        </button>

        {/* Form Durumu */}
        {isSubmitted && Object.keys(errors).length === 0 && (
          <div className="form-success">
            <p>✓ Form başarıyla gönderildi!</p>
          </div>
        )}
      </form>

      {/* Form Verileri Önizleme (Debug için) */}
      <div className="form-preview">
        <h3>Form Verileri (Önizleme)</h3>
        <pre>{JSON.stringify(formData, null, 2)}</pre>
      </div>
    </div>
  );
}

