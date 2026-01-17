const https = require('https');

const options = {
    hostname: 'dog.ceo',            // domain / IP server tujuan
    port: 443,                      // 80 untuk HTTP, 443 untuk HTTPS
    path: '/api/breeds/list/all',   // domain / IP server tujuan
    method: 'GET'                   // HTTP method
};

const req = https.request(options, (res) => {
    console.log('STATUS:', res.statusCode);
    console.log('HEADERS:', res.headers);

    let data = '';

    res.on('data', (chunk) => {
        data += chunk;
    });

    res.on('end', () => {
        console.log('BODY:', data);

        // parsing JSON
        const json = JSON.parse(data);
        console.log('IMAGE URL:', json.message);
        console.log('STATUS API:', json.status);
    });
});

req.on('error', (err) => {
    console.error('ERROR:', err);
});

req.end();
