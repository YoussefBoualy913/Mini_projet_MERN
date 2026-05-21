import { Route,Routes } from "react-router"
import HomePage from "./pages/HomePage";
import CreatePage from "./pages/CreatePage";
import UserDetailPage from "./pages/UserDetailPage";

const App = () => {
  return (
    <div className="relative h-full w-full" data-theme ="forest">
      <div className="absolute insert-0 -z-10 h-full w-full item-center px-5 py-24 [background:radical-gradient (125%_125%_at_50%_10%,#000_60%,#00FF9D40_100%)])">

      </div>
      <Routes>
         <Route path="/" element ={<HomePage/>} />
         <Route path="/create" element ={<CreatePage/>} />
         <Route path="/user/:id" element ={<UserDetailPage/>} />
      </Routes>
    </div>
  )
}

export default App
