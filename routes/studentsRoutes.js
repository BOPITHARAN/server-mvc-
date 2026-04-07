const express = require('express');
const router = express.Router();
const studentsController = require ('../controllers/studentsController');


router.post('/student',studentsController.addStudent);
router.get('/student',studentsController.getStudents);

module.exports=router;