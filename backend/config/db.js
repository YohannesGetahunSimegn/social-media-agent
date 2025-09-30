// backend/config/db.js
import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: "localhost",       // or your MySQL host
  user: "root",            // change to your MySQL user
  password: "password",    // change to your MySQL password
  database: "social_ai_db" // change to your DB name
});

export default pool;
