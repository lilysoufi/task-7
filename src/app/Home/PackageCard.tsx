import Image from "next/image"
import { PackageProps } from "../Interfaces"


const PackageCard = ({pacakgeProps} : PackageProps) => {
  return (
    <div>
      <Image
      src= {pacakgeProps.image}
          alt="package image"
          width = {340}
          height={340}
      />
      <div className="p-[25px]">
      <h4 className="text-[20px] font-extrabold">{pacakgeProps.title}</h4>
      <div className="flex ">
      <span className="">€</span><p className="text-[#FA8B02] text-[48px]">{pacakgeProps.price}</p><span className="mt-10">/day</span>
      </div>
      {pacakgeProps.packageInfo.map((info) => {
        return (
            <div className="flex gap-3 mb-[16px]">
                <Image
              src= {info.image}
              alt="package image"
              width = {24}
              height={24}
              />
              <p className="text-[18px]">{info.title}</p>

            </div>
        )
      })}
      <button className="text-[#FA8B02] border border-[#FA8B02] w-[290px] h-[47px]  rounded-3xl mt-6 ">{pacakgeProps.button}</button>
    </div>
    </div>
  )
}

export default PackageCard
