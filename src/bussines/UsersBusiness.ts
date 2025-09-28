import { UsersData } from "../Data/UsersData";
import { User } from "../types/User";
import { Users } from "../db";
import { PostData } from "../Data/PostData";

export class UserBusiness{
    usersData = new UsersData();
    postdata = new PostData();

    async usersGetAll(){
        try{
            const users = await this.usersData.userGetAll();

            if(!users || users.length === 0){
                throw new Error("Lista esta vazia");
            }
            return users;
        }catch(error: any){
            throw new Error(error);
        }
        
        
    }
     async userGetById(id: number) {
        const user = await this.usersData.userGetById(id);
            if (!user) {
                 throw new Error("Usuário não encontrado");
    }
            return user;
  }

    async usersGetByAgeRange(min: number, max: number) {
         if (isNaN(min) || isNaN(max)) {
             throw new Error("Parâmetros inválidos");
    }

            const users = await this.usersData.usersGetByAgeRange(min, max);
         if (!users || users.length === 0) {
             throw new Error("Nenhum usuário encontrado na faixa etária");
    }

        return users;
  }

  async updateUser(id: number, input: Omit<User, "id">) {
    const { name, email, password, nasc, age, role } = input;


    if (!name || !email || !password || !nasc || age === undefined) {
      throw new Error("Todos os campos devem ser fornecidos");
    }

    const emailExists = Users.find((u) => u.email === email && u.id !== id);
    if (emailExists) {
      throw new Error("Email já cadastrado em outro usuário");
    }

    const updatedUser = await this.usersData.updateUser(id, {
      id,
      name,
      email,
      password,
      nasc,
      age,
      role,      
    });

    if (!updatedUser) {
      throw new Error("Usuário não encontrado");
    }

    return updatedUser;
  }

  async cleanupInactiveUsers(confirm: string) {
    if (confirm !== "true") {
      throw new Error("Confirmação necessária: use ?confirm=true");
    }


    const posts = this.postdata.getAllPosts();
    const activeUserIds = posts.map((p) => p.authorId);

    const removedUsers = Users.filter(
      (u) => !activeUserIds.includes(u.id) && u.role !== "admin"
    );

    if (removedUsers.length === 0) {
      throw new Error("Nenhum usuário inativo para remover");
    }


    removedUsers.forEach((ru) => {
      const index = Users.findIndex((u) => u.id === ru.id);
      if (index !== -1) Users.splice(index, 1);
    });

    return removedUsers;
  }
}







  


