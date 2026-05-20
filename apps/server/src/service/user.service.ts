import type { CreateUserInput } from "@repo/validation";
import { prisma } from "@repo/db";

const createUser = async (user: CreateUserInput) => {
  const result = await prisma.user.create({
    data: user,
  });
  return result;
};

export const userService = {
  createUser,
};
