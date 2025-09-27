"use client"
import Image from "next/image"
import Link from "next/link"
export default function Template({imgSrc}){


    return(
         <Link href={{
            pathname: "/download-certificate",
            query: {imgSrc: "/templates/cer2.svg"}
         }} className={`cer1 shadow-xl flex flex-col gap-3 w-fit`}>
            <div className="inputsContainerOverlay relative">
            <Image  src={imgSrc} width={300} height={30} alt="template-1"></Image>
                
                <p  className="text-[8px] px-4 absolute top-[122px]">This certificate is awarded to [name] in recognition of their successful completion of [Degree/Academic Program Name] on [Date]. </p>
            
            </div>
            
        </Link>
    )
}