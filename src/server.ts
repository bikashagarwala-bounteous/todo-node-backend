import "dotenv/config";

import http from "http";
import { connectDB } from "./db";
import { handleTodos } from "./controller/todo_controller";

const server = http.createServer(async (req, res) => {
  if (req.url?.startsWith("/todos")) {
    await handleTodos(req, res);
  } else {
    res.writeHead(404);
    res.end("Route Not Found");
  }
});

const PORT = process.env.PORT;

connectDB().then(() => {
  server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
});