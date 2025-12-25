import Image from "next/image"
import { transportProps } from "../Interfaces"


const TransportCard = ({transport} : transportProps) => {
  return (
    <div>
      <Image 
        src={transport.image}
        alt=""
        width={330}
        height={302}
        />
        <h3 className="font-bold text-[24px]">{transport.title}</h3>
        <p className="text-[18px]">{transport.des}</p>
    </div>
  )
}

export default TransportCard
