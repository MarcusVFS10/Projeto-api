import { Router } from "express";
import { UsersController } from "../controller/UsersController";
const usersController = new UsersController();

const router = Router();

router.get("/", usersController.usersGetAll);
router.get("/:id", usersController.userGetById)
router.get("/age-range/filter", usersController.usersGetByAgeRange);
router.put("/:id", usersController.updateUser);
export default router;
router.delete("/cleanup-inactive", usersController.cleanupInactiveUsers);



