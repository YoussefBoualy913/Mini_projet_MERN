import {UserIcon} from "lucide-react"
import { Link } from "react-router"

const UsersNotfound = () => {
  return (
    <div className="flex flex_col items-center justify-center py-16 space-y-6 max-w-md mx-auto text-center">
          <div className="bg-primary/10 rounded-full p-8">
               <UserIcon className="size-10 text-primary"></UserIcon>
          </div>
          <h3 className="text-2xl font-bold">
             No user yet 
          </h3>


          <Link to ="/create" className="bnt btn-primary">
          Create your first user
          </Link>
    </div>
  )
}

export default UsersNotfound
