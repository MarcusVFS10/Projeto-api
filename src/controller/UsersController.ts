import { Request, Response } from "express";
import { UserBusiness } from "../bussines/UsersBusiness";

export class UsersController{
    userBusiness = new UserBusiness();
    async usersGetAll(req:Request, res: Response){
        try{
            const users = await this.userBusiness.usersGetAll();
            return res.status(200).json(users);
        }catch(error:any){
            return res.status(500).json({message: "Erro interno no servidor"})
        }
    }
    
userGetById = async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "ID inválido" });
      }

      const user = await this.userBusiness.userGetById(id);
      return res.status(200).json(user);
    } catch (error: any) {
      return res.status(404).json({ message: error.message });
    }
  };

  usersGetByAgeRange = async (req: Request, res: Response) => {
    try {
      const min = parseInt(req.query.min as string);
      const max = parseInt(req.query.max as string);

      if (isNaN(min) || isNaN(max)) {
        return res.status(400).json({ message: "Parâmetros inválidos" });
      }

      const users = await this.userBusiness.usersGetByAgeRange(min, max);
      return res.status(200).json(users);
    } catch (error: any) {
      return res.status(404).json({ message: error.message });
    }
  };    
  
  updateUser = async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "ID inválido" });
      }

      const { name, email, password, nasc, age } = req.body;

      const updatedUser = await this.userBusiness.updateUser(id, {
        name,
        email,
        password,
        nasc,
        age,
      });

      return res.status(200).json(updatedUser);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  };
  cleanupInactiveUsers = async (req: Request, res: Response) => {
    try {
      const confirm = req.query.confirm as string;
      const removed = await this.userBusiness.cleanupInactiveUsers(confirm);

      return res.status(200).json({
        message: "Usuários inativos removidos",
        removed,
      });
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  };
}






