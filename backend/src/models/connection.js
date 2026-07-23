//Todos arquivos que Lidam com banco de dados esta dentro desta pasta models
const mysql = require("mysql2/promise"); //Promise para utilizar a versão mais moderna ao mysql2
require('dotenv').config();

const connection = mysql.createPool({
  //Essencial para a aplicação funcionar
  host: process.env.MYSQL_HOST,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DB,
});

module.exports = connection;