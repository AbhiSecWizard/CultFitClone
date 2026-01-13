import { Routes, Route } from "react-router-dom"
import { Home } from "../pages/Home/Home"
import { Fitness } from "../pages/Fitness/Fitness"
import { Store } from "../pages/Store/Store"
import { Sports } from "../pages/Sports/Sports"
export const AppRouters = () => {
  return (
    <Routes>

      <Route path="/" element={<Home/>}/>
      <Route path="/fitness" element={<Fitness />}/>
      <Route path="/sports" element={<Sports/>}/>
      <Route path="/store" element={<Store/>} />
    </Routes>
  )
}
