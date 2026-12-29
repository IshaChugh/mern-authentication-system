import {Router} from 'express';
import * as authConroller from '../controllers/auth.controller.js';

const authRouter=Router();

authRouter.post('/register',authConroller.register);
export default authRouter;