const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const dbFile = path.join(__dirname, '..', 'data', 'database.sqlite');
const dataDir = path.dirname(dbFile);
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const db = new sqlite3.Database(dbFile, (err) => {
  if (err) {
    console.error('Erreur ouverture DB:', err.message);
    process.exit(1);
  }
  console.log('DB ouverte:', dbFile);
  db.run(
    `CREATE TABLE IF NOT EXISTS plants (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      species TEXT,
      sunlight TEXT,
      watering TEXT
    )`,
    (err) => {
      if (err) {
        console.error('Erreur création table:', err.message);
        process.exit(1);
      }
      console.log('Table plants prête');
      db.close(() => console.log('DB fermée'));
    }
  );
});
