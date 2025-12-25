import Image from "next/image"
import Link from "next/link"
import {  navcontrols } from "../Interfaces"



const Navbar = ({icon , nav , loginbutton, signUpButton} : navcontrols) => {
  return (
    <div className="absolute top-0 text-white text-[20px] font-semibold xl:pl-62.5 xl:pr-62.5 xl:mt-5 xl:flex xl:justify-between">
 

         <Image
                  src={icon}
                  alt="Next.js logo"
                  width={133}
                  height={130}
                  priority
                  className="mr-[280px]  "
                />
          
        <ul className="flex gap-[40px] justify-center pt-2 mr-[170px] ">
            <li><Link href=""></Link>Home</li>
            <li><Link href=""></Link>About Us</li>
            <li><Link href=""></Link>Tour Packages</li>
            <li><Link href=""></Link>Contact Us</li>
        </ul>
        <ul className="flex justify-center">
            <li className="pt-2 mr-7"><Link href=""></Link>{loginbutton}</li>
            <button className="w-42 h-11.75 border-white rounded-3xl bg-[#FA8B02] text-white"><Link href=""></Link>{signUpButton}</button>
        </ul>
   </div>
  )
}

export default Navbar

