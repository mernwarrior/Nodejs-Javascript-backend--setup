import express from "express";
import { adminLogin } from "../controllers/user.controller";
import { authenticate, authorize } from "../middlewares/auth.middleware";
import { ROLE_TYPE } from "../utils/constant";
import { userLoginSchema } from "../validators/user.validator";
import { validate } from "../middlewares/validate.middleware";

const router = express.Router();

router.post("/admin/login", validate(userLoginSchema), adminLogin);

export default router;
