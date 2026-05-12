// Test Anthropic API connection
async function testAPI() {
    const apiKey = 'sk-ant-api03-xxxxxxxxxxxxxx'; // Placeholder - ganti dengan API key sebenarnya

    if (apiKey.includes('xxxxxxxxxx')) {
        console.log('❌ API key masih placeholder');
        return;
    }

    try {
        console.log('🔍 Testing Anthropic API...');

        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': apiKey,
                'anthropic-version': '2023-06-01'
            },
            body: JSON.stringify({
                model: 'claude-3-5-sonnet-20241022',
                max_tokens: 50,
                system: 'You are a helpful assistant.',
                messages: [{ role: 'user', content: 'Hello, can you respond?' }]
            })
        });

        if (response.ok) {
            const data = await response.json();
            console.log('✅ API Response:', data);
        } else {
            console.log('❌ API Error:', response.status, await response.text());
        }
    } catch (error) {
        console.log('❌ Network Error:', error.message);
    }
}

// Jalankan test
testAPI();