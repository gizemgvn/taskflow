const express = require('express');
const router = express.Router();

const {
    listTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask
} = require('../controllers/taskController');

// Tüm görevleri listeleme
router.get('/', listTasks);

// ID ile görev görüntüleme
router.get('/:id', getTask);

// Yeni görev ekleme
router.post('/', createTask);

// Görev güncelleme
router.put('/:id', updateTask);

// Görev silme
router.delete('/:id', deleteTask);

module.exports = router;