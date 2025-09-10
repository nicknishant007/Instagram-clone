import React, { useState } from "react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar.jsx";

import {Forward, Heart, MessageCircle, Bookmark, ChevronLeft, ChevronRight } from "lucide-react";
import Commentdialog from "./commentdialog";

export default function InstagramPost() {
  const images = [
    "https://images.unsplash.com/photo-1743181985562-22648929e69b?w=600&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1628520642008-fd9300fe668f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIyfHx8ZW58MHx8fHx8",
    "https://images.unsplash.com/photo-1719413913703-e7808b601456?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE0fHx8ZW58MHx8fHx8"
  ];
  const[liked,setliked]= useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const[bookmarked,setbookmarked]=useState(false);
  const[text,setText]= useState("");
  const[open,setOpen]= useState(false);

  const handlecomment=(e)=>{

  }
  const changeEventhandler=(e)=>{
   const inputText=e.target.value;
   if(inputText.trim()){
    setText(inputText)
   }else{
    setText("")
   }
  }

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < images.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  return (
    <div className="flex justify-center bg-gray-600 min-h-screen text-white">
    <div className="flex justify-center w-full bg-gray-800 rounded-b-xl min-h-screen">
      <div className="w-[800px] bg-black border border-gray-800 rounded-md overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-3 py-2 bg-black text-white">
          <div className="flex items-center space-x-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src="/avatar.jpg" alt="User" />
              <AvatarFallback>UR</AvatarFallback>
            </Avatar>
            <div className="flex flex-col leading-tight">
              <span className="font-semibold text-sm">username</span>
              <span className="text-xs text-gray-400">Original audio</span>
            </div>
          </div>
        {/*Downdrop*/}
        <div class="dropdown dropdown-end">
            <div tabindex="0" role="button" class="btn btn-ghost btn-circle btn-sm">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                <circle cx="6" cy="12" r="1.5" />
                <circle cx="12" cy="12" r="1.5" />
                <circle cx="18" cy="12" r="1.5" />
                </svg>
            </div>
            <ul tabindex="0" class="dropdown-content menu bg-base-100 rounded-box shadow w-40 p-2 z-[5]">
                <li><a class="text-error"  style={{color:'red'}}>Unfollow</a></li>
                <li><a>Save</a></li>
                <li><a>Share</a></li>
                <li><a>Report</a></li>
            </ul>
            </div>

        </div>

        {/* Image Carousel */}
        <div className="relative w-full h-[585px] bg-black flex items-center justify-center">
          <img
            src={images[currentIndex]}
            alt={`Post ${currentIndex + 1}`}
            className="max-w-full max-h-full object-contain"
          />

          {/* Navigation Arrows */}
            {currentIndex > 0 && (
        <button
          onClick={handlePrev}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-transparent hover:bg-transparent focus:bg-transparent p-1 rounded-full"
          style={{background:'transparent',
            border:'none',
            outline:'none'
          }}
        >
          <ChevronLeft className="text-white" />
        </button>
      )}

      {/* Right arrow - show only if not last image */}
      {currentIndex < images.length - 1 && (
        <button
          onClick={handleNext}
          className="absolute right-2 top-1/2 -translate-y-1/ 2bg-transparent hover:bg-transparent focus:bg-transparent p-1 rounded-full"
          style={{background:'transparent',
            border:"none",
            outline:'none'
          }}
        >
          <ChevronRight className="text-white" />
        </button>
      )}

        </div>

        {/* Actions */}
        <div className="flex items-center justify-between px-3 py-2 bg-black text-white">
          <div className="flex space-x-4">
            <Heart className={`h-6 w-6 cursor-pointer transition-color duration-200 ${liked?'text-red-500':'text-grey500'}`}
            onClickCapture={()=>setliked(!liked)} 
            fill={liked?'red':'none'}/>
            <MessageCircle className="h-6 w-6 cursor-pointer" onClick={()=>setOpen(true)} />
            <Forward className="h-6 w-6 cursor-pointer"/>

          </div>
          <Bookmark  onClick={()=>setbookmarked(!bookmarked)}
           className={`h-6 w-6 cursor-pointer transition-colors duration-150 `}
           fill={bookmarked?'gray':'none'}/>
        </div>

        {/* likeds */}
        <div className="px-3 text-sm font-semibold text-white">196,436 liked</div>

        {/* Caption */}
        <div className="px-3 pb-3 text-sm text-white">
          <span className="font-semibold mr-2">Nick_nishant900 </span>
          Who's In Control Of Big Bird? 🤔
        </div>
        <span className="ml-3 cursor-pointer" onClick={()=>setOpen(true)}>View all comments...</span>
        <Commentdialog open={open} setOpen={setOpen}/>
        <div  className="flex items-center justify-between px-3 w-[100%]">
          <input type="text"
          placeholder="Add a comment" 
          value={text}
          onChange={changeEventhandler}
           className="outline-none  text-sm flex-1"/>
         { text && <span className="text-[#3BADF8] cursor-pointer mr-5"
          onClick={()=>setText("")}
          >Post</span>}
        </div>
      </div>
    </div>
    </div>
  );
}
