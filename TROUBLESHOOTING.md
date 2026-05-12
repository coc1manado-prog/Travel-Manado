# 🔧 Troubleshooting Chatbot NARA

## Masalah: Chatbot Tidak Bisa Diklik / Tidak Merespons

### ✅ Langkah 1: Buka Halaman Debug
1. Buka browser dan akses: `http://localhost:8080/debug-chatbot.html`
2. Klik tombol test satu per satu untuk diagnosis

### ✅ Langkah 2: Periksa Browser Console
1. Tekan `F12` untuk membuka Developer Tools
2. Klik tab "Console"
3. Lihat apakah ada error merah

### ✅ Langkah 3: Masalah Umum & Solusi

#### ❌ **API Key Belum Dikonfigurasi**
**Gejala:** Chatbot menampilkan "API key belum dikonfigurasi"
**Solusi:**
1. Edit file `.env`:
   ```
   ANTHROPIC_API_KEY=sk-ant-api03-YourActualApiKeyHere
   ```
2. Atau edit `config.js`:
   ```javascript
   const ANTHROPIC_API_KEY = 'sk-ant-api03-YourActualApiKeyHere';
   ```

#### ❌ **API Key Invalid**
**Gejala:** Error "HTTP 401" atau "Invalid API key"
**Solusi:**
1. Pastikan API key dimulai dengan `sk-ant-api03-`
2. Periksa apakah ada spasi atau karakter tambahan
3. Dapatkan API key baru dari https://console.anthropic.com/

#### ❌ **Credit Habis**
**Gejala:** Error "HTTP 429" atau "Insufficient credits"
**Solusi:**
1. Cek dashboard Anthropic untuk credit tersisa
2. Top up credit jika perlu

#### ❌ **CORS Error**
**Gejala:** Error "CORS policy" di console
**Solusi:**
- Jalankan website melalui server HTTP lokal (sudah dilakukan)
- Jangan buka file HTML langsung dengan double-click

#### ❌ **Network Error**
**Gejala:** Error "Failed to fetch" atau timeout
**Solusi:**
1. Periksa koneksi internet
2. Coba lagi beberapa saat
3. Periksa status Anthropic: https://status.anthropic.com/

#### ❌ **Model Tidak Tersedia**
**Gejala:** Error "model not found"
**Solusi:**
- Model sudah diperbarui ke `claude-3-5-sonnet-20241022`
- Jika masih error, coba model lain: `claude-3-haiku-20240307`

### ✅ Langkah 4: Test Manual

#### Test 1: Klik Chatbot Button
1. Buka `http://localhost:8080/jelajah-sulut.html`
2. Klik ikon 🧭 di kanan bawah
3. Apakah chat window terbuka?

#### Test 2: Kirim Pesan
1. Buka chat window
2. Ketik pesan sederhana (contoh: "halo")
3. Klik kirim
4. Apakah ada respons atau error?

#### Test 3: Periksa Console Errors
1. Tekan F12
2. Lihat tab Console
3. Reload halaman
4. Klik chatbot dan kirim pesan
5. Catat error yang muncul

### ✅ Langkah 5: Quick Fix Scripts

#### Fix untuk API Key Placeholder:
```javascript
// Jalankan di browser console untuk test cepat
const apiKey = window.ENV?.ANTHROPIC_API_KEY || ANTHROPIC_API_KEY;
console.log('API Key:', apiKey);
console.log('Is placeholder:', apiKey.includes('xxxxxxxxxx'));
```

#### Fix untuk Model Test:
```javascript
// Test model yang berbeda
async function testModel(modelName) {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': 'YOUR_API_KEY_HERE',
            'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
            model: modelName,
            max_tokens: 10,
            messages: [{ role: 'user', content: 'Test' }]
        })
    });
    console.log(`${modelName}:`, response.status);
}

// Test berbagai model
testModel('claude-3-5-sonnet-20241022');
testModel('claude-3-haiku-20240307');
```

### 📞 Jika Masih Bermasalah

1. **Screenshot error** dari browser console
2. **Cek network tab** di Developer Tools
3. **Test dengan API key baru**
4. **Coba browser berbeda** (Chrome, Firefox, Edge)

### 🚀 Status Server
Server HTTP lokal harus running di port 8080. Jika tidak:
```bash
cd "c:\Users\ps4gr\Downloads\Website Manado Travel"
python -m http.server 8080
```

---

**Ikuti langkah-langkah di atas secara berurutan untuk diagnosis yang sistematis!** 🔍