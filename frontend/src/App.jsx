import { Button } from "@/components/ui/button"
import Signup from "./components/Signup.jsx"
import { LogIn } from "lucide-react"
import Login from "./components/Login.jsx"
import { createBrowserRouter,RouterProvider} from "react-router-dom"
import MainLayout from "./components/MainLayout.jsx"
import Profile from "./components/profile.js"
import Home from "./components/Home.jsx"


const BrowserRouter=createBrowserRouter([
  {
    path:"/",
    element:<MainLayout/>,
    children:[
      {
        path:'/',
        element:<Home/>
      },
      {
        path:'/profile',
        element:<Profile/>
      }
    ]
  },
  {
    path:"/login",
    element:<Login/>
  },
  {
    path:'/register',
    element:<Signup/>
  }
])
function App() {
  return (
    <RouterProvider router={BrowserRouter}/>
  )
}

export default App;