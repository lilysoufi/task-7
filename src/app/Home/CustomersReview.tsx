'use client'

import { useState } from "react";
import { CustomerReview } from "../Interfaces"
import Image from "next/image";

const CustomersReview = () => {
    const [index, setIndex] = useState(0)
    let reviewData : CustomerReview[] = [
        {
            id: 1 ,
            image : "/Ellipse 4.png" ,
            name : "Lyod Gomez" ,
            review : "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itself, because it is pleasure"
        } ,
         {
            id: 1 ,
            image : "/Ellipse 4.png" ,
             name : "Lyod Gomez" ,
            review : "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itself, because it is pleasure"
        }
        ,
         {
            id: 1 ,
            image : "/Ellipse 4.png" ,
             name : "Lyod Gomez" ,
            review : "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itself, because it is pleasure"
        }
        ,
         {
            id: 1 ,
            image : "/Ellipse 4.png" ,
             name : "Lyod Gomez" ,
            review : "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itself, because it is pleasure"
        }
    ]
    
  const maxIndex = reviewData.length - 2

  const next = () => setIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
  const prev = () => setIndex((prev) => (prev > 0 ? prev - 1 : maxIndex));
  return (
    <div>
       <div className="w-full max-w-5xl mx-auto px-4 py-16 ">
      <div className="flex items-end justify-between mb-10">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Happy Customers Says</h2>

        </div>
         <div className="flex gap-2">
                  <button onClick={prev} className="w-12.5 h-12.5 bg-[#EFEFEF] rounded-full p-3.5 ">
                     <Image
                            src = "/Vector (5).png" 
                           alt = "image"
                           width = {14}
                           height ={7} 
                          />
                  </button>
                  <button onClick={next} className="w-12.5 h-12.5 bg-[#FA8B02] rounded-full p-4 hover: ">
                     <Image
                            src = "/Vector (6).png" 
                           alt = "image"
                           width = {14}
                           height ={7} 
                          />
                  </button>
                </div>
      </div>

      <div className="relative overflow-hidden">
        <div 
          className="flex transition-transform duration-500 ease-in-out gap-6"
          style={{ transform: `translateX(-${index * 50}%)` }} 
        >
          {reviewData.map((item) => (
            <div 
              key={item.id} 
              className="min-w-[calc(50%-12px)]  p-8 rounded-2xl border border-gray-100 shadow-sm"
            >
            <div className="flex flex-col items-center gap-4 text-[18px]">
                <img 
                  src={item.image} 
                  alt="profile image"
                  className="w-12 h-12 rounded-full   "
                />
               <h5>{item.name}</h5>
              </div>
              <Image
                  src="/Layer 2 (3).png"
                  alt = ""
                  width = {40}
                  height={28}
                  />
              <p className="text-[#333333] mb-8">
                {item.review}
              </p>
              <Image
                  src="/Layer 2 (3).png"
                  alt = ""
                  width = {40}
                  height={28}
                  className="ml-88"
                  />

           
            </div>
          ))}
        </div>
      </div>
    </div>
    </div>
  )
}

export default CustomersReview
