
const mysql = require("mysql2/promise");

async function initializeDatabase() {
    const db = await mysql.createConnection({
        host: "localhost",
        user: "root",
        password: "root"
    });

    console.log("Connected to MySQL server!");

    await db.query("CREATE DATABASE IF NOT EXISTS student_db");

    await db.changeUser({
        database: "student_db"
    });

    console.log("Student database selected!");

    await db.query(`
        CREATE TABLE IF NOT EXISTS students (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            email VARCHAR(100) NOT NULL,
            course VARCHAR(100) NOT NULL
        )
    `);

    console.log("Students table created successfully!");

    return db;
}

module.exports = initializeDatabase();
