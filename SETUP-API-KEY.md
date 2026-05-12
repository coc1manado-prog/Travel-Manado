# 🚀 Panduan Setup API Key Chatbot NARA

## Langkah 1: Dapatkan API Key Anthropic

1. **Buka Anthropic Console**: https://console.anthropic.com/
2. **Daftar/Login** dengan akun Google/GitHub/Email
3. **Buat API Key**:
   - Klik "API Keys" di sidebar
   - Klik "Create API Key"
   - Beri nama (contoh: "Jelajah Sulut Chatbot")
   - Copy API key yang dihasilkan

## Langkah 2: Konfigurasi API Key

### Opsi A: Menggunakan File .env (Direkomendasikan)

1. **Edit file `.env`**:
   ```
   ANTHROPIC_API_KEY=sk-ant-api03-YourActualApiKeyHere
   ```

2. **Ganti placeholder** `sk-ant-api03-xxxxxxxxxxxxxx` dengan API key Anda yang sebenarnya

### Opsi B: Menggunakan File config.js

1. **Edit file `config.js`**:
   ```javascript
   const ANTHROPIC_API_KEY = 'sk-ant-api03-YourActualApiKeyHere';
   ```

## Langkah 3: Verifikasi Setup

1. **Buka website**: Double-click `jelajah-sulut.html`
2. **Klik chatbot** (ikon 🧭 di kanan bawah)
3. **Kirim pesan** - jika berfungsi, Anda akan mendapat respons dari NARA

## 🔒 Keamanan

- ✅ **JANGAN commit** file `.env` atau `config.js` ke GitHub
- ✅ File `.gitignore` sudah dikonfigurasi untuk melindungi file sensitif
- ✅ API key hanya digunakan di browser lokal Anda

## 🆘 Troubleshooting

### Jika chatbot tidak merespons:
1. **Periksa Console Browser** (F12 → Console)
2. **Cek API Key** - pastikan format benar (`sk-ant-api03-...`)
3. **Cek Credit** - kunjungi dashboard Anthropic
4. **Cek Koneksi Internet**

### Jika error "API key belum dikonfigurasi":
- Pastikan API key di file `.env` atau `config.js` sudah diganti
- Refresh halaman browser

## 💰 Credit Anthropic

- **Free Tier**: $5 credit untuk testing
- **Paid**: $4.8 per 1K tokens (Claude 3.5 Sonnet)
- **Monitoring**: Cek usage di dashboard Anthropic

## 📞 Bantuan

Jika masih ada masalah, periksa:
- Dokumentasi Anthropic: https://docs.anthropic.com/
- Status API: https://status.anthropic.com/

---

**Website siap digunakan!** 🎉