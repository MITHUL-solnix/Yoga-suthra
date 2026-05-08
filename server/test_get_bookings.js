import http from 'http';

const options = {
    hostname: 'localhost',
    port: 4242,
    path: '/api/bookings',
    method: 'GET',
};

const req = http.request(options, (res) => {
    console.log(`STATUS: ${res.statusCode}`);
    res.setEncoding('utf8');
    let data = '';
    res.on('data', (chunk) => {
        data += chunk;
    });
    res.on('end', () => {
        console.log('BODY:', data);
        try {
            const parsed = JSON.parse(data);
            if (Array.isArray(parsed)) {
                console.log(`✅ Success! Fetched ${parsed.length} bookings.`);
            } else {
                console.log('❌ Error: Response is not an array.');
            }
        } catch (e) {
            console.log('❌ Error parsing JSON. Server might not be updated.');
        }
    });
});

req.on('error', (e) => {
    console.error(`problem with request: ${e.message}`);
});

req.end();
