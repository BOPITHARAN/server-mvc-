const mysql = require("mysql2");
require('dotenv').config()

const db = mysql.createConnection({
    host: process.env.DatabaseHost || "localhost",
    user: process.env.DatabaseUser || "root",
    password: process.env.DatabasePassword || "",
    database: process.env.DatabaseName || "school",
  
});
db.connect(err => {
    if (err) throw err;
    console.log("Mysql Connected...");
});
module.exports = db;