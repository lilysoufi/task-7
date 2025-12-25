import Image from "next/image"
import { transportProps } from "../Interfaces"
import TransportCard from "./TransportCard"


const SpecialOffers = () => {
  let transportCard : transportProps[] = [
    {
       id : 1 ,
       image : "/Rectangle 18 (1).png" ,
       title : "Bike and rickshaw rental" ,
       des : "Book your quality vehicle quickly for an hour or all day!"
    }
    ,
     {
       id : 2 ,
       image : "/Rectangle 19.png" ,
       title : "Guided tour of the countryside" ,
       des : "Live the real Lucchese experience by visiting the suburbs by bike!"
    }
    ,
     {
       id : 3 ,
       image : "/Rectangle 20.png" ,
       title : "Taxi and NCC service" ,
       des : "Do you need not only a bike but also a driver? Then you have found the right place!"
    }
    ,
     {
       id : 4 ,
       image : "/Rectangle 20 (1).png" ,
       title : "Bus Package" ,
       des : "Do you need not only a bike but also a driver? Then you have found the right place!"
    }
  ]
  return (
    <div className="bg-orange-300 w-full h-[450px] relative">
      <div className="">
       
         <Image
          src= "/stock.png"
          alt="background"
          width = {427}
          height={600}
          className="absolute top-[-150] right-80 "
         />
      </div>
      <div className=" w-142 h-82 border border-orange-300 ml-62.5 pt-6">
       <h3 className="text-center text-[32px] font-extrabold mt-7.5 mb-7.5">Get Special Offers for Organizations</h3>
       <p className="text-center text-[18px] ml-10.5 mr-10.5">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
       <button className="bg-[#FA8B02] w-[212px] h-[47px] ml-42.5 border-white rounded-3xl mt-6">Contact Us</button>
      </div>

      <div className="mt-70 ml-62.5 flex gap-7">
        {transportCard.map((tras , index) => {
          return (
            <div key={index} className="w-82.5">
              <TransportCard transport={tras}/>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default SpecialOffers

