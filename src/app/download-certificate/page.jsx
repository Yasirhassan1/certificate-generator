"use client"
import { useSearchParams } from 'next/navigation'
import Image from "next/image"
import html2canvas from "html2canvas"
import jsPDF from "jspdf"
import { useRef, useState } from 'react'
import dotenv from "dotenv"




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

    function handleSendNow(){
        /**
 *
 * This call sends a message to the given recipient with attachment.
 *
 */

	const mailjet = require ('node-mailjet').connect(process.env.API_KEY)
const request = mailjet
	.post("send", {'version': 'v3.1'})
	.request({
		"Messages":[
				{
						"From": {
								"Email": "yasuhassan7896@gmail.com",
								"Name": "Yasir"
						},
						"To": [
								{
										"Email": "yasirhassan763@gmail.com",
										"Name": "dont know"
								}
						],
						"Subject": "Your email flight plan!",
						"TextPart": "Dear passenger 1, welcome to Mailjet! May the delivery force be with you!",
						"HTMLPart": "<h3>Dear passenger 1, welcome to <a href=\"https://www.mailjet.com/\">Mailjet</a>!</h3><br />May the delivery force be with you!",
						"Attachments": [
								{
										"ContentType": "text/plain",
										"Filename": "test.txt",
										"Base64Content": "VGhpcyBpcyB5b3VyIGF0dGFjaGVkIGZpbGUhISEK"
								}
						]
				}
		]
	})
request
	.then((result) => {
		console.log(result.body)
	})
	.catch((err) => {
		console.log(err.statusCode)
	})
    }
 
      
    function handleChange(event){
       const name = event.target.value;
       
       setName(name)
    }


    return(
     
        <div  className="wrapper py-4 px-4 bg-gray-100 flex flex-col items-center gap-3">
            <div ref={certificateRef} className='relative flex flex-col gap-3  w-fit items-center'>
            <Image  className='shadow-2xl' src={imgSrc} width={1000} height={30} alt="template"></Image>
            <input required placeholder='Example' onChange={handleChange}  type="text" className="absolute h-11 text-4xl font-semibold outline-none text-center   w-[460px] top-[344px] left-[272px]" />
 <div
  contentEditable
  suppressContentEditableWarning
  data-gramm="false"
  className={`
    absolute top-[400px] left-[100px]
    w-[800px] text-lg text-center bg-transparent 
    outline-none 
    whitespace-pre-wrap break-words
  `}
>
  This certificate is awarded to {name} in recognition of their successful completion of [Degree/Academic Program Name] on [Date].
</div>

<input required placeholder='12-03-2035' type="text" className='absolute outline-none h-9 text-center w-[147px] bottom-[90px] left-[55px]' />
<input required placeholder='Ahmed' type="text" className='absolute outline-none h-9 text-xl text-center w-[147px] bottom-[90px] right-[55px]' />

            

        </div>
        <div className="containeer flex gap-4">
<button onClick={handleDownload} className="px-6 mx-auto py-3 font-semibold rounded-lg bg-gradient-to-br text-xl from-[#750EF7] to-purple-500 text-white cursor-pointer hover:bg-gradient-to-br hover:from-purple-400 hover:to-blue-400 transition-all duration-200">Download Now</button>
<button onClick={handleSendNow} className="px-6 mx-auto py-3 font-semibold rounded-lg bg-gradient-to-br text-xl from-[#750EF7] to-purple-500 text-white cursor-pointer hover:bg-gradient-to-br hover:from-purple-400 hover:to-blue-400 transition-all duration-200">Send Now</button>

        </div>
      </div>
    )
}