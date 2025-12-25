'use client'

import Image from "next/image";
import { heroProps } from "../Interfaces";


export default function Hero({heroProps} : heroProps) {
  return (
  
    <div className="bg-[url(/julia.png)]  w-full h-[1000] bg-cover bg-center">
    
        <div className="text-center pt-50 text-white">
        <h2 className="text-[72px] ">Enjoy in the best way!</h2>
       <h4 className="text-[24px] font-bold">Enjoy our services for your trip anytime</h4>
       <div>
        <div className="w-[1383px] h-[208px] border ml-67 mr-67 ">
          <div className="flex pt-5 pl-5">
          <button className="bg-white  text-[#FA8B02] flex justify-center content-center text-center w-[173px] h-[57px] p-3.5 border rounded-t-xl">
            <Image 
            className="m-1"
          src="/ic_baseline-public.svg"
          alt="icon"
          width={24} 
          height={24}
          
          />Public Tours</button>
          <button className="flex bg-[##FFFFFF66] bg-[rgba(0, 0, 0, 0.5);]  text-[#FA8B02] flex justify-center content-center text-center w-[173px] h-[57px] p-3.5 border rounded-t-xl"><img  src="/ic_baseline-public.svg" ></img>Private Tours</button>
        </div>
           <div className="flex p-5 gap-23 w-[1343px] h-[112px] bg-white text-black ml-5">
             {heroProps.map((item) => {
              return (
                <div className="">
                  <div className="flex gap-3">
                     <Image 
                   className="m-1"
                   src={item.image}
                   alt="icon"
                   width={24} 
                   height={24}
                   />
                   <h6 className="text-[18px] font-semibold">{item.title}</h6>
                   </div>
                   <div className="flex gap-5 pl-5">
                   <p className="text-[#333333] text-[18px]">{item.placeholder}</p>
                       <Image
                   className="pt-3"
                   src="/Vector (9).png"
                   alt="icon"
                   width={20} 
                   height={5}
                   />
                   </div>
                </div>
              )
             })}
           </div>
        </div>
       </div>
      </div>
   </div>
    
  )
}
