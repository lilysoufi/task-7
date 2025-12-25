'use client'

import Image from "next/image"
import { BikeForm } from "../Interfaces"

const BookBike = ({bikeprops} : BikeForm) => {
  return (
    <div className="relative mt-200 h-170.5 bg-orange-300">
      <h3 className="text-[32px] font-extrabold ml-[492px] pt-15">Book Now Bike</h3>
      <div className="w-[734px] h-[448px] mt-12 ml-[250px] bg-orange-200 rounded-2xl">
         <form className="grid grid-cols-2  pt-[30px] ">
        {bikeprops.map((input) => {
          return (
            <div className="flex flex-col ml-5 mb-[30px]">
          <label className="font-semibold text-[18px] mb-[8px]">{input.labelName}</label>
          <input 
          className="h-10 bg-white w-[318px] h-[50px] rounded-2xl pl-[24px]"
          placeholder={input.placeholder}
          />
          
        
            </div>
          )
        })}
          <button className="bg-[#FA8B02] w-[212px] h-[47px] ml-[260px] border-white rounded-3xl text-white">Book Now</button>
        </form>
      </div>
      <Image
      src= "/bike picture.png"
          alt="background"
          width = {724}
          height={542}
          className="absolute top-[160] right-40 " 
      />
    </div>
  )
}

export default BookBike

