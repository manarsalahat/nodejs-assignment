import http from "http";
import fs from "fs";

const PORT = 3000;

const server = http.createServer((req, res) => {

  if (req.url === "/") {

    fs.readFile("index.html", (err, data) => {

      if (err) {
        res.writeHead(500, { "Content-Type": "text/plain" });
        res.end("Error loading HTML file");
        return;
      }

      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(data);
    });

  }

  else if (req.url === "/api") {

    const student = {
      name: "Manar Salahat",
      id: "123456"
    };

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(student));
  }

  else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Page Not Found");
  }

});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});