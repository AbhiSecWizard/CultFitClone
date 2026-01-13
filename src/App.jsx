import { AppRouters } from "./routes/AppRouter"
import { MdNavbar } from "./components/layout/MdNavbar"
export const App = ()=>{
  return (
    <div>
      <MdNavbar/>
      <AppRouters/>
    </div>
  )
}