const mysql = require('mysql');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'api_desafio'
});

db.connect(err => {
    if (err){
    console.error("Erro ao conectar no mySQL: ", err); return};
    console.log("MySQL conectado!")});

module.exports = db;
