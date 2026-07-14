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

    const name = query.name || '';
    const subject = query.subject || '';
    const score = query.score || '';

    const content = `name: ${name}\nsubject: ${subject}\nscore: ${score}`;

    // Write to hello.htm
    fs.writeFile('hello.htm', content, 'utf8', (err) => {
        if (err) {
            console.error('Error writing file:', err);
            res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Internal Server Error');
            return;
        }

        // Send response to browser
        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(content);
    });
});

const PORT = 3333;
server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}/`);
});
