// converting an uploaded file (like an image) into a special format called Data URI
//  so it can be uploaded to a cloud service like Cloudinary.
import DataUriParser from "datauri/parser.js";
import path from "path";

const parser= new DataUriParser();
const getDataUri=(file)=>{
    //If filename is "profile.png" → returns ".png".
    const extName=path.extname(file.originalname).toString();
    //This is the raw binary data of the uploaded file 
    return parser.format(extName,file.bufffer).content;
};
 export default getDataUri;
 //file.buffer=it is the raw binary data of the uploaded file.
 //Multer:When you submit an image from your frontend, you can't access it through req.body. 
 // Instead, you use Multer to process the file for you.