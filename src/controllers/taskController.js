const { getTasks, saveTasks } = require('../models/taskModel');
const { randomUUID } = require('crypto');

const validPriorities = ['low', 'medium', 'high'];
const validStatuses = ['pending', 'in-progress', 'completed'];

// Tüm görevleri listeleme
function listTasks(req, res) {
    const tasks = getTasks();
    res.status(200).json(tasks);
}

// ID ile görev görüntüleme
function getTask(req, res) {
    const tasks = getTasks();
    const task = tasks.find(t => t.id === req.params.id);

    if (!task) {
        return res.status(404).json({
            message: 'Görev bulunamadı.'
        });
    }

    res.status(200).json(task);
}

// Yeni görev oluşturma
function createTask(req, res) {
    const {
        title,
        description = '',
        project = '',
        assignee = '',
        priority = 'medium',
        status = 'pending'
    } = req.body || {};

    if (typeof title !== 'string' || !title.trim()) {
        return res.status(400).json({
            message: 'Görev başlığı zorunludur.'
        });
    }

    if (![description, project, assignee].every(
        value => typeof value === 'string'
    )) {
        return res.status(400).json({
            message: 'Metin alanları geçersiz.'
        });
    }

    if (!validPriorities.includes(priority)) {
        return res.status(400).json({
            message: 'Geçersiz öncelik değeri.'
        });
    }

    if (!validStatuses.includes(status)) {
        return res.status(400).json({
            message: 'Geçersiz görev durumu.'
        });
    }

    const tasks = getTasks();
    const now = new Date().toISOString();

    const newTask = {
        id: randomUUID(),
        title: title.trim(),
        description,
        project,
        assignee,
        priority,
        status,
        createdAt: now,
        updatedAt: now
    };

    tasks.push(newTask);
    saveTasks(tasks);

    res.status(201).json(newTask);
}

// Görev güncelleme
function updateTask(req, res) {
    const tasks = getTasks();
    const index = tasks.findIndex(t => t.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({
            message: 'Görev bulunamadı.'
        });
    }

    const {
        title,
        description,
        project,
        assignee,
        priority,
        status
    } = req.body || {};

    if (title !== undefined &&
        (typeof title !== 'string' || !title.trim())) {
        return res.status(400).json({
            message: 'Görev başlığı boş olamaz.'
        });
    }

    if (![description, project, assignee].every(
        value => value === undefined || typeof value === 'string'
    )) {
        return res.status(400).json({
            message: 'Metin alanları geçersiz.'
        });
    }

    if (priority !== undefined &&
        !validPriorities.includes(priority)) {
        return res.status(400).json({
            message: 'Geçersiz öncelik değeri.'
        });
    }

    if (status !== undefined &&
        !validStatuses.includes(status)) {
        return res.status(400).json({
            message: 'Geçersiz görev durumu.'
        });
    }

    tasks[index] = {
        ...tasks[index],
        title: title?.trim() ?? tasks[index].title,
        description: description ?? tasks[index].description,
        project: project ?? tasks[index].project,
        assignee: assignee ?? tasks[index].assignee,
        priority: priority ?? tasks[index].priority,
        status: status ?? tasks[index].status,
        updatedAt: new Date().toISOString()
    };

    saveTasks(tasks);

    res.status(200).json(tasks[index]);
}

// Görev silme
function deleteTask(req, res) {
    const tasks = getTasks();
    const index = tasks.findIndex(t => t.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({
            message: 'Görev bulunamadı.'
        });
    }

    tasks.splice(index, 1);
    saveTasks(tasks);

    res.status(200).json({
        message: 'Görev başarıyla silindi.'
    });
}

module.exports = {
    listTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask
};