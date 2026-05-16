#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define N 9

// Function to print the grid as an 81-char string
void printGrid(int grid[N][N]) {
    for (int row = 0; row < N; row++) {
        for (int col = 0; col < N; col++) {
            printf("%d", grid[row][col]);
        }
    }
    printf("\n");
}

// Check if it's safe to place num at grid[row][col]
int isSafe(int grid[N][N], int row, int col, int num) {
    // Check row
    for (int x = 0; x < N; x++) {
        if (grid[row][x] == num) {
            return 0;
        }
    }
    // Check col
    for (int x = 0; x < N; x++) {
        if (grid[x][col] == num) {
            return 0;
        }
    }
    // Check 3x3 box
    int startRow = row - row % 3, startCol = col - col % 3;
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            if (grid[i + startRow][j + startCol] == num) {
                return 0;
            }
        }
    }
    return 1;
}

// Solve Sudoku using Backtracking
int solveSudoku(int grid[N][N], int row, int col) {
    if (row == N - 1 && col == N) {
        return 1;
    }
    if (col == N) {
        row++;
        col = 0;
    }
    if (grid[row][col] != 0) {
        return solveSudoku(grid, row, col + 1);
    }
    for (int num = 1; num <= 9; num++) {
        if (isSafe(grid, row, col, num)) {
            grid[row][col] = num;
            if (solveSudoku(grid, row, col + 1)) {
                return 1;
            }
        }
        grid[row][col] = 0;
    }
    return 0;
}

int main(int argc, char *argv[]) {
    if (argc != 2 || strlen(argv[1]) != 81) {
        printf("ERROR\n");
        return 1;
    }

    int grid[N][N];
    char *input = argv[1];

    for (int i = 0; i < 81; i++) {
        if (input[i] >= '1' && input[i] <= '9') {
            grid[i / N][i % N] = input[i] - '0';
        } else {
            grid[i / N][i % N] = 0;
        }
    }

    if (solveSudoku(grid, 0, 0)) {
        printGrid(grid);
    } else {
        printf("UNSOLVABLE\n");
    }

    return 0;
}
