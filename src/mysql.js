const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    database:'my_db',
    password:'123456',
    user:'root'
})

module.exports = { pool }
