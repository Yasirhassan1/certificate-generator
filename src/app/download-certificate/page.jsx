"use client"
import { useSearchParams } from 'next/navigation'
import Image from "next/image"
import { Suspense } from 'react'
import html2canvas from "html2canvas"
import jsPDF from "jspdf"
import { useRef } from 'react'
export default function downloadCertificate(){
  const searchParams = useSearchParams()
   const certificateRef = useRef(null)
 const imgSrc = searchParams.get('imgSrc')
async function handleDownload(){
        const element = certificateRef.current
        if(!element){
            return
        }
        
     const canvas = await html2canvas(element)
     const imgData = canvas.toDataURL('image/png')

    const pdf = new jsPDF('landscape', 'mm', 'a4')
    pdf.addImage(imgData, 'PNG', 10, 10, 280, 180)
    pdf.save('certificate.pdf')
    }
 
      
    function handleChange(event){
       const name = event.target.value;
       
       setName(name)
    }
    return(
       <Suspense fallback={<p>Loading certificate...</p>}>
        <div className="wrapper flex flex-col gap-3 relative   items-center mt-4 py-4">
            <Image ref={certificateRef} className='shadow-2xl' src={imgSrc} width={1000} height={30} alt="template"></Image>
            <input onChange={handleChange}  type="text" className="absolute h-7  text-sm outline-none text-center  w-[160px] top-[87px] left-[70px]" />
              <p  className="text-[8px] px-4 absolute top-[122px]">This certificate is awarded to {name} in recognition of their successful completion of [Degree/Academic Program Name] on [Date]. </p>
            
            <button onClick={handleDownload} className="px-6 py-3 font-semibold rounded-lg bg-gradient-to-br text-xl from-blue-400 to-purple-400 text-white cursor-pointer hover:bg-gradient-to-br hover:from-purple-400 hover:to-blue-400 transition-all duration-200">Download Now</button>
        </div>
        </Suspense>
    )
}