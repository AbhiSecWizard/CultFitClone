import bgcVideo from "../../assets/videos/backgroundVideo.mp4";
import {MdCultCardContent} from "../../components/cards/MdCultPassCard" 
import { IoChevronDown } from "react-icons/io5"
export const Home = () => {
  return (
    <div className="flex flex-col justify-center items-center">
      <div className="z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src={bgcVideo} type="video/mp4" className="w-fit absolute" />
        </video>
     </div>
     
     <div className="flex relative top-[125px] text-white font-bond justify-center items-center">
        <div className="flex flex-col justify-center items-center gap-10">
            <img src="/src/assets/images/homeImage.webp" alt="" className="h-[200px] w-[400px]" />
            <h1 className="text-4xl font-medium text-center ">
                A fitness movement that is 
                 worth <br/>breaking a sweat for
            </h1>
        <button className="w-[215px] py-[0.59rem] font-bold bg-amber-50 rounded-[5px] text-[#F06055] tracking-[1px]">
            EXPLORE CULTPASS
        </button>
            <IoChevronDown className="cursor-pointer" size={40} />
        </div>
      </div>
      {/* {section cultpass} */}
      <div className="cultpass w-full h-[300px] top-32 bg-[#33363F] flex justify-center items-center">
                   <MdCultCardContent className=""/>
      </div>
    </div>
  );
};
