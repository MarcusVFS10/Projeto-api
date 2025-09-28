import express from "express";
import { PostController } from "../controller/PostController";

const postController = new PostController();
export const postRouter = express.Router();

postRouter.post("/", postController.createPost);
postRouter.get("/", postController.getAllPosts);
postRouter.patch("/:id", postController.updatePostPartial);
postRouter.delete("/:id", postController.deletePost);