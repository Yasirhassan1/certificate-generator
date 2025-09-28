"use client"
import { useSearchParams } from 'next/navigation'
import Image from "next/image"
import html2canvas from "html2canvas"
import jsPDF from "jspdf"
import { useRef, useState } from 'react'
export default function downloadCertificate(){
  const searchParams = useSearchParams()
   const certificateRef = useRef(null)
   const [name, setName] = useState("[name]")
 const imgSrc = searchParams.get('imgSrc')


async function handleDownload(){
        const element = certificateRef.current
        if(!element){
            return
        }
        
     const canvas = await html2canvas(element, { scale: 2 })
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
     
        <div  className="wrapper  mt-4 py-4 px-4 bg-gray-100 flex flex-col items-center gap-3">
            <div ref={certificateRef} className='relative flex flex-col gap-3  w-fit items-center'>
            <Image  className='shadow-2xl' src={imgSrc} width={1000} height={30} alt="template"></Image>
            <input placeholder='Example' onChange={handleChange}  type="text" className="absolute h-7  text-4xl font-semibold outline-none text-center   w-[460px] top-[350px] left-[272px]" />
  <textarea
  className={`
    outline-none 
    text-lg 
    px-4 py-2 
    rounded-md 
    w-full max-w-3xl 
    
    text-center
    absolute top-[400px] 
    
  `}
  data-gramm="false"
  rows={3}

  defaultValue={`This certificate is awarded to  in recognition of their successful completion of [Degree/Academic Program Name] on [Date].`}
/>

<input placeholder='12-03-2035' type="text" className='absolute outline-none text-center w-[147px] bottom-[90px] left-[55px]' />
<input placeholder='Ahmed' type="text" className='absolute outline-none text-xl text-center w-[147px] bottom-[90px] right-[55px]' />

            

        </div>
    <button onClick={handleDownload} className="px-6 mx-auto py-3 font-semibold rounded-lg bg-gradient-to-br text-xl from-[#750EF7] to-purple-500 text-white cursor-pointer hover:bg-gradient-to-br hover:from-purple-400 hover:to-blue-400 transition-all duration-200">Download Now</button>
      </div>
    )
}