import { prisma } from "@repo/db";

const createPost = async (postData: any) => {
  const result = await prisma.post.create({
    data: postData,
  });
  return result;
};

const getAllPostsByAuthor = async (authorId: string) => {
  const convertedAuthorId = parseInt(authorId, 10);
  const result = await prisma.post.findMany({
    where: {
      authorId: convertedAuthorId,
    },
  });
  return result;
};

export const postService = {
  createPost,
  getAllPostsByAuthor,
};
