import express from 'express';
import { login, signup } from './auth.controller';
import { validate } from '../../common/middleware/auth.validate';
import { loginSchema, signupSchema } from './auth.validation';

const router = express.Router();

router.post("/signup",validate(signupSchema), signup)
router.post("/login",validate(loginSchema), login)

export default router;