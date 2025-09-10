//here we will add a post//
import sharp from "sharp";
import cloudinary from "../utils/coudinary.js";
import { Post } from "../model/post.model.js";
import User from "../model/user.model.js"
import { Comment } from "../model/comment.model.js";
import { populate } from "dotenv";
export const addNewPost= async(req,res)=>{
    try{
        const{caption}=req.body;
        const image=req.file;
        const userId=req.id;

        if(!image){return res.status(400).json({message:"The image is not uploaded",success:false})};

        //image upload
        const optimizedImageBuffer=await sharp(image.buffer)
        .resize({height:800,width:800,fit:'inside'})
        .toFormat('jpeg',{quality:80})
        .toBuffer();
        //image is converted to data uri to store 
        const fileUri=`data:image/jpeg:base64,${optimizedImageBuffer.toString('base64')}`;
        const cloudResponse= await cloudinary.uploader.upload(fileUri);
        const post =await Post.create({
            caption,
            image:cloudResponse.secure_url,
            author:userId
    });
    const user= await User.findById(userId);
    if(user){
        user.posts.push(post._id);
        await user.save();
    }
     await post.populate({path:'author',select:'-password'});

     return res.status(201).json({
        message:"The post have beeing uploaded",
        success:true
     })

    }
    catch(error){
        console.log(error);
    }
}
//this get all post is for the FEED only,this basically display all the post//
export  const getAllPost=async(req,res)=>{
    try{
        const userid= req.id;
        const user= await User.findById(userid);
         if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
        const followingIds= user.following;
        const feedUserIds=[...followingIds,userid]
        const posts=await Post.find({author:{$in:feedUserIds}}).sort({createdAt:-1}).populate({path:'author',select:'username,profilepic'})
        .populate({
              path:'comments',
              sort:{createdAt:-1},
              populate:{
                path:'author',
                select:'username,profilepic'
              }
        })
        return res.status(201).json({
            posts,
            message:"done",
            success:true
        });

    }
    catch(error){
        console.log(error)
    }
};
//This get Post of the user is will show all post of a specific user// 
//this show only specific post by user
export const getPostofUser=async(req,res)=>{
    try{
       const authorId=req.id;
       const posts=await Post.find({author:authorId}).sort({createdAt:-1}).populate({path:'author',select:'username,profilepic'}).
       populate({
        path:'comments',
        sort:{createAt:-1},
        populate:({
            path:'author',
            select:'username,profilepic'
        })
       });
       return res.status(201).json({
            posts,
            message:"done",
            success:true
        });

    }
    catch(error
    ){
        console.log(error)
    }
}
export const likeOrUnlikepost= async(req,res)=>{
    try{
        const userIdofLiker=req.id;
        const postid=req.params.id;
        const post= await Post.findById(postid);
        if(!post){
            return res.status(404).json({
                message:"Post not found",
                success:false
            })
        }
        //Like Logic//
       const allreadyliked= post.likes.includes(userIdofLiker);
       if(allreadyliked){
        await Post.findByIdAndUpdate(postid,{$pull:{likes:userIdofLiker}})
        const updatedPost= await Post.findById(postid)
        return res.status(200).json({
            message:"Post UnLiked",
            success:true,
            likedbyme:"false",
            likeCount:updatedPost.likes.length
        })
       }
       else{
        await Post.findByIdAndUpdate(postid,{$addToSet:{likes:userIdofLiker}})
        const updatedPost = await Post.findById(postid)
        return res.status(200).json({
            message:"The post is liked",
            success:true,
            likedbyme:true,
            likeCount:updatedPost.likes.length
        })
       }
       //socket io for real time notification//
    }
    catch(error){
        console.log(error)
    }
}

export const addComment=async (req,res)=>{
    try{
        const postId=req.params.id;
        const commenterId=req.id;
        //if(!postId){return res.status(400).json({message:"post not found",success:false})};
        const {text}= req.body;
        const post= await Post.findById(postId);
        if(!text){return res.status(400).json({message:"no comment found", success:false})};
        
        //comment have been created with help of comment model//
        const comment= await Comment.create({
            text,
            author:commenterId,
            post:postId
        }).populate({
            path:'author',
            select:'username,profilepic'
        });

        post.comments.push(comment._id);
        await post.save();

        return res.status(201).json({
            message:"the comment have been added",
            comment,
            success:true
        })

    }
    catch(error){
        console.log(error)
    }
}
export const getCommentofPost=async(req,res)=>{
    try{
       const postId=req.params.id;
       const comments= await Comment.find({post:postId}).sort({createAt:-1}).populate('author','username,profilepic')
        if(!comments){
            return res.status(400).json({
                message:"no Comment found",
                success:false
            })
        }
        return res.status(200).json({message:"found",success:true,comments})
    }
    catch(error){
        console.log(error)
    }
}
//import code for delete
export const deletePost=async(req,res)=>{
    try{
        const postId= req.params.id;
        const author= req.id;

        const post= await Post.findById(postId);
        if(!post){return res.status(400).json({message:"post not found",success:false})};

        if(post.author.toString()!==author){
            return res.status(403).json({message:"Unathorised",success:false})
        }
        await Post.findByIdAndDelete(postId);
        //delete the post from the user model//
        let user=await User.findById(author);
        user.posts=user.posts.filter(id=>id.toString()!==postId);
        await user.save();

        //delete the comment of that post//
        await Comment.deleteMany({post:postId});

        return res.status(200).json({message:"Post deleted",success:true})
    }
    catch(error){
        console.log(error)
    }
}
export const bookmarkPost= async(req,res)=>{
    try{
        const postId=req.params.id;
        const authorId=req.id;
        const post=  await Post.findById(postId);
        if(!post){return res.status(400).json({message:"post not found",success:false})};

        const user=await User.findById(authorId);
          if(!user){return res.status(400).json({message:"User not found",success:false})};
        const allreadyexist= await user.bookmarks.includes(postId);
        if(allreadyexist){
            await User.findByIdAndUpdate(authorId,{$pull:{bookmarks:postId}});
            return req.status(200).json({message:"post unsaved",success:true});
        }
        else{
            await User.findByIdAndUpdate(authorId,{$addToSet:{bookmarks:postId}});
            return req.status(200).json({message:"post saved",success:true});
        }

    }
    catch(errror){
        console.log(error);
    }
}