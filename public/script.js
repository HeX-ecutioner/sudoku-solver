document.addEventListener('DOMContentLoaded', () => {
    const board = document.getElementById('sudoku-board');
    const solveBtn = document.getElementById('solve-btn');
    const clearBtn = document.getElementById('clear-btn');
    const statusMsg = document.getElementById('status-message');
    
    // Create 9x9 grid
    for (let i = 0; i < 81; i++) {
        const input = document.createElement('input');
        input.type = 'number';
        input.min = '1';
        input.max = '9';
        input.className = 'cell';
        input.dataset.index = i;
        
        // Prevent input > 9 or 0
        input.addEventListener('input', (e) => {
            if (e.target.value.length > 1) {
                e.target.value = e.target.value.slice(0, 1);
            }
            if (e.target.value < 1 || e.target.value > 9) {
                e.target.value = '';
            }
            input.classList.remove('solved');
            statusMsg.textContent = '';
        });
        
        board.appendChild(input);
    }

    const getGridString = () => {
        const cells = document.querySelectorAll('.cell');
        let gridStr = '';
        cells.forEach(cell => {
            gridStr += cell.value ? cell.value : '0';
        });
        return gridStr;
    };

    const setGridString = (gridStr, originalStr) => {
        const cells = document.querySelectorAll('.cell');
        cells.forEach((cell, index) => {
            if (originalStr[index] === '0' && gridStr[index] !== '0') {
                cell.value = gridStr[index];
                cell.classList.add('solved');
            }
        });
    };

    solveBtn.addEventListener('click', async () => {
        const gridStr = getGridString();
        
        // Check if completely empty
        if (gridStr === '0'.repeat(81)) {
            statusMsg.textContent = 'Please enter some numbers first.';
            statusMsg.className = 'status error';
            return;
        }

        solveBtn.disabled = true;
        solveBtn.textContent = 'Solving...';
        statusMsg.textContent = '';
        statusMsg.className = 'status';

        try {
            const response = await fetch('/api/solve', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ grid: gridStr })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to solve puzzle');
            }

            setGridString(data.solution, gridStr);
            statusMsg.textContent = 'Solved successfully!';
            statusMsg.className = 'status success';
        } catch (error) {
            statusMsg.textContent = error.message;
            statusMsg.className = 'status error';
        } finally {
            solveBtn.disabled = false;
            solveBtn.textContent = 'Solve';
        }
    });

    clearBtn.addEventListener('click', () => {
        const cells = document.querySelectorAll('.cell');
        cells.forEach(cell => {
            cell.value = '';
            cell.classList.remove('solved');
        });
        statusMsg.textContent = '';
        statusMsg.className = 'status';
    });
});
