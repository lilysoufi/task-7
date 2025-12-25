'use client'

import { useState } from "react";
import { DistinationCardProps } from "../Interfaces";
import DistinationCard from "./DistinationCard";
import Image from "next/image";

const DistinationCardSlider = () => {
     const [currentIndex, setCurrentIndex] = useState(0)
     
     let cardsData : DistinationCardProps[] = [
            {
                id: 1,
               image : "/Rectangle 16.png",
               title: "Lucca Bike Tour" ,
               price : "34 €",
               time : "EVERY DAY" ,
               numberOfPeople : "3-10 PP" ,
               description :"A tour of the city and its surroundings led by a professional guide ..."
               
            }
            ,
            {
                id :2 ,
                image : "/Rectangle16(1).png",
               title: "Wine tasting In Tuscany" ,
               price : "34 €",
               time : "MONDAY" ,
               numberOfPeople : "10-30 PP" ,
               description :"The real magic is here where you can enjoy the best Tuscan wine and eat ..."
            }
            ,
            {
                id :3 ,
              image : "/Rectangle 16 (2).png",
              title : "Cinque Terre Tour" ,
              price :"34 €" ,
              time : "TO BE DECIDED",
              numberOfPeople : "10-50 PP",
              description : "Visiting the 5 Terre is a must, and you can never go there enough ..."
            }
            ,
             {
                id :4 ,
               image : "/Rectangle 16 (3).png",
              title : "Siena and Surroundings" ,
              price :"34 €" ,
              time : "TO BE DECIDED",
              numberOfPeople : "5-10 PP",
              description : "Visit the beautiful Siena and the cities that surround it to experience ..."
             }
             ,
              {
                id : 5,
               image : "/Rectangle 16.png",
               title: "Lucca Bike Tour" ,
               price : "34 €",
               time : "EVERY DAY" ,
               numberOfPeople : "3-10 PP" ,
               description :"A tour of the city and its surroundings led by a professional guide ..."
               
            }
            ,
             {
                id :6 ,
                image : "/Rectangle16(1).png",
               title: "Wine tasting In Tuscany" ,
               price : "34 €",
               time : "MONDAY" ,
               numberOfPeople : "10-30 PP" ,
               description :"The real magic is here where you can enjoy the best Tuscan wine and eat ..."
            }
            ,
            {
                id :7 ,
              image : "/Rectangle 16 (2).png",
              title : "Cinque Terre Tour" ,
              price :"34 €" ,
              time : "TO BE DECIDED",
              numberOfPeople : "10-50 PP",
              description : "Visiting the 5 Terre is a must, and you can never go there enough ..."
            }
            ,
             {
                id :8 ,
               image : "/Rectangle 16 (3).png",
              title : "Siena and Surroundings" ,
              price :"34 €" ,
              time : "TO BE DECIDED",
              numberOfPeople : "5-10 PP",
              description : "Visit the beautiful Siena and the cities that surround it to experience ..."
             }
             
            
        ]
     const maxIndex = cardsData.length - 4

  const next = () => setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
  const prev = () => setCurrentIndex((prev) => (prev > 0 ? prev - 1 : maxIndex));

  return (
     <div className="w-full max-w-7xl mx-auto px-4 py-10 mt-50">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-gray-900">Explore Our Popular Destinantions </h2>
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
          className="flex transition-transform duration-500 ease-in-out gap-4"
          style={{ transform: `translateX(-${currentIndex * (100 / 4)}%)` }}
        >
          {cardsData.map((item) => (
            <div key={item.id} className="min-w-[calc(25%-12px)] bg-white rounded-2xl overflow-hidden ">
              <DistinationCard distinationCard={item} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default DistinationCardSlider


