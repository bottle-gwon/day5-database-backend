/* eslint-disable prettier/prettier */
import getPageStartend from "../../util/getPageStartEnd.mjs";
import { postFindMany, postFindOne } from "./model.mjs";

export const getAll = async (req, res) => {
    //pagination 추가
    const limit = req.query.limit || 10;
    const page = req.query.page || 1;
    const { pageStart, pageEnd } = getPageStartend(Number(limit), Number(page));

    try {
        const result = await postFindMany(pageStart, pageEnd);
        if(!result) return res.status(404).json({error: "Not Found"});
        
        return res.status(200).json({data: result}); // 코드 끝
    } catch (error) {
        return res.status(500).json({error: error.stack})
    }
}

export const getOne = async (req, res) => {
    const id = Number(req.params.id);
    if (!id) return res.status(404).json({ error: "Not Found" });

    try {
        const result = await postFindOne(id);
        if (!result) return res.status(404).json({ error: "Not Found" });
        return res.status(200).json({ data: result });
    } catch (e) {
        return res.status(500).json({ error: e.stack });
    }
}