import { prisma } from "@repo/db"

const createUser=async(user:any)=>{
    const result=await prisma.user.create({
        data:user
    })
    return result
}
export const userService = {
    createUser
}