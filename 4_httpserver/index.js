const http = require("http");
const fs = require("fs");
const url = require("url");

const myServer = http.createServer((req, res) => {
    if (req.url === "/favicon.ico") return res.end();

    const dateLog = `${Date.now()} : ${req.url} new req received\n`;

    const myUrl = url.parse(req.url, true);
    console.log(myUrl);


    fs.appendFile('log.txt', dateLog, () => {

        switch (myUrl.pathname) {
            case '/': res.end("HomePage");
                break;
            case '/about':
                const userName = myUrl.query.name;

                // http://localhost:8000/about?name=sakshi

                res.end(`hello ${userName}`);
                break;
            default:
                res.end("404 page not found")
        }
    })

});

myServer.listen(8000, () => console.log("server started")
);


