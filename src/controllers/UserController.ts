import type {Request, Response} from "express"
import UserService from "../services/UserService.ts";

class UserController {
    private userService: UserService;

    constructor(userService: UserService) {
        this.userService = userService;
    }

    public getAllUsers = (req: Request, res: Response) => {
        this.userService.getAllUsers();
        res.send("HELLOOOOO");
    }
}

export default UserController;