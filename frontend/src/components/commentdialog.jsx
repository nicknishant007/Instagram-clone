import React, { useState } from 'react';
import InstagramPost from './post';
import { Avatar, AvatarImage, AvatarFallback } from '@radix-ui/react-avatar';
import { Dialog, DialogContent } from '@/components/ui/dialog.jsx';
import {Link} from 'react-router-dom'
import { DialogTrigger } from '@radix-ui/react-dialog';
import { MoreHorizontal } from 'lucide-react';
import { Button } from './ui/button';

function Commentdialog({open,setOpen}) {
    const[text,setText]= useState("");
    const changeEventHandler=(e)=>{
        const inputText=e.target.value;
        if(inputText.trim()){
            setText(inputText);}
        else{
            setText("");
        }
    }
    const sendMessageHandler = () => {

    }
return (<nav>
       <Dialog open={open}>
        <DialogContent onInteractOutside={()=>setOpen(false)} className='max-w-5xl p-0 flex flex-col bg-black ml-5'>
    <div className='flex flex-1'>
        <div  className='w-1/2' >
        <img src='https://images.unsplash.com/photo-1628520642008-fd9300fe668f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIyfHx8ZW58MHx8fHx8'
        alt='post_imag' 
        className='w-full h-full object-cover rounded-l-lg'/>
        </div>
        <div className='w-1/2 flex flex-col justify-between'>
            <div className=' flex items-center justify-between'>
          <div className='flex gap-3 items-center'>
             <Link to='/profile'>
            <Avatar>
                <AvatarImage src=""/>
                <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            </Link>
           <div>
            <Link className='font-semibold text-xs'>Username</Link>
           </div>
            </div>
           <Dialog >
            <DialogTrigger asChild>
                <MoreHorizontal className='cursor-pointer'/>
            </DialogTrigger>
            <DialogContent className='bg-white ml-4.5 text-black border-none shadow-lg'>
                <div className='text-red-800'>
                    Unfollow
                </div>
                <div>
                    Add to Favorite
                </div>
                <div>
                    Report
                </div>
                <div>
                    Share
                </div>
            </DialogContent>
           </Dialog>
          </div>
          <hr/>
          <div className='flex-1 overflow-y-auto max-h-96 p-4'>
           comment section
          </div>
          <div className='p-4'>
            <div className='flex items-center gap-2 '>
                <input
                value={text}
                    onChange={changeEventHandler}
                    type='text'
                    placeholder='Add a comment...'
                    className='w-full outline-none border border-gray-300 p-2 rounded'/>
                    <Button disabled={!text.trim()} onClick={sendMessageHandler} variant="outline" >Send</Button>
            </div>

          </div>
        </div>
    </div>
        </DialogContent>
       </Dialog>
       </nav>
    )
}

export default Commentdialog;
