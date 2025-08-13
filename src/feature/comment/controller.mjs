import { PrismaClientKnownRequestError, PrismaClientValidationError } from "@prisma/client/runtime/library";
import getPageStartEnd from "../../util/getPageStartEnd.mjs";
import { commentCreate, commentDelete, commentEdit, commentFindMany } from "./model.mjs";

export const getAll = async (req, res) => {
    const limit = req.query.limit || 10;
    const page = req.query.page || 1;
    const post_id = req.params.postId;
    const { pageStart, pageEnd } = getPageStartEnd(Number(limit), Number(page));

    try {
        const result = await commentFindMany(pageStart, pageEnd, Number(post_id));
        if (!result) return res.status(404).json({ error: "Not Found" });
        return res.status(200).json({ data: result });
    } catch (e) {
        return res.status(500).json({ error: e.stack });
    }
};

export const createOne = async (req, res) => {
    const content = req.body.content;
    const customer_id = req.body.customerId;
    const post_id = req.body.postId;
    if (!post_id || !customer_id || !content)
        return res.status(400).json({ error: "Bad Request" });

    const like = {
        post_id,
        customer_id,
        content,
    };

    try {
        const result = await commentCreate(like);
        return res.status(200).json({ data: result });
    } catch (e) {
        return res.status(400).json({ error: e.stack });
    }
};

export const deleteOne = async (req, res) => {
    const comment_id = Number(req.params.commentId);
    const customer_id = Number(req.params.customerId);
    if (!comment_id || !customer_id)
        return res.status(400).json({ error: "Bad Request" });

    const comment = {
        comment_id,
        customer_id,
    };

    try {
        const result = await commentDelete(comment);
        return res.status(200).json({ data: result });
    } catch (e) {
        if (
        e instanceof PrismaClientKnownRequestError ||
        e instanceof PrismaClientValidationError
        )
        return res.status(400).json({ error: e.stack });
        return res.status(500).json({ error: e.stack });
    }
};


export const editOne = async (req, res) => {
    const comment_id = Number(req.params.commentId);
    const customer_id = Number(req.params.customerId);
    const newContent = req.body.content
    console.log(newContent)
    if (!comment_id || !customer_id || !newContent)
        return res.status(400).json({ error: "Bad Request" });

    const comment = {
        comment_id,
        customer_id,
        newContent
    };

    try {
        const result = await commentEdit(comment);
        return res.status(200).json({ data: result });
    } catch (e) {
        if (
        e instanceof PrismaClientKnownRequestError ||
        e instanceof PrismaClientValidationError
        )
        return res.status(400).json({ error: e.stack });
        return res.status(500).json({ error: e.stack });
    }
 
 
}