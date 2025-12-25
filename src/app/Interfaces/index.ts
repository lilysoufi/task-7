

export interface navcontrol {
    nav : string
}

export interface navcontrols {
    nav : navcontrol[]
    loginbutton : string
    signUpButton : string
    icon : string
}

export interface heroProps {
    image : string
    title : string
    placeholder : string 
}

export interface DistinationCardProps {
    id : number
    image : string
    title : string 
    price : string
    time : string
    numberOfPeople : string
    description : string
}
export interface DistinationCards {
    DistinationCards : DistinationCardProps[]
}

export interface transportProps {
    id : number 
    image : string
    title : string 
    des : string
}

export interface StatisticsNumber {
    number : string 
    name : string
}

export interface StatisticsProps {
    image : string
    welcome : string
    title : string
    paragraph : string
    statistics : Array<StatisticsNumber>

}

export interface BikeForm {
    labelName : string 
    placeholder : string
    image? : string
}

export interface PackageSpecial {
    image : string
    title : string
}

export interface PackageProps {
   id : number
   image : string
   title : string
   price : string
   packageInfo :  PackageSpecial[]
   button : string
}

export interface CustomerReview {
    id : number
    image : string
    name: string
    review : string
}


