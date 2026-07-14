const http = require('http');
const url = require('url');
const fs = require('fs');

const server = http.createServer((req, res) => {
    // Avoid handling favicon.ico requests
    if (req.url === '/favicon.ico') {
        res.writeHead(204);
        res.end();
        return;
    }

    const parsedUrl = url.parse(req.url, true);
    const query = parsedUrl.query;

    const file1 = query.file1;
    const file2 = query.file2;

    if (file1 && file2) {
        console.log(`file1 = ${file1}`);
        console.log(`file2 = ${file2}`);

        fs.rename(file1, file2, (err) => {
            if (err) {
                console.error(`Error renaming file: ${err.message}`);
                res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end(`Error: ${err.message}`);
                return;
            }
            console.log('File Renamed!');
            res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('File Renamed Successfully!');
        });
    } else {
        res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Missing file1 or file2 query parameters.');
    }
});

const PORT = 3333;
server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}/`);
});
