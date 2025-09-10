import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {ChartNoAxesColumn ,Compass, Film,House,LogOut,MessageCircleMore,MessageSquareDot,PlusSquare,Search} from 'lucide-react'
import { toast } from 'sonner'
import axios from 'axios'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
function Leftsidebar() {
    const navigate=useNavigate();
    const {user}=useSelector(store=>store.auth);
    const dispatch = useDispatch();

    const logouthandler=async ()=>{
        try{
            const res=await axios.get("http://localhost:3000/api/v1/user/logout",
                {withCredentials:true});

                if(res.data.success){
                    navigate('/login');
                    toast.success(res.data.message);
                }


        }
        catch(error){
            toast.error(error.response.data.message)
        }
    };
    const sidebarhandler=(textType)=>{
        if(textType=='Logout') logouthandler();
        const sidebaritems=[
    {
        icon:<House/>,text:"Home",link:"/"
    },
    {
        icon:<Search/>,text:"Search",link:"/search"
    },
    {
        icon:<Compass/>,text:"Explore",link:"/explore"
    },
    {
        icon:<Film/>,text:"Reels",link:"/reels"
    },
    {icon:<PlusSquare/>,text:"Create", link:'/create'},
    {
        icon:<MessageCircleMore/>,text:"Message",link:"/chat"
    },
    {
        icon:<MessageSquareDot/>,text:"Notification",link:"/notification"
    },
    {
        icon:<ChartNoAxesColumn />,
        text:'Daily Usage',
        link:""
    },
   { icon:(<Avatar>
    <AvatarImage src="user?.profilepic" />
    <AvatarFallback>CN</AvatarFallback>
    </Avatar>),
    text:"Profile",
    link:"/profile"},
    {icon:<LogOut/>,text:"Logout"}

]

    }
    return (
        <div className="w-70 m h-screen sticky top-0 bg-black text-white flex flex-col border-r border-gray-700 mr-8">
           <div 
           className="mb-6 text-2xl font-bold p-8 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 bg-clip-text text-transparent"
           style={{ fontFamily: 'Pacifico, cursive' }}
           >
           Instagram
           </div>

            {sidebaritems.map((item, index) => (
                <Link
  key={index}
  to={item.link}
  onClick={()=>sidebarhandler(item.text)}
  className="
    group flex items-center gap-3 px-8 py-1 m-3 rounded-lg no-underline
    !text-white visited:!text-white hover:!text-white focus:!text-white
    hover:bg-white/10
    [&_svg]:!text-white
  "
>
  {item.icon}
  <span>{item.text}</span>
</Link>
            ))}
        </div>
    )
}

export default Leftsidebar;
