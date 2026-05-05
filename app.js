const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.send('OK');
});

app.get('/projects', (req, res) => {
    res.send('Projects');
});

app.get('/projects/new', (req, res) => {
    res.send('New Project');
    
});

app.post('/projects', (req, res) => {
    res.send('Create Project');
});

app.get('/projects/:id', (req, res) => {
    const projectId = req.params.id;
    res.send(`Project ID: ${projectId}`);
});

app.put('/projects/:id', (req, res) => {
    const projectId = req.params.id;
    res.send(`Update Project with ID: ${projectId}`);
});

app.delete('/projects/:id', (req, res) => {
    const projectId = req.params.id;
    res.send(`Delete Project with ID: ${projectId}`);
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

