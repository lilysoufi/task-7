import {StatisticsNumber, StatisticsProps } from "../Interfaces"
import DistinationCardSlider from "./DistinationCardSlider"
import Statistics from "./Statistics"


const Explore = () => {
     let statistics : StatisticsNumber[] = [
        {
          number : "20+" ,
          name : "Years Experience"
        }
        ,
        {
          number : "100+" ,
          name : "Happy Customer"
        }
        ,
         {
          number : "15+" ,
          name : "Choice of Services"
        }
        ,
          {
          number : "10+" ,
          name : "Professional Guides"
        }
      ]
      let statisticsData  = 
        {
          image : "/Group 2.png",
          welcome : "WELCOME TO OUR SITE!",
          title : "We are the best company for your visit" ,
          paragraph : "After decades of experience, and a whole life in Lucca, we offer you the most complete tourism service in the city. In addition to having bikes and rickshaws to have as much fun as you want, you have the choice of tour guides with whom to tour and drivers for your every need! We offer packages in the way that you get the most at the lowest price. Book with us and we will always be available for you!" ,
          statistics : statistics
        }
      
  return (
    <div>
      <DistinationCardSlider />
      <Statistics statisticsProps={statisticsData} />
    </div>
  )
}

export default Explore
