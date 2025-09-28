import { Post } from "../types/Post";

export class PostData {
  private posts: Post[] = [];

  createPost(post: Post) {
    this.posts.push(post);
    return post;
  }

  getAllPosts() {
    return this.posts;
  }

  async updatePostPartial(id: number, updates: Partial<Post>): Promise<Post | null> {
    const index = this.posts.findIndex((p) => p.id === id);
    if (index === -1) return null;

    this.posts[index] = { ...this.posts[index], ...updates };
    return this.posts[index];
  }
 
  async getPostById(id: number): Promise<Post | null> {
    const post = this.posts.find((p) => p.id === id);
    return post || null;
  }

  async deletePost(id: number): Promise<Post | null> {
    const index = this.posts.findIndex((p) => p.id === id);
    if (index === -1) return null;

    const deleted = this.posts[index];
    this.posts.splice(index, 1);
    return deleted;
  }

}





