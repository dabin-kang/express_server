//서버 시작점/ 서버진입점

console.log('서버시작');
const express = require('express');
const path = require('path');
const { pool } = require('./mysql');
const bcrypt = require('bcrypt');

const app = express();
// 포트 번호 , 변수 등록
const port = 8080;


app.use(express.static('docs'));

app.use(express.json()); // json을 읽어들일 수 있음

app.get('/index', (req, res) => {
    console.log(path.join(__dirname, '../docs', 'index.html'))
    res.sendFile(path.join(__dirname, '../docs', 'index.html'));
});

app.get('/', (req, res) => {
    res.json({
        message: '서버에서 응답을 보냄',
        timestamp: new Date().toISOString()
    })
})

app.post('/register', async (req, res) => {
    try {
        const { id, password } = req.body;

        const hashed = await bcrypt.hash(password,10)
        console.log(hashed)

        await pool.query(`insert into users(id,password)values('$${id}','${hashed}'`);

        res.status(201).json({ message:'회원가입 성공' });
    } catch  (err) {
        console.error(err)
    }
})


app.listen(port, () => {
    console.log(`서버시작 : http://localhost:${port}`);
})