
const mysql = require("mysql2/promise");

const connexion = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "chalengeland",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = connexion;
