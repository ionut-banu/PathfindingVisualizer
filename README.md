# Pathfinding Visualizer

Watch BFS, DFS and Dijkstra search a grid, one cell at a time. **[Try it live](https://ionut-path-finding.firebaseapp.com/)**

![BFS exploring outwards from the green start cell and finding a route around a wall to the red finish cell](docs/bfs.png)

Blue cells have been visited, black cells are walls, and yellow is the route found from start (green) to finish (red).

## How to use it

1. Drag the green and red cells to move the start and finish.
2. Click an empty cell and drag to draw walls.
3. Choose an algorithm under **Pick algorithm**.
4. Click the button showing the algorithm's name to run it.
5. Click **Clear** before the next run.

For Dijkstra, **Randomize Cost** gives each cell a random cost from 1 to 5.

## The algorithms

| Algorithm | How it searches |
|---|---|
| [BFS](path-finding/src/algorithms/bfs.js) | Explores in rings around the start, so it finds the route with the fewest steps |
| [DFS](path-finding/src/algorithms/dfs.js) | Follows one branch as far as it can before backing up, so its route is often much longer |
| [Dijkstra](path-finding/src/algorithms/dijkstra.js) | Always visits the closest unvisited cell next, taking cell costs into account |

Each algorithm is a plain function that takes the grid and returns the cells in the order it visited them. The React component only animates the result.

## Run it locally

```bash
cd path-finding
npm ci
NODE_OPTIONS=--openssl-legacy-provider npm start
```

Then open http://localhost:3000.

The `NODE_OPTIONS` setting is needed on Node 17 and later, because this project uses an older version of Create React App.

## About

Built in 2019 and 2020 with React 16, Bootstrap and Material-UI, and hosted on Firebase.
