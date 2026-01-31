function startGame() {
    document.getElementById("welcome").classList.add("hidden");
    document.getElementById("game").classList.remove("hidden");
}

function goBack() {
    document.getElementById("game").classList.add("hidden");
    document.getElementById("welcome").classList.remove("hidden");
}

document.addEventListener("input", function (e) {
    if (e.target.tagName === "INPUT") {
        const value = e.target.value;
        if (!/^[1-9]?$/.test(value)) {
            e.target.value = "";
        }
    }
});


const tableBody = document.querySelector("#sudoku-table tbody");

for (let row = 0; row < 9; row++) {
    const tr = document.createElement("tr");
    for (let col = 0; col < 9; col++) {
        const td = document.createElement("td");
        const input = document.createElement("input");
        input.type = "text";
        input.maxLength = 1;
        td.appendChild(input);
        tr.appendChild(td);
    }
    tableBody.appendChild(tr);
}


function clearBoard() {
    document.querySelectorAll("#sudoku-table input").forEach(input => input.value = "");
}


function checkRow(grid, row, num) {
    for (let col = 0; col < 9; col++) if (grid[row][col] === num) return false;
    return true;
}

function checkCol(grid, col, num) {
    for (let row = 0; row < 9; row++) if (grid[row][col] === num) return false;
    return true;
}

function checkBox(grid, row, col, num) {
    const startRow = Math.floor(row / 3) * 3;
    const startCol = Math.floor(col / 3) * 3;
    for (let i = startRow; i < startRow + 3; i++)
        for (let j = startCol; j < startCol + 3; j++)
            if (grid[i][j] === num) return false;
    return true;
}

function isSafe(grid, row, col, num) {
    return checkRow(grid, row, num) && checkCol(grid, col, num) && checkBox(grid, row, col, num);
}

function solveSudoku(grid) {
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            if (grid[row][col] === 0) {
                for (let num = 1; num <= 9; num++) {
                    if (isSafe(grid, row, col, num)) {
                        grid[row][col] = num;
                        if (solveSudoku(grid)) return true;
                        grid[row][col] = 0; // backtrack
                    }
                }
                return false;
            }
        }
    }
    return true;
}


function readGrid() {
    const grid = [];
    document.querySelectorAll("#sudoku-table tr").forEach(tr => {
        const row = [];
        tr.querySelectorAll("input").forEach(input => {
            row.push(input.value === "" ? 0 : Number(input.value));
        });
        grid.push(row);
    });
    return grid;
}


function updateBoard(grid) {
    const rows = document.querySelectorAll("#sudoku-table tr");
    rows.forEach((tr, i) => {
        tr.querySelectorAll("input").forEach((input, j) => {
            input.value = grid[i][j] === 0 ? "" : grid[i][j];
        });
    });
}
function solveButtonClick() {
    const grid = readGrid();

    
    if (!isValidInitialGrid(grid)) {
        alert("Invalid Sudoku input!\nDuplicate numbers detected.\nPlease correct the input and try again.");
        return;
    }

    if (solveSudoku(grid)) {
        updateBoard(grid);
    } else {
        alert("No solution exists for this Sudoku.");
    }
}



document.querySelector("#game button:nth-of-type(1)").addEventListener("click", solveButtonClick);
document.querySelector("#game button:nth-of-type(2)").addEventListener("click", clearBoard);

function isValidInitialGrid(grid) {
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            const num = grid[row][col];

            if (num !== 0) {
                grid[row][col] = 0; 

                if (!isSafe(grid, row, col, num)) {
                    grid[row][col] = num;
                    return false;
                }

                grid[row][col] = num;
            }
        }
    }
    return true;
}
