const express = require('express');
const cors = require('cors');
const { execFile } = require('child_process');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.post('/api/solve', (req, res) => {
    const { grid } = req.body; // Expecting an 81-character string
    
    if (!grid || grid.length !== 81 || !/^[0-9]+$/.test(grid)) {
        return res.status(400).json({ error: 'Invalid grid format. Must be an 81-character string of digits 0-9.' });
    }

    const solverPath = path.join(__dirname, 'solver.exe');
    
    execFile(solverPath, [grid], (error, stdout, stderr) => {
        if (error) {
            console.error("Execution error:", error);
            return res.status(500).json({ error: 'Internal server error while solving' });
        }
        
        const output = stdout.trim();
        if (output === 'UNSOLVABLE') {
            return res.status(400).json({ error: 'Sudoku is unsolvable.' });
        } else if (output === 'ERROR') {
            return res.status(400).json({ error: 'Solver execution error.' });
        }
        
        res.json({ solution: output });
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});
