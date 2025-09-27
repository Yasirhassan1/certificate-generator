"use client"
import Image from "next/image"
import { useState } from "react"
export default function Template({imgSrc}){
    const [isActive, setIsActive] = useState(false)
    return(
         <div className={`cer1 p-2 border-2 border-gray-300 w-fit ${!isActive && "hover:border-gray-400"}  ${isActive && "border-green-500 border-3"}`} onClick={()=>{setIsActive(true)}}>
            <Image src={imgSrc} width={300} height={30} alt="template-1"></Image>
        </div>
    )
}