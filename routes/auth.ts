import { Router } from "express";
import { login } from "../controllers/login";
import { register } from "../controllers/register";

const router = Router();

router.post("/login", login);
router.post("/register", register);
router.post("/verify-email", register);
router.post("/forget-password", register);
router.post("/reset-password", register);

export default router;
