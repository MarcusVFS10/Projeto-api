import { Post } from "../types/Post";
import { PostData } from "../Data/PostData";
import { Users } from "../db";

export class PostBusiness {
  postData = new PostData();

  createPost(input: Omit<Post, "id" | "createdAt" | "published">) {
    const { title, content, authorId } = input;


    if (!title || title.length < 3) {
      throw new Error("O título deve ter pelo menos 3 caracteres");
    }

    if (!content || content.length < 10) {
      throw new Error("O conteúdo deve ter pelo menos 10 caracteres");
    }

    const userExists = Users.find((u) => u.id === authorId);
    if (!userExists) {
      throw new Error("Autor não encontrado");
    }

    
    const newPost: Post = {
      id: Math.floor(Math.random() * 10000), 
      title,
      content,
      authorId,
      createdAt: new Date(),
      published: true,
    };

    return this.postData.createPost(newPost);
  }

  getAllPosts() {
    return this.postData.getAllPosts();
  }
 

  async updatePostPartial(id: number, updates: Partial<Post>) {
    const allowedFields = ["title", "content", "published"];
    const invalidFields = Object.keys(updates).filter(
      (key) => !allowedFields.includes(key)
    );

    if (invalidFields.length > 0) {
      throw new Error(`Campos não permitidos: ${invalidFields.join(", ")}`);
    }

    const updatedPost = await this.postData.updatePostPartial(id, updates);
    if (!updatedPost) {
      throw new Error("Post não encontrado");
    }

    return updatedPost;
  }

  async deletePost(id: number, userId: number) {
    const post = await this.postData.getPostById(id);
    if (!post) {
      throw new Error("Post não encontrado");
    }

    const user = Users.find((u) => u.id === userId);
    if (!user) {
      throw new Error("Usuário não encontrado");
    }

    
    if (post.authorId !== userId && user.role !== "admin") {
      throw new Error("Sem permissão para remover este post");
    }

    return await this.postData.deletePost(id);
  }
}




