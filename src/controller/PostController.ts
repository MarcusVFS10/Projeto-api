import { Request, Response } from "express";
import { PostBusiness } from "../bussines/PostBussines";

export class PostController {
  postBusiness = new PostBusiness();

  createPost = (req: Request, res: Response) => {
    try {
      const { title, content, authorId } = req.body;

      const post = this.postBusiness.createPost({ title, content, authorId });

      return res.status(201).json({
        message: "Post criado com sucesso",
        post,
      });
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  };

  getAllPosts = (req: Request, res: Response) => {
    try {
      const posts = this.postBusiness.getAllPosts();
      return res.status(200).json(posts);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  };

  updatePostPartial = async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "ID inválido" });
      }

      const updates = req.body;
      const post = await this.postBusiness.updatePostPartial(id, updates);

      return res.status(200).json(post);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  };
 
  deletePost = async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const userId = parseInt(req.header("User-Id") || "");

      if (isNaN(id) || isNaN(userId)) {
        return res.status(400).json({ message: "ID inválido" });
      }

      const deletedPost = await this.postBusiness.deletePost(id, userId);
      return res.status(200).json({
        message: "Post removido com sucesso",
        post: deletedPost,
      });
    } catch (error: any) {
      return res.status(403).json({ message: error.message });
    }
  };
}


