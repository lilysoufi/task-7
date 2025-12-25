import { PackageProps } from "../Interfaces"
import PackageCard from "./PackageCard"


const PopularPackages = () => {
    let pacakgeData : PackageProps[] = [
    {
      id : 1,
      image : "/Rectangle 21.png" ,
      title : "BIKE / RICKSHAW" ,
      price : "10" ,
      packageInfo : [
        {
          image : "/icon_one day.png",
          title : "Your bike for a day"
        }
        ,
         {
          image : "/icon_map.png",
          title : "City App"
        }
        ,
         {
          image : "/icon_city map.png",
          title : "Discount on Rickshaw"
        }
        ,
         {
          image : "/icon_support.png",
          title : "Guaranteed Support"
        }
        
      ],
      button : "Book Now"
    }
    ,
    {
      id : 2,
      image : "/Rectangle 21 (1).png" ,
      title : "BIKE TOURS" ,
      price : "30" ,
      packageInfo : [
        {
          image : "/icon_one day.png",
          title : "A Mountain Bike Included"
        }
        ,
         {
          image : "/icon_map.png",
          title : "A Guide For You"
        }
        ,
         {
          image : "/icon_city map.png",
          title : "Bottle of water"
        }
        ,
         {
          image : "/icon_support.png",
          title : "Guaranteed Support"
        }
        
      ],
      button : "Book Now"
    }
    ,
    {
      id : 3,
      image : "/Rectangle 21 (2).png" ,
      title : "BUS TRIPS" ,
      price : "45" ,
      packageInfo : [
        {
          image : "/icon_one day.png",
          title : "Park ticket"
        }
        ,
         {
          image : "/icon_map.png",
          title : "Return bus"
        }
        ,
         {
          image : "/icon_city map.png",
          title : "Companion"
        }
        ,
         {
          image : "/icon_support.png",
          title : "Guaranteed Support"
        }
        
      ],
      button : "Book Now"
    },
    {
      id : 4,
      image : "/Rectangle 21 (3).png" ,
      title : "TRANSFER" ,
      price : "10" ,
      packageInfo : [
        {
          image : "/icon_one day.png",
          title : "Personal Driver"
        }
        ,
         {
          image : "/icon_map.png",
          title : "Wherever You Want"
        }
        ,
         {
          image : "/icon_city map.png",
          title : "At the best price"
        }
        ,
         {
          image : "/icon_support.png",
          title : "Guaranteed Support"
        }
        
      ],
      button : "Book Now"
    }
  ]
  return (
    <div className="p-62.5">
      <h3 className="text-[32px] font-extrabold mb-15">The Most Popular Packages</h3>
      <div className="flex gap-5">
      {pacakgeData.map((package1) => {
        return (
            <div>
                <PackageCard pacakgeProps={package1}/>
            </div>
        )
      })}
      </div>
    </div>
  )
}

export default PopularPackages
