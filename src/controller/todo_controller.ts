import { IncomingMessage, ServerResponse } from "http";
import { Todo } from "../model/todo_model";

function parseBody(req: IncomingMessage): Promise<any> {
  return new Promise((resolve, reject) => {
    let body = "";

    req.on("data", chunk => {
      body += chunk.toString();
    });

    req.on("end", () => {
      try {
        resolve(JSON.parse(body));
      } catch {
        reject("Invalid JSON");
      }
    });
  });
}

export async function handleTodos(req: IncomingMessage, res: ServerResponse) {
  const url = req.url || "";
  const method = req.method || "";

  try {
    if (url === "/todos" && method === "GET") {
      const todos = await Todo.find();
      res.writeHead(200, { "Content-Type": "application/json" });
      return res.end(JSON.stringify(todos));
    }

    if (url === "/todos" && method === "POST") {
      const body = await parseBody(req);
      const todo = await Todo.create({ title: body.title, description: body.description });

      res.writeHead(201, { "Content-Type": "application/json" });
      return res.end(JSON.stringify(todo));
    }

    if (url.startsWith("/todos/") && method === "PUT") {
      const id = url.split("/")[2];
      const body = await parseBody(req);

      const updated = await Todo.findByIdAndUpdate(
        id,
        { completed: body.completed },
        { new: true }
      );

      res.writeHead(200, { "Content-Type": "application/json" });
      return res.end(JSON.stringify(updated));
    }

    if (url.startsWith("/todos/") && method === "DELETE") {
      const id = url.split("/")[2];
      await Todo.findByIdAndDelete(id);

      res.writeHead(200);
      return res.end("Deleted");
    }

    res.writeHead(404);
    res.end("Not Found");
  } catch (error: any) {
    res.writeHead(500);
    res.end(error.message);
  }
}