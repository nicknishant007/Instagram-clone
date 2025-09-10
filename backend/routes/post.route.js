import express from "express";
import { addNewPost,getAllPost,getPostofUser,likeOrUnlikepost,addComment,getCommentofPost,deletePost,bookmarkPost } from "../controller/post.controller.js";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";
import upload from "../middlewares/multer.js";

const postRouter=express.Router();
postRouter.route('/addpost').post(isAuthenticated,upload.single('image'),addNewPost);
postRouter.route('/all').get(isAuthenticated,getAllPost);
postRouter.route('/userpost/all').get(isAuthenticated,getPostofUser);
postRouter.route('/:id/likeorunlike').get(isAuthenticated,likeOrUnlikepost);
postRouter.route('/:id/addcomment').post(isAuthenticated,addComment);
postRouter.route('/:postid/comments/all').get(isAuthenticated,getCommentofPost);
postRouter.route('/:postid/delete').delete(isAuthenticated,deletePost);
postRouter.route('/:postid/save').post(isAuthenticated,bookmarkPost);

export default postRouter;