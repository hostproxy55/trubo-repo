import { Context, Hono } from "hono";
import { userService } from "./service/user.service";


const app = new Hono();

app.get("/", (c) => {
  return c.text("Hello Hono!");
});
app.post("create-user", async (c: Context) => {
  const body=await c.req.json();
  const result= await userService.createUser(body);
  return c.json(result);
});

export default app;
