import { ArrowLeftIcon } from "lucide-react";
import { useState } from "react"
import { Link,useNavigate } from "react-router";
import toast  from "react-hot-toast";
import api from "../lib/axios";

const CreatePage = () => {
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [loading,setloading] = useState(false);
  
  const navigate = useNavigate();

  const handleSubmit = async (e)  => {

  e.preventDefault()
   
  if (!name.trim() ||  !email.trim()) {
    toast.error("all fields are required");
    return;
  }
    setloading(true)
    try {
      
      await api.post("/users",
        {
          name,
          email,
        }
      );
      toast.success("User created successufully");
      navigate("/");

    } catch (error) {
      if (error.response.status === 429) {
        toast.error("Slow down! your creatin user too fast",
          {
            duration:4000,
          
          }
        );
      }else
        {

          toast.error("Errur creating user",error)
        }
    } finally {
      setloading(false);
    }
  }

  


  return (
    <div className="min-h-screen bg-base-200"  data-theme="coffee">
    <div className="container mx-auto px-4 py-8">
         <div className="max-w-2xl mx-auto">
             <Link to={"/"} className="btn btn-ghost mb">
               <ArrowLeftIcon className="size-5"/>
               Back to users
             </Link>

             <div className="card bg-base-100">
                  <div className="card-body">
                    <h2 className="card-title text-2xl mb-4">
                      
                    </h2>
                    
                    <form onSubmit= {handleSubmit}>
                        <div className="from-control mb-4">
                           <label htmlFor="" className="label">
                              <span className="label-text">name</span>
                           </label>
                           <input type="text" placeholder="user name" 
                           className="input input-bordered"
                           value={name} onChange={(e)=> setName(e.target.value)}>
                                
                           </input>
                        </div>

                        <div className="from-control mb-4">
                           <label htmlFor="" className="label">
                              <span className="label-text">email</span>
                           </label>
                           <input type="text" placeholder="user email" 
                           className="input input-bordered"
                           value={email} onChange={(e)=> setEmail(e.target.value)}>
                                
                           </input>
                        </div>

                        <div className="card-actions justify-end">
                              <button type="submit" className="btn btn-primary" disabled={loading}>
                                  {loading ? "Creating...": "Create User"}
                              </button>
                        </div>
                    </form>
                  </div>
             </div>
         </div>
    </div>
    </div>
  )
}

export default CreatePage
