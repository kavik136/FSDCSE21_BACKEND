# Backend Experiments — FSDCSE21

A clean collection of 10 Node.js, Express, GraphQL, and MongoDB backend experiments.

## Experiments Overview

| Exp. No. | Folder | Topic |
| --- | --- | --- |
| 1 | `Experiment-01-Events-And-EventLoop` | Custom `EventEmitter`, DOM-like events, and Event Loop visualization |
| 2 | `Experiment-02-FS-CRUD` | File CRUD operations using Node.js `fs` module |
| 3 | `Experiment-03-HTTP-Server` | Basic HTTP server returning "Hello World", headers, and status code |
| 4 | `Experiment-04-GraphQL-API` | Basic GraphQL API using `express-graphql` |
| 5 | `Experiment-05-Node-HTTP-Routes` | `GET`, `POST`, `PUT`, `DELETE` routing in native Node.js |
| 6 | `Experiment-06-Express-HTML-Routes` | Express server serving separate HTML files via `fs` (`/`, `/about`, `/contact`) |
| 7 | `Experiment-07-MongoDB-Setup` | MongoDB setup: `studentDB` database and `students` collection |
| 8 | `Experiment-08-MongoDB-CRUD` | Insert 5 students, find age > 20, update with `$set`, delete 1 student |
| 9 | `Experiment-09-Express-MongoDB-REST-API` | REST API (`POST`, `GET`, `PUT`, `DELETE /students`) with Express + MongoDB |
| 10 | `Experiment-10-GitHub-Ready-Project` | Clean, structured Express + MongoDB project with `README.md` and `.gitignore` |

## Running

- Experiments **1, 2, 3, and 5** use only built-in Node.js modules — run directly with `node <file>`.
- Experiments **4, 6, 7, 8, 9, and 10** include their own `package.json` — run `npm install` inside the experiment folder first, then `npm start`.
