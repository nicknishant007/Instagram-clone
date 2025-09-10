import express from "express"
import { editprofile,  followorunfollow, getprofile, login, logout, register, suggestuser } from "../controller/user.controller.js";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";
import upload from "../middlewares/multer.js"

const userRouter=express.Router();
userRouter.route('/register').post(register);
userRouter.route('/login').post(login);
userRouter.route('/logout').get(logout);
userRouter.route('/:id/profile').get(isAuthenticated,getprofile);
userRouter.route('/profile/edit').post(isAuthenticated,upload.single('profilepic'),editprofile);
userRouter.route('/suggested').get(suggestuser);
userRouter.route('/followorunfollow/:id').post(isAuthenticated,followorunfollow);

export default userRouter;