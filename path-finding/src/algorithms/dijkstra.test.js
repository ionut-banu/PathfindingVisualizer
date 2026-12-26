import { dijkstra } from './dijkstra';
import { getNodesInShortestPath } from '../util/util';

// Each number is the cost of entering that cell; null is a wall.
function createGrid(costs) {
  return costs.map((row, r) =>
    row.map((cost, c) => ({
      row: r,
      col: c,
      cost: cost === null ? 0 : cost,
      isWall: cost === null,
      isVisited: false,
      distance: Infinity,
      previousNode: null,
    }))
  );
}

function findRoute(grid, start, finish) {
  dijkstra(grid, start, finish);
  return getNodesInShortestPath(finish).map(({ row, col }) => [row, col]);
}

test('takes the cheapest route when a direct one costs more', () => {
  const grid = createGrid([
    [1, 9, 1],
    [1, 9, 1],
    [1, 1, 1],
  ]);

  expect(findRoute(grid, grid[0][0], grid[0][2])).toEqual([
    [0, 0],
    [1, 0],
    [2, 0],
    [2, 1],
    [2, 2],
    [1, 2],
    [0, 2],
  ]);
  expect(grid[0][2].distance).toBe(6);
});

test('keeps the cheaper route when a dearer one reaches the finish later', () => {
  const grid = createGrid([
    [1, 1],
    [3, 5],
  ]);

  expect(findRoute(grid, grid[0][0], grid[1][1])).toEqual([
    [0, 0],
    [0, 1],
    [1, 1],
  ]);
  expect(grid[1][1].distance).toBe(6);
});

test('finds the fewest steps around a wall when no costs are set', () => {
  const grid = createGrid([
    [0, null, 0],
    [0, null, 0],
    [0, 0, 0],
  ]);

  expect(findRoute(grid, grid[0][0], grid[0][2])).toHaveLength(7);
});
