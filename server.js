import app from './app.js';
import db from './database.js';

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`伺服器啟動成功：http://localhost:${PORT}`);
    console.log(`Swagger API 文件：http://localhost:${PORT}/api-docs`);
});