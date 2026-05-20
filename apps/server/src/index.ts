import { Context, Hono } from "hono";
import {
  authorIdParamSchema,
  createPostSchema,
  createUserSchema,
  userIdParamSchema,
} from "@repo/validation";
import { userService } from "./service/user.service";
import { postService } from "./service/post.service";

const app = new Hono();

const badRequest = (c: Context, error: { flatten: () => unknown }) => {
  return c.json(
    {
      message: "Validation failed",
      errors: error.flatten(),
    },
    400,
  );
};

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.post("/create-user", async (c: Context) => {
  const body = await c.req.json();
  const parsedBody = createUserSchema.safeParse(body);

  if (!parsedBody.success) {
    return badRequest(c, parsedBody.error);
  }

  const result = await userService.createUser(parsedBody.data);
  return c.json(result);
});

app.get("/user/:id", async (c: Context) => {
  const parsedParams = userIdParamSchema.safeParse(c.req.param());

  if (!parsedParams.success) {
    return badRequest(c, parsedParams.error);
  }

  return c.text(`User ID: ${parsedParams.data.id}`);
});

app.post("/create-post", async (c: Context) => {
  const body = await c.req.json();
  const parsedBody = createPostSchema.safeParse(body);

  if (!parsedBody.success) {
    return badRequest(c, parsedBody.error);
  }

  const result = await postService.createPost(parsedBody.data);
  return c.json(result);
});

app.get("/all-post/:authorId", async (c: Context) => {
  const parsedParams = authorIdParamSchema.safeParse(c.req.param());

  if (!parsedParams.success) {
    return badRequest(c, parsedParams.error);
  }

  const result = await postService.getAllPostsByAuthor(parsedParams.data.authorId);
  return c.json(result);
});
export type AppType = typeof app;
export default app;
