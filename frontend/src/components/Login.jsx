import React, { useState } from 'react';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from 'sonner';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Loader2 } from 'lucide-react';
import { setAuthUser } from './redux/authslice';
import { useDispatch } from 'react-redux';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const[loading,setloading]= useState(false);
    const dispatch = useDispatch();
    const navigate=useNavigate();
    const handleSubmit = async(e) => {
        e.preventDefault();
        console.log("Username:", username);

       
        
        try{ 
              setloading(true);
            
            const res= await axios.post('http://localhost:3000/api/v1/user/login',{username,password},
              {  headers:{
                    'Content-Type':'application/json'
                },withCredentials:true}
            )
            if(res.data.success){
                dispatch(setAuthUser(res.data.user));
                navigate('/');
                toast.success(res.data.message);
            setUsername("");
            setPassword("");
            }
               else{ toast.error(res.data.message|| "Login failed");
            }

        }
        catch(error){
            console.log(error);
        }
    }

    return (
        <div className="flex items-center justify-center w-screen h-screen bg-gradient-to-tr from-green-800 via-pink-500 to-gray-500">
            <form 
                onSubmit={handleSubmit} 
                className='w-80 bg-white/60 backdrop-blur-md rounded-lg p-6 shadow-2xl border flex flex-col gap-4'
            >
                  <div className="flex justify-center">
                    <img 
                        src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" 
                        alt="Instagram Logo"
                        className="w-12 h-12"
                    />
                </div>
                <p className='text-center text-2xl text-gray-800'>Login</p>

                {/* Username Input */}
                <input 
                    type="text" 
                    placeholder="Enter your username" 
                    value={username} 
                    onChange={(e) => setUsername(e.target.value)}
                    className='border-2 text-black placeholder-gray-700 border-gray-800 focus:border-purple-500 focus:outline-none p-2 rounded'
                />

                {/* Password Input with Eye Toggle */}
                <div className="relative">
                    <input 
                        type={showPassword ? "text" : "password"} 
                        placeholder="Enter your password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)}
                        className='border-2 text-black placeholder-gray-700 border-gray-800 focus:border-pink-500 focus:outline-none p-2 rounded w-full pr-10'
                    />
                    <span
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-600"
                    >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </span>
                </div>

                {/* Login Button */}
                {
                loading?(
                    <Button>
                        <Loader2 className='mr-2 h-4 w-4 animate-spin'/>
                        Please wait
                    </Button>
                ):(<button 
                    type="submit" 
                    className='bg-gradient-to-r from-black to-gray-700 text-white font-bold py-4 px-7 rounded-lg shadow-lg hover:from-gray-700 hover:to-black'
                >
                    LOGIN
                </button>)
                }
                

                {/* Signup Section */}
                <div className="text-center">
                    <span className='text-center text-black'>Create New Account?<Link to='/register' className='text-blue-600'>Signup</Link></span>
                </div>
            </form>
        </div>
    );
}

export default Login;
