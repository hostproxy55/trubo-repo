import type { CreatePostInput } from "@repo/validation";
import { prisma } from "@repo/db";

const createPost = async (postData: CreatePostInput) => {
  const result = await prisma.post.create({
    data: postData,
  });
  return result;
};

const getAllPostsByAuthor = async (authorId: number) => {
  const result = await prisma.post.findMany({
    where: {
      authorId,
    },
  });
  return result;
};

export const postService = {
  createPost,
  getAllPostsByAuthor,
};
