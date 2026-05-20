import { z } from "zod";

export const createUserSchema = z.object({
  email: z.email(),
  name: z.string().trim().min(1).optional(),
});

export const createPostSchema = z.object({
  title: z.string().trim().min(1),
  content: z.string().trim().min(1).optional(),
  published: z.boolean().optional().default(false),
  authorId: z.int().positive(),
});

export const userIdParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const authorIdParamSchema = z.object({
  authorId: z.coerce.number().int().positive(),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type CreatePostInput = z.infer<typeof createPostSchema>;
export type UserIdParams = z.infer<typeof userIdParamSchema>;
export type AuthorIdParams = z.infer<typeof authorIdParamSchema>;
