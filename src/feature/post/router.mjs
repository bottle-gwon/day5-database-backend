import express from "express";
import { getAll, getOne } from "./controller.mjs";

const router = express.Router();

//Get post
router.get("/", getAll);
//Getfilm/:id
router.get("/:id", getOne);

export const postRouter = router;
