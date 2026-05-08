import fetch from 'node-fetch';

async function testEndpoint() {
    try {
        console.log("Testing POST http://localhost:4242/api/bookings ...");
        const response = await fetch('http://localhost:4242/api/bookings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({}) // Empty body should trigger 400, not 404
        });

        console.log("Status:", response.status);
        console.log("Status Text:", response.statusText);

        const text = await response.text();
        console.log("Response Body:", text);

        if (response.status === 404) {
            console.error("❌ Endpoint not found! The server might not be restarted.");
        } else if (response.status === 400) {
            console.log("✅ Endpoint exists (returned 400 as expected for empty body).");
        } else if (response.status === 200 || response.status === 201) {
            console.log("✅ Endpoint exists and worked unexpectedly.");
        } else {
            console.log("⚠️ Unexpected status.");
        }

    } catch (error) {
        console.error("❌ Request failed:", error);
    }
}

testEndpoint();
