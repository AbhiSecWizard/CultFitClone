import { NavLink } from "react-router-dom"
import mdLogo from "../../assets/images/mdLogo.png"
import { SlLocationPin } from "react-icons/sl";
import { CiUser } from "react-icons/ci";
import { PiShoppingCartThin } from "react-icons/pi";
export const MdNavbar = ()=>{
  const text = "Bangaluru"
    return (
        <nav className="flex justify-between items-center -mt-2.5
            inset-shadow-[0_80px_50px_-30px_#12151F] z-10 relative pr-3">
            <div className="ml-24 mr-28">
              <NavLink to="/"><img width={100} src={mdLogo} alt=""/></NavLink>
            </div>
            <div className="flex gap-12 font-bold uppercase text-[18px] text-[#FFFFFF]">
              <NavLink to="/fitness">Fitness</NavLink>
              <NavLink to="/store">Store</NavLink>
              <NavLink to="/sports">Sports</NavLink>                                      
            </div>
            <div className="flex gap-2 cursor-pointer">
              <div className="flex gap-2.5 px-2 hover:bg-[rgba(255,255,255,0.2)] rounded  transition py-1.5  items-center justify-center ">
                <div className="truncate  w-fit">
                  <h1 className="uppercase text-gray-400 text-xl">
                    {text.length > 5 ? text.slice(0,5)+" ...":text}
                  </h1>
                </div>
                <SlLocationPin size={30} color="white"/>
              </div>
             <h1 className="px-3.75 py-1.25 text-white font-bold text-[20px] border-[3px] rounded-[5px] border-gray-200 hover:border-gray-400 transition cursor-pointer ">
                       GET APP
             </h1>
              <NavLink to="/sports"><div className="flex items-center text-center border-4 rounded-full justify-center border-white h-10 w-10 bg-white"><CiUser size={30}  strokeWidth={1}/></div></NavLink>
              <NavLink to="">                           
                <PiShoppingCartThin size={40} strokeWidth={10} color="white"/>
              </NavLink>
            </div>
        </nav>
    )
}