import { useState } from "react"
import { useEffect } from "react"
import Navbar from "../components/Navbar"
import RateLimitedUI from "../components/RateLimitedUI";
import toast from "react-hot-toast"
import UserCard from "../components/UserCard";
import api  from "../lib/axios";
import UsersNotfound from "../components/UsersNotfound"

const HomePage = () => {
  const [isRateLimited, setisRateLimited] = useState(false);
  const [users ,setUsers] =  useState(true);
  const [loading ,setloading] =  useState(true);

   useEffect(() => {
    const fetchUsers = async () =>{
      try {
            const res = await api.get("/users") ;
            console.log(res.data);
            setUsers(res.data);
           
      } catch (error) {
        console.log("errur de fetching data",error);
        if (error.response.status === 429) {
          setisRateLimited(true);
        }else
          {
              toast.error("faild to load notes");
          }
        
      } finally{
        setloading(false)
      }
    }
    fetchUsers();
   },[])


  return (
  

    <div className="min-h-screen" data-theme="coffee">
      <Navbar/>
      {isRateLimited &&  <RateLimitedUI />}

      <div className="max-w-7xl mx-auto p-4 mt-6">
               {loading && <div className="text-center text-primary p-10">loading users...</div>}
        

              {users.length === 0 && !isRateLimited && <UsersNotfound/>}



         {users.length >  0 && !isRateLimited && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {
              users.map((user)=>(

               <UserCard key ={user._id} user= {user} setUsers ={setUsers}/>
              )
              )
            }
          
          </div>
         )}      
      </div>
    </div>
  )
}

export default HomePage
