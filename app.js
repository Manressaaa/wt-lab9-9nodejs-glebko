const http = require("http");
const fs = require("fs");

// Читаем файл с данными
const data = fs.readFileSync("./data/products.json", "utf-8");
const products = JSON.parse(data);

// Создаем HTTP-сервер
const server = http.createServer((req, res) => {
    // Если запрос GET и путь /api/products
    if (req.method === "GET" && req.url === "/api/products") {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify(products));
        return;
    }

    // Для всех остальных путей возвращаем 404 и ошибку в JSON
    res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ error: "Маршрут не найден" }));
});

// Настройка порта (Render передает свой порт через process.env.PORT)
const port = process.env.PORT || 3000;

server.listen(port, "0.0.0.0", () => {
    console.log(`Сервер запущен на порту ${port}`);
});