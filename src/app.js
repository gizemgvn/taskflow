const express = require('express');
const logger = require('./middleware/logger');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = 4000;

// Middleware
app.use(logger);
app.use(express.json());

// Ana sayfa
app.get('/', (req, res) => {
    res.json({
        message: 'TaskFlow API çalışıyor.'
    });
});

// Görev API adresleri
app.use('/api/tasks', taskRoutes);

// Sunucuyu başlatma
app.listen(PORT, () => {
    console.log(`TaskFlow API: http://localhost:${PORT}`);
});