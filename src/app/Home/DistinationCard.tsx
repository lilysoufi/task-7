import Image from "next/image"
import type { DistinationCardProps } from "../Interfaces"


const DistinationCard = ( {distinationCard} : DistinationCardProps) => {
  return (
    <div className="w-[320px]">
      <Image
       src = {distinationCard.image} 
       alt = "image"
       width = {330}
       height ={404}
       />
       <h3 className="text-[24px] font-bold mt-4 mb-4">{distinationCard.title}</h3>
       <p className="text-[18px] ">from<span className="text-[#FA8B02] text-[24px] ml-2.5 font-extrabold">{distinationCard.price}</span></p>
       <div className="flex justify-between">
        <div className="flex ">
        <Image 
        src = "/calender.png" 
       alt = "image"
       width = {24}
       height ={24}
       className="mr-2"
        />
        <p className="text-[#FA8B02]">{distinationCard.time}</p>
        </div>
        <div className="flex">
          <Image 
        src = "/Layer 1 (1).png" 
       alt = "image"
       width = {24}
       height ={15}
       className="mr-2"
        />
        <p className="text-[#FA8B02]">{distinationCard.numberOfPeople}</p>
        </div>
       </div>
       <p>{distinationCard.description}</p>
    </div>
  )
}

export default DistinationCard
