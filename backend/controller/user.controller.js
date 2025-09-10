//req.body= when ever the user put data on site it goes to req.body
import User from "../model/user.model.js";
import bcrypt  from "bcryptjs" 
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/coudinary.js";
import { Post } from "../model/post.model.js";
dotenv.config({});

// REGISTER
export const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const missingfield = [];

    if (!username) missingfield.push("username");
    if (!email) missingfield.push("email");
    if (!password) missingfield.push("password");

    if (missingfield.length > 0) {
      return res.status(400).json({
        message: `Please fill the ${missingfield.join(", ")}`,
        success: false,
      });
    }

    //  Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Invalid email format",
        success: false,
      });
    }

    // Check if email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "Email already in use, please use another",
        success: false,
      });
    }

    // Hash password and save
    const hashedPassword = await bcrypt.hash(password, 12);
    await User.create({
      username,
      email,
      password: hashedPassword,
    });

    return res.status(201).json({
      message: "Account created successfully",
      success: true,
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};


//LOGIN

export const login= async(req,res)=>{
   try{
    const {username,password}= req.body;
     const missing=[];
     if(!username) missing.push("username");
     if(!password) missing.push("password");
     if(missing.length >0){
      return res.status(401).json({
         message:`Plaese fill the ${missing.join(",")}`,
         success:false
      })
     }

     let user =await User.findOne({username});
     if(!user){
      return res.status(401).json({
         message:"Please Register first",
         success:false
      });
     }
     const isPasswordMatch= await bcrypt.compare(password, user.password);
     if(!isPasswordMatch){
      return res.status(401).json({
         message:"the password is incorrect",
         success:false
      });
     }
     const token= await jwt.sign({userId:user._id},process.env.SECRET_KEY,{expiresIn:'1d'});
     
     //populate each post id in the post array
     const  populatedpost= await Promise.all(
      user.posts.map(async(postId)=>{
         const post=await Post.findById(postId);
         if(post.author.equals(user._id)){
            return post;
         }
         return null;
      })
     )
     user={
      _id:user._id,
      username:user.username,
      email:user.email,
      profilepic:user.profilepic,
      bio:user.bio,
      following:user.following,
      follower:user.followers,
      posts:populatedpost,
     }

     
     return res.status(200).cookie('token',token,{httpOnly:true,sameSite:'strict',maxAge:1*24*60*60*1000}).json({
      message:`WELCONE back ${user.username}`,
      success:true,
      user
     });

   }
   catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
   
}

//LOGOUT
export const logout= async(req,res)=>{
   try{
      return res.clearCookie('token').json({
         message:"THE LOGOUT is successfull",
         success:true
      })

   }catch (error) {
    console.error("Logout error:", error);
    res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }

};

//GET PROFILE
export const getprofile= async(req,res)=>{
   try{//req.parmas.is(extract id from URl route like  /profile/:id)
      const userId=req.params.id;
      let user= await User.findById(userId).select("-password");
      return res.status(200).json({
         user,
         success:true
      })
   }
 catch (error) {
    console.error("Error fetching profile:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false
    });
  }
}

//EDIT PROFILE
export const editprofile=async(req,res)=>{
   try{
      const userId = req.id;
      const {bio,gender}= req.body;
      const profilepic=req.file;

      let cloudResponse;
      if(profilepic){
         const fileUri= getDataUri(profilepic);
         cloudResponse= await cloudinary.uploader.upload(fileUri);
      }
     const user= await User.findById(userId).select("-password");
     if(!user){
      return res.status(404).json({
         message:"User not found",
         success:false
      })
     }
     if(bio) user.bio=bio;
     if(gender) user.gender=gender;
     if(profilepic) user.profilepic=cloudResponse.secure_url;

     await user.save();
     
     return res.status(200).json({
      message:"Profile pic Updated",
      success:true,
      user
     })

   }
   catch(error){
      console.log(error);
   }
};
// Suggest Uer//
export const  suggestuser=async(req,res)=>{
   try{//$ne:means not equal to,nin: not in//
      const currentuser= await User.findById(req.id);
      const excludes =[req.id, ...currentuser.following];
      const suggestusers= await User.aggregate([{
         $match:{_id:{$nin:excludes}}
        },
         {
            $sample:{size:7}
         },
         {
            $project:{password:0}
         }
      ]);
      if(!suggestusers){
         return res.status(400).json({
            message:"Currently you dont have any user",
            success:false
         })
      }
      return res.status(200).json({
         success:true,
         users:suggestusers
      })
   }
   catch(error){
      console.log(error);
   }
};
//Follow or Unfollow
export const  followorunfollow= async(req,res)=>{
try{
   const theonewhofollow=req.id;
   const theonwwhoisbeingfollowed=req.params.id;
   if(theonewhofollow===theonwwhoisbeingfollowed){
      return res.status(400).json({
         message:"You cant follow yourself",
         success:false
      })
   }
   const user=await User.findById(theonewhofollow);
   const targetuser= await User.findById(theonwwhoisbeingfollowed);
   if(!user|| !targetuser){
      return res.status(400).json({
         message:"User not found",
         success:false
      });
   }
   //now i will check if i have to follow or i have to unfollow
   const isfollowing=user.following.includes(theonwwhoisbeingfollowed)
   if(isfollowing){
      await Promise.all(
         User.updateOne({_id:theonewhofollow},{$pull:{following:theonwwhoisbeingfollowed}}),
         User.updateOne({_id:theonwwhoisbeingfollowed},{$pull:{follwer:theonewhofollow}})
      )
      return res.status(200).json({
      message:"The unfollow is successful",
      success:true});
   } 
   
   else{
      await Promise.all(
         User.updateOne({_id:theonewhofollow},{$push:{following:theonwwhoisbeingfollowed}}),
         User.updateOne({_id:theonwwhoisbeingfollowed},{$push:{follwer:theonewhofollow}})
      )
           return res.status(200).json({
      message:"The follow is successful",
      success:true});
   }
}

catch(error){
   console.log(error)
}
}
