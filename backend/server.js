const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
app.use(cors());
app.use(express.json());

// ПОДКЛЮЧЕНИЕ К MYSQL (Замени 'ТВОЙ_ПАРОЛЬ' на свой пароль)
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '123456', 
    database: 'flower_db'
});

db.connect((err) => {
    if (err) {
        console.error('Ошибка MySQL: ' + err.message);
        return;
    }
    console.log('Ура! База данных полностью подключена.');
});

// 1. РЕГИСТРАЦИЯ
app.post('/register', (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: 'Заполните все поля' });
    const sql = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
    db.query(sql, [name, email, password], (err, result) => {
        if (err) {
            if (err.code === 'ER_DUP_ENTRY') return res.status(400).json({ error: 'Email уже занят' });
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ message: 'Регистрация успешна!' });
    });
});

// 2. ВХОД
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const sql = 'SELECT * FROM users WHERE email = ?';
    db.query(sql, [email], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0 || results[0].password !== password) {
            return res.status(400).json({ error: 'Неверный email или пароль' });
        }
        const user = results[0];
        res.status(200).json({ user: { id: user.id, name: user.name, email: user.email } });
    });
});

// 3. ПОЛУЧЕНИЕ ВСЕХ ЦВЕТОВ
app.get('/flowers', (req, res) => {
    db.query('SELECT * FROM flowers', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(results);
    });
});

// 4. КАЛЕНДАРЬ: СОХРАНИТЬ ДЕЙСТВИЕ (полив, опрыскивание, удобрение)
app.post('/care-log', (req, res) => {
    const { user_id, flower_id, action_date, action_type } = req.body;
    const sql = 'INSERT INTO care_log (user_id, flower_id, action_date, action_type) VALUES (?, ?, ?, ?)';
    db.query(sql, [user_id, flower_id, action_date, action_type], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: 'Действие сохранено!' });
    });
});

// 5. КАЛЕНДАРЬ: ПОЛУЧИТЬ ВСЕ ЗАПИСИ ПОЛЬЗОВАТЕЛЯ
app.get('/care-log/:userId', (req, res) => {
    const sql = 'SELECT * FROM care_log WHERE user_id = ?';
    db.query(sql, [req.params.userId], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(results);
    });
});

// 6. ИЗБРАННОЕ: ДОБАВИТЬ В ЛАЙКНУТЫЕ
app.post('/favorites', (req, res) => {
    const { user_id, flower_id } = req.body;
    const sql = 'INSERT INTO favorites (user_id, flower_id) VALUES (?, ?)';
    db.query(sql, [user_id, flower_id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: 'Добавлено в избранное!' });
    });
});

// 7. ИЗБРАННОЕ: УДАЛИТЬ ИЗ ЛАЙКНУТЫХ
app.delete('/favorites', (req, res) => {
    const { user_id, flower_id } = req.body;
    const sql = 'DELETE FROM favorites WHERE user_id = ? AND flower_id = ?';
    db.query(sql, [user_id, flower_id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: 'Удалено из избранного!' });
    });
});

// 8. ИЗБРАННОЕ: ПОЛУЧИТЬ ID ЛАЙКНУТЫХ ЦВЕТОВ ПОЛЬЗОВАТЕЛЯ
app.get('/favorites/:userId', (req, res) => {
    const sql = 'SELECT flower_id FROM favorites WHERE user_id = ?';
    db.query(sql, [req.params.userId], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        const flowerIds = results.map(row => row.flower_id);
        res.status(200).json(flowerIds); // Отдаем просто массив айдишников [1, 3]
    });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Сервер запущен на порту ${PORT}`));
