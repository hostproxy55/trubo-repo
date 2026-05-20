import { Context, Hono } from "hono";
import { userService } from "./service/user.service";
import { postService } from "./service/post.service";

const app = new Hono();

app.get("/", (c) => {
  return c.text("Hello Hono!");
});
app.post("create-user", async (c: Context) => {
  const body = await c.req.json();
  const result = await userService.createUser(body);
  return c.json(result);
});
app.get("/user/:id", async (c: Context) => {
  const userId = c.req.param("id");
  return c.text(`User ID: ${userId}`);
});
app.post("create-post", async (c: Context) => {
  const body = await c.req.json();
  const result = await postService.createPost(body);
  return c.json(result);
});
app.get('/all-post/:authorId', async (c: Context) => {
  const authorId = c.req.param('authorId');
  const result = await postService.getAllPostsByAuthor(authorId as string);
  return c.json(result);
});
export default app;
