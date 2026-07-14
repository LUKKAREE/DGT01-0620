const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
    // Avoid handling favicon.ico requests
    if (req.url === '/favicon.ico') {
        res.writeHead(204);
        res.end();
        return;
    }

    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    const query = parsedUrl.query;

    const name = query.name || '';
    const subject = query.subject || '';
    const score = query.score || '';

    // Set header for plain text output to preserve line breaks in browser
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.write('URL => ' + req.url + '\n');
    res.write('pathname => ' + pathname + '\n');
    res.write('name => name: ' + name + '\n');
    res.write('subject => subject: ' + subject + '\n');
    res.write('score => score: ' + score + '\n');
    res.end();
});

const PORT = 3333;
server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}/`);
});
