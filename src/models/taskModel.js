const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/tasks.json');

// Görevleri JSON dosyasından okuma
function getTasks() {
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
}

// Görevleri JSON dosyasına kaydetme
function saveTasks(tasks) {
    fs.writeFileSync(
        filePath,
        JSON.stringify(tasks, null, 2),
        'utf8'
    );
}

module.exports = {
    getTasks,
    saveTasks
};