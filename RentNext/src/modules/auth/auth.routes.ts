import { Router } from "express";
import { authController } from "./auth.controller";
import { Role } from "../../../generated/prisma/enums";
import { auth } from "../../middlewares/auth";

const router = Router();

router.post("/login", authController.loginUser);
router.post("/register", authController.createUser);
router.post("/refresh-token", authController.refreshAccessToken);
router.get("/me", auth(), authController.getMyProfile);



export const authRouters: Router = router;