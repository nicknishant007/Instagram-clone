import axios from "axios";
import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";


const Signup = () => {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const[loading,setloading]=useState(false);
  const navigate=useNavigate();
  const [isFocused, setIsFocused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [error, setError] = useState("");

  const showRules = isFocused || isHovered;

  const rules = [
    { id: "len", label: "At least 8 characters", valid: password.length >= 8 },
    { id: "upper", label: "At least one uppercase letter", valid: /[A-Z]/.test(password) },
    { id: "lower", label: "At least one lowercase letter", valid: /[a-z]/.test(password) },
    { id: "num", label: "At least one number", valid: /[0-9]/.test(password) },
    { id: "spec", label: "At least one special character", valid: /[^A-Za-z0-9]/.test(password) },
  ];

  const allRulesValid = rules.every((r) => r.valid);
  const passwordsMatch = password === confirmPassword;

  const handleSubmit = async(e) => {
    e.preventDefault();
    if (!passwordsMatch) {
      setError("Passwords do not match!");
      return;
    }
    setError("");

     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Invalid email format");
      return;
    }
    
    
    try{
        setloading(true);
        const res= await axios.post('http://localhost:3000/api/v1/user/register',{username:username.trim(),email:email.trim(),password},
            {  headers:{
                    'Content-Type':'application/json'
                },withCredentials:true}
            );
            if(res.data.success){
              navigate('/');
                toast.success(res.data.message|| "Account Created");
            setEmail("");
            setUsername("");
            setPassword("");
            setConfirmPassword("")}
               else{ toast.error(res.data.message||"Something went wrong");
            }
        
    }
    catch(error){
        console.log(error)
    } finally{
        setloading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-tr from-green-600 via-pink-500 to-purple-300 flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="w-80 bg-white/60 backdrop-blur-md rounded-lg p-6 shadow-2xl border flex flex-col gap-4"
      >
        {/* Logo */}
        <div className="flex justify-center">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png"
            alt="logo"
            className="w-16 h-16"
          />
        </div>

        <h2 className="text-center text-2xl text-gray-800 font-semibold">SIGNUP</h2>

        {/* Email */}
        <input
          type="email"
          placeholder="Email Id"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border-2 p-2 rounded placeholder-gray-600 text-gray-800 focus:outline-none focus:border-pink-500"
          required
        />

        {/* Username */}
        <input
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border-2 p-2 rounded placeholder-gray-600 text-gray-800 focus:outline-none focus:border-pink-500"
          required
        />

        {/* Password */}
        <div
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className="border-2 text-black placeholder-gray-700 border-gray-800 focus:border-pink-500 focus:outline-none p-2 rounded w-full pr-10"
            required
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-600 bg-transparent"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>

          {showRules && (
            <div className="absolute left-0 top-full mt-2 w-full bg-white/95 border rounded p-3 text-sm shadow z-20">
              <ul className="space-y-1">
                {rules.map((r) => (
                  <li
                    key={r.id}
                    className={`flex items-center gap-2 ${r.valid ? "text-green-600" : "text-gray-600"}`}
                  >
                    <span className="w-4">{r.valid ? "✓" : "•"}</span>
                    <span>{r.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Confirm Password */}
        <div className="relative">
          <input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Rewrite your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="border-2 text-black placeholder-gray-700 border-gray-800 focus:border-pink-500 focus:outline-none p-2 rounded w-full pr-10"
            required
          />
          <span
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-600 bg-transparent"
          >
            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
          {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
        </div>

        {/* Signup Button */}
        <button
          type="submit"
          disabled={!email || !username || !password || !confirmPassword || !allRulesValid || !passwordsMatch}
          className={`mt-1 p-3 rounded-lg font-bold shadow-lg transition 
            ${email && username && password && confirmPassword && allRulesValid && passwordsMatch
              ? "bg-gradient-to-r from-black to-gray-700 text-white hover:from-gray-700 hover:to-black"
              : "bg-gray-400 text-gray-200 cursor-not-allowed"}`}
        >
          SIGNUP
        </button>
      </form>
    </div>
  );
};

export default Signup;
