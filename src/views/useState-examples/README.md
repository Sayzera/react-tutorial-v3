# React useState Hook Örnekleri

Bu klasör React'te `useState` hook'unun farklı kullanım senaryolarını gösteren küçük uygulamalar içerir.

## 📚 Örnekler ve Kapsamları

### 1. Counter (Sayaç) - `counter/`
**Kapsam:**
- useState hook'unun temel kullanımı
- State'in nasıl tanımlandığı ve güncellendiği
- setState fonksiyonunun kullanımı
- State değiştiğinde component'in yeniden render edilmesi
- Artırma ve azaltma işlemleri

**Öğrenilecekler:**
- `useState` import edilmesi
- `useState(initialValue)` ile state tanımlama
- `[state, setState]` destructuring yapısı
- `setState` ile state güncelleme
- State'in component içinde kullanımı

---

### 2. Input Control (Input Kontrolü) - `input-control/`
**Kapsam:**
- Form input'larında state yönetimi
- Controlled component kavramı
- onChange event handler ile state güncelleme
- Input değerinin state'ten okunması
- Çoklu input yönetimi
- Real-time değer gösterimi

**Öğrenilecekler:**
- Input'un `value` prop'una state bağlama
- `onChange` ile state güncelleme
- `event.target.value` kullanımı
- Controlled vs Uncontrolled component
- Form state yönetimi temelleri

---

### 3. Toggle Switch (Aç/Kapa) - `toggle-switch/`
**Kapsam:**
- Boolean state yönetimi
- Toggle (aç/kapa) işlemleri
- Conditional rendering ile state'e göre görünüm değiştirme
- State'e göre stil değiştirme
- Checkbox ve button ile toggle işlemleri

**Öğrenilecekler:**
- Boolean state kullanımı
- `!` operatörü ile toggle işlemi
- State'e göre koşullu render
- State'e göre dinamik className
- Checkbox'un `checked` prop'u ile state bağlama

---

### 4. Color Picker (Renk Seçici) - `color-picker/`
**Kapsam:**
- State ile dinamik stil değiştirme
- Inline style kullanımı
- Renk seçimi ve uygulama
- State'e göre görsel geri bildirim
- Çoklu renk state yönetimi

**Öğrenilecekler:**
- State ile `style` prop kullanımı
- Inline style objesi oluşturma
- Renk değerlerinin state'te tutulması
- Dinamik className ve style birleşimi
- Kullanıcı etkileşimi ile görsel değişim

---

### 5. Shopping Cart (Alışveriş Sepeti) - `shopping-cart/`
**Kapsam:**
- Array state yönetimi
- Liste ekleme/çıkarma işlemleri
- Array içinde obje yönetimi
- State güncelleme ile array manipülasyonu
- Filter ve map kullanımı
- Toplam hesaplama

**Öğrenilecekler:**
- `useState` ile array tanımlama
- Array'e eleman ekleme (spread operator)
- Array'den eleman çıkarma (filter)
- Array içindeki elemanları güncelleme
- Array state'i ile hesaplamalar
- Liste render etme

---

### 6. Form Validation (Form Doğrulama) - `form-validation/`
**Kapsam:**
- Kompleks form state yönetimi
- Form validasyonu ve hata yönetimi
- Çoklu state koordinasyonu
- State'e göre koşullu render ve mesajlar
- Form submit işlemi
- Hata mesajlarının state ile yönetimi

**Öğrenilecekler:**
- Obje state ile form yönetimi
- Validasyon mantığı
- Hata state yönetimi
- Form submit handler
- State temizleme
- Koşullu hata mesajları

---

## 🚀 Kullanım

Ana sayfada (`index.jsx`) tüm örnekler arasında geçiş yapabilirsiniz. Her örnek bağımsız olarak çalışır ve kendi stil dosyasına sahiptir.

## 📝 Notlar

- Her örnek dosyasında detaylı yorumlar ve açıklamalar bulunmaktadır
- Örnekler basitten karmaşığa doğru sıralanmıştır
- Her örnek gerçek dünya senaryolarına dayanmaktadır
- Kod içinde Türkçe açıklamalar mevcuttur

