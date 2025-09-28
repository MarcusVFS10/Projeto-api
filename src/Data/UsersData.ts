import { Users } from "../db";
import { User } from "../types/User";

export class UsersData{
    async userGetAll(){
        const users = Users
        return users
    }

    async userGetById(id: number): Promise<User | null> {
        const user = Users.find((u) => u.id === id);
        return user || null;
  }

    async usersGetByAgeRange(min: number, max: number): Promise<User[]> {
        return Users.filter((u) => u.age >= min && u.age <= max);
  }



  async updateUser(id: number, newUser: User): Promise<User | null> {
    const index = Users.findIndex((u) => u.id === id);

    if (index === -1) return null;

    Users[index] = { ...newUser, id }; 
    return Users[index];
  }
}


 



