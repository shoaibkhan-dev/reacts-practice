import { Routes, Route, Outlet } from "react-router-dom";
import Home from "./components/Home/Home"
import Login from "./components/Login/Login";
import PrivateRoutes from "./Routes/PrivateToutes/PrivateRoutes/";
import RedirectIfAuthenticated from "./Routes/RedirectIfAuthenticated/RedirectIfAuthenticated";


function App(){
  return(
    <>
    <Routes>
       <Route element={<PrivateRoutes />}>
       <Route element={<Outlet />}>
       <Route path="/" element={<Home />} />
       <Route path="about" element={<div>About page</div>} />
     <Route path="/users">
    <Route index element={<div>Users page</div>}/>
    <Route path=":id" element={<div>User detail page</div>}/>
     </Route>
      </Route>
    </Route>
    <Route element={<RedirectIfAuthenticated />}> 
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<div>Registration Page</div>} />
    </Route>
      <Route path="*" element={<div>Not Found...</div>} />
    </Routes>
      
    </>
  )
}

export default App;