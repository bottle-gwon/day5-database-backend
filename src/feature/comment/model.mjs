import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const commentFindMany = async (pageStart, pageEnd, post_id) =>
    prisma.film_comment.findMany({
        where: {
        post_id,
        },
        include: {
        customer: {
            select: {
            first_name: true,
            last_name: true,
            },
        },
        },
        orderBy: {
        created_at: "desc",
        },
        skip: pageStart,
        take: pageEnd,
    });

export const commentCreate = async ({ post_id, customer_id, content }) =>
    prisma.film_comment.create({
        data: {
        content,
        post_id,
        customer_id,
        },
    });

export const commentDelete = async({ comment_id, customer_id}) =>{

    const toDelete = await prisma.film_comment.findUnique({
        where: {
        comment_id_customer_id: {
            comment_id,
            customer_id,
        },
        },
    });
    if(!toDelete){
        console.error("삭제 실패")
    }

    return prisma.film_comment.delete({
        where: {
        comment_id: toDelete.comment_id,
        },
    });
}

export const commentEdit = async({comment_id, customer_id, newContent}) => {

    try {
        const toEdit = await prisma.film_comment.findUnique({
            where: {
            comment_id_customer_id: {
                comment_id,
                customer_id,
            }
            },
        });
        if(!newContent){
            throw new Error("수정할 내용이 없음")
        }
        return prisma.film_comment.update({
            where:{
                comment_id: toEdit.comment_id,
                customer_id: toEdit.customer_id
            },
            data:{
                content: newContent
            }
        })
    } catch (error) {
        console.error("수정 실패"+ error)
        
        return;
    }
    

}