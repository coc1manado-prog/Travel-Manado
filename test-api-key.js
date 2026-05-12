// Script test untuk memverifikasi konfigurasi API key
// Jalankan di browser console (F12) untuk testing

function testApiKey() {
  console.log('🧪 Testing API Key Configuration...\n');

  // Load environment
  const envApiKey = window.ENV?.ANTHROPIC_API_KEY;
  console.log('📄 .env ANTHROPIC_API_KEY:', envApiKey ? '✅ Ditemukan' : '❌ Tidak ditemukan');

  // Load config
  const configApiKey = typeof ANTHROPIC_API_KEY !== 'undefined' ? ANTHROPIC_API_KEY : null;
  console.log('⚙️ config.js ANTHROPIC_API_KEY:', configApiKey ? '✅ Ditemukan' : '❌ Tidak ditemukan');

  // Determine which key is used
  const finalApiKey = envApiKey || configApiKey;
  console.log('🎯 API Key yang akan digunakan:', finalApiKey ? '✅ Tersedia' : '❌ Tidak tersedia');

  // Validate format
  if (finalApiKey) {
    const isValidFormat = finalApiKey.startsWith('sk-ant-api03-') && finalApiKey.length > 20;
    console.log('🔍 Format API Key:', isValidFormat ? '✅ Valid' : '❌ Invalid');

    const isPlaceholder = finalApiKey.includes('xxxxxxxxxx');
    console.log('🚨 Status Placeholder:', isPlaceholder ? '❌ Masih placeholder' : '✅ Sudah diganti');
  }

  console.log('\n📋 Ringkasan:');
  if (!finalApiKey) {
    console.log('❌ API key tidak ditemukan. Edit file .env atau config.js');
  } else if (finalApiKey.includes('xxxxxxxxxx')) {
    console.log('❌ API key masih placeholder. Ganti dengan API key sebenarnya');
  } else {
    console.log('✅ API key siap digunakan. Chatbot seharusnya berfungsi!');
  }

  console.log('\n🔗 Untuk mendapatkan API key: https://console.anthropic.com/');
}

// Jalankan test otomatis
testApiKey();

// Export untuk digunakan di console
window.testApiKey = testApiKey;