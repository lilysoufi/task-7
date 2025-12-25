
import Navbar from "./Home/Navbar";
import Hero from "./Home/Hero";
import { BikeForm, heroProps } from "./Interfaces";
import Explore from "./Home/Explore";
import SpecialOffers from "./Home/SpecialOffers";
import BookBike from "./Home/BookBike";
import PopularPackages from "./Home/PopularPackages";
import CustomersReview from "./Home/CustomersReview";


export default function Home() {
    let navs = [ 
    {
      nav : "Home" 
    },
    {
      nav :  "About Us" 
    }
    ,
    {
      nav: "Tour Packages" 
    }
    ,
    {
      nav :"Contact Us"
    }
    
  ]

  let navcontrols  = [
    {
      icon : "/logo (2).png",
      loginbutton : "Login" ,
      signUpButton : "Sign Up" ,
      nav : navs
    }
  ]
  
  let heroTour : heroProps[] = [
    {
      image : "/icon_private tours.png",
      title  : "Number of people" ,
      placeholder : "Choose number"
    }
    ,
       {
      image : "/Vector (8).png",
      title  : "Date" ,
      placeholder : "Choose Date"
    }
    ,
       {
      image : "/system-uicons_clock (1).png",
      title  : "Time" ,
      placeholder : "Choose Time"
    }
    ,
       {
      image : "/icon _tour.png",
      title  : "Tour" ,
      placeholder : "Select Tour"
    }
    ,
       {
      image : "/icon_car.png",
      title  : "Transportation" ,
      placeholder : "Select Transportation"
    }
    
  ]
  
  
  let statistics : statisticsNumber = [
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
  let statisticsData : statisticsProps = [
    {
      image : "/Group 2.png",
      welcome : "WELCOME TO OUR SITE!",
      title : "We are the best company for your visit" ,
      paragraph : "After decades of experience, and a whole life in Lucca, we offer you the most complete tourism service in the city. In addition to having bikes and rickshaws to have as much fun as you want, you have the choice of tour guides with whom to tour and drivers for your every need! We offer packages in the way that you get the most at the lowest price. Book with us and we will always be available for you!" ,
      statistics : statistics
    }
  ]

  let bikeForm : BikeForm[] = [
    {
      labelName : "Name and Surname" ,
      placeholder : "Enter your name and surname"
    }
    ,
    {
      labelName : "Email Address" ,
      placeholder : "Enter your email address",
      image : ""
    }
    ,
    {
      labelName : "Telephone Number" ,
      placeholder : "Enter your telephone number",
      image : ""
    }
    ,
    {
      labelName : "Service Type" ,
      placeholder : "Select the service types",
      image : "/Vector (7).png"
    }
    ,
    {
      labelName : "Date" ,
      placeholder : "Select the date",
      image : "/calendar-month (1).png"
    }
    ,
    {
      labelName : "Time" ,
      placeholder : "Select the time",
      image : "/system-uicons_clock.png"
    }
  ]
  

  return (
    <div className="">
      <main >
       
        <Navbar 
        icon = "/logo (2).png" 
        loginbutton="Login"
        signUpButton="Sign Up"
        nav={navs}
        />
        <Hero heroProps={heroTour}/>
        <Explore />
      
        <SpecialOffers />
        
        <BookBike bikeprops={bikeForm} />
        <PopularPackages />
        <CustomersReview />
      
      </main>
    </div>
  );
}
