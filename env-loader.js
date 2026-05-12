// Script untuk memuat environment variables dari file .env
// Untuk keamanan API key

async function loadEnv() {
  try {
    const response = await fetch('.env');
    if (!response.ok) {
      console.warn('File .env tidak ditemukan');
      return {};
    }

    const text = await response.text();
    const env = {};

    text.split('\n').forEach(line => {
      const trimmed = line.trim();
      if (trimmed && !trimmed.startsWith('#')) {
        const [key, ...valueParts] = trimmed.split('=');
        if (key && valueParts.length > 0) {
          env[key.trim()] = valueParts.join('=').trim();
        }
      }
    });

    return env;
  } catch (error) {
    console.warn('Error loading .env:', error);
    return {};
  }
}

// Load environment variables
window.ENV = {};
window.ENV_LOADED = loadEnv().then(env => {
  window.ENV = env;
}).catch(error => {
  console.warn('Error memuat .env:', error);
});