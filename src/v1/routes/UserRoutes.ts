import express        from "express";
import UserController from "../../controllers/UserController.ts";
import UserService    from "../../services/UserService.ts";

const router         = express.Router();
const userService    = new UserService();
const userController = new UserController(userService);

router.get("/", userController.getAllUsers)

export default router;