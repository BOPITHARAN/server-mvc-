
// app.post("/student", (req, res) => {
//     const { name, age, gender, studentClass, address, phone } = req.body;
//     const sql = `INSERT INTO students(name,age,gender,studentClass,address,phone)VALUES(?,?,?,?,?,?)`;
//     db.query(sql, [name, age, gender, studentClass, address, phone], (err, result) => {
//         if (err) {
//             console.log(err);
//             return res.status(500).send({ error: "Failed to add student" });
//         }
//         res.send({ message: "Student added successfully" });
//     });
// });
// const db = require('../config/db');

const db = require('../config/db');

exports.addStudent = (req, res) => {
    const { Name, Age, Gender, StudentClass, Address, Phone } = req.body;

    // Validation
    if (!Name || !Age || !Gender || !StudentClass || !Address || !Phone) {
        return res.status(400).send({ error: "Missing fields" });
    }

    const sql = `INSERT INTO students 
    (name, age, gender, studentClass, address, phone) 
    VALUES (?, ?, ?, ?, ?, ?)`;

    db.query(sql, [Name, Age, Gender, StudentClass, Address, Phone], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).send({ error: "Database error" });
        }

        res.send({
            message: "Student added successfully",
            studentid: result.insertId
        });
    });
};
// exports.getPrincipal = (req, res) => {
//     db.query('SELECT * FROM principal', (err, result) => {
//         if (err) {
//             console.error(err);
//             return res.status(500).send({ error: 'Database error' });
//         }
//         res.json(result);
//     });
// };

// Get all teachers
// exports.getTeachers = (req, res) => {
//     db.query('SELECT * FROM teachers', (err, result) => {
//         if (err) {
//             console.error(err);
//             return res.status(502).send({ error: 'Database error' });
//         }
//         res.json(result);
//     });
// };

// Get all Student
exports.getStudents = (req, res) => {
    db.query('SELECT * FROM students', (err, result) => {
        if (err) {
            console.error(err);
            return res.status(502).send({ error: 'Database error' });
        }
        res.json(result);
    });
};