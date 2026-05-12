import sqlite3 from 'sqlite3';
import { resolve } from 'path';

const dbPath = resolve('./database.sqlite');
const sqlite = sqlite3.verbose();

// 預設種子資料：僅包含日期、商品名稱與價格
const seed = [
  ['2023-05-10', '某品牌抽取式衛生紙 (110抽8包)', 159],
  ['2023-11-20', '某品牌抽取式衛生紙 (110抽8包)', 169],
  ['2024-05-15', '某品牌抽取式衛生紙 (110抽8包)', 175],
  ['2024-11-05', '某品牌抽取式衛生紙 (110抽8包)', 185],
  ['2025-05-12', '某品牌抽取式衛生紙 (110抽8包)', 199],
  ['2025-11-25', '某品牌抽取式衛生紙 (110抽8包)', 205],
  ['2026-05-11', '某品牌抽取式衛生紙 (110抽8包)', 215]
];

const db = new sqlite.Database(dbPath, (err) => {
  if (err) {
    console.error('無法連線至 SQLite 資料庫:', err);
    return;
  }

  db.serialize(() => {
    // 建立資料表，已移除 store 欄位
    db.run(
      `CREATE TABLE IF NOT EXISTS prices (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        date TEXT NOT NULL,
        name TEXT NOT NULL,
        price REAL NOT NULL
      )`,
      (err) => {
        if (err) {
          console.error('建立 prices 資料表失敗:', err);
          return;
        }

        // 檢查是否已經有資料，避免重複寫入
        db.get('SELECT COUNT(*) AS count FROM prices', (countErr, row) => {
          if (countErr) {
            console.error('查詢資料表筆數失敗:', countErr);
            return;
          }

          if (row && row.count > 0) {
            return; // 若已經有資料則跳過初始化
          }

          // 寫入預設的種子資料
          const stmt = db.prepare('INSERT INTO prices (date, name, price) VALUES (?, ?, ?)');
          for (const item of seed) {
            stmt.run(item, (insertErr) => {
              if (insertErr) console.error('寫入種子資料失敗:', insertErr);
            });
          }
          stmt.finalize();
          console.log('✅ SQLite 資料庫與種子資料初始化完成 (無 store 欄位版本)');
        });
      }
    );
  });
});

export default db;