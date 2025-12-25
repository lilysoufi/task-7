import Image from "next/image"
import { StatisticsProps } from "../Interfaces"


const Statistics = ({statisticsProps }: StatisticsProps) => {
  return (
    <div className="flex pl-[350px] mt-[120px] mb-[220px]">
      <Image 
       src="/Group 2.png"
       alt="welcome image"
       width={375}
       height={600}

      />
      <div className="w-175 h-98 ml-50 mt-25">
      <p className="text-[#333333] text-[16px]">{statisticsProps.welcome}</p>
      <h3 className="text-[32px] font-extrabold mt-4 mb-7">{statisticsProps.title}</h3>
      <p className="text-[#333333] text-[18px]">{statisticsProps.paragraph}</p>
      <div className="flex gap-12.5">
        {statisticsProps.statistics.map((statistic) => {
          return (
            <div >
              <p className="text-[#FA8B02] text-[32px] font-bold">{statistic.number}</p>
              <p className="text-[#333333] text-[16px]">{statistic.name}</p>
            </div>
          )
        })}
      </div>
      </div>
    </div>
  )
}

export default Statistics
