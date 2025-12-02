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
 const [isFormOpen, setIsFormOpen] = useState(false)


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

    async function generatePDFForSending() {
  const element = certificateRef.current
  if (!element) return

  const canvas = await html2canvas(element, { scale: 2 })
  const imgData = canvas.toDataURL('image/png')

  const pdf = new jsPDF('landscape', 'mm', 'a4')
  pdf.addImage(imgData, 'PNG', 10, 10, 280, 180)

  const pdfBlob = pdf.output('blob') // ✅ This gives you a Blob you can send
  return pdfBlob
}


async function sendCertificateToEmail(pdfBlob, recieverEmail, recieverName, institude, subject, description) {
  try {
    const formData = new FormData();
    formData.append('pdf', pdfBlob, 'certificate.pdf');
    formData.append('recieverEmail', recieverEmail);
    formData.append('recieverName', recieverName);
    formData.append('institude', institude);
    formData.append('subject', subject);
    formData.append('description', description);

    const res = await fetch('/api/sendEmail', {
      method: 'POST',
      body: formData,
    });

    // Handle non-JSON or empty response safely
    const text = await res.text();
    let result;

    try {
      result = JSON.parse(text);
    } catch {
      throw new Error("Server returned an invalid response.");
    }

    if (result.success) {
      alert("✅ Certificate sent via email!");
    } else {
      alert("❌ Failed: " + (result.error || "Unknown error occurred"));
    }
  } catch (error) {
    alert("❌ Error: " + error.message);
    console.error("Send Email Error:", error);
  }
}

      
    function handleChange(event){
       const name = event.target.value;
       
       setName(name)
    }
async function formSubmit(formData) {
  const recieverEmail = formData.get("recieverEmail")
  const recieverName = formData.get("recieverName")
  const institude = formData.get("institude")
  const subject = formData.get("subject")
  const description = formData.get("description")

  const pdfBlob = await generatePDFForSending()  // ✅ Await the promise
  if (!pdfBlob) {
    alert("❌ Failed to generate PDF")
    return
  }

  await sendCertificateToEmail(pdfBlob, recieverEmail, recieverName, institude, subject, description)
}

    return(
     
        <div  className="wrapper relative py-4 px-4 bg-gray-100 flex flex-col items-center gap-3">
            <form action={formSubmit} className={`absolute z-10 flex flex-col gap-3 top-56 left-24 ${!isFormOpen && "hidden"}`}>
                <input type="email" placeholder='Reciever Email' name='recieverEmail' className='border p-4' />
                <input type="text" placeholder='Reciever Name' name='recieverName' className='border p-4' />
                <input type="text" placeholder='Sender Name/Institude' name='institude' className='border p-4' />
                <input type="text" placeholder='Subject' name='subject' className='border p-4' />
                <input type="text" placeholder='Description' name='description' className='border p-4' />

                <button className="px-6 mx-auto py-3 font-semibold rounded-lg bg-gradient-to-br text-xl from-[#750EF7] to-purple-500 text-white cursor-pointer hover:bg-gradient-to-br hover:from-purple-400 hover:to-blue-400 transition-all duration-200">Send Now</button>

            </form>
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
<button  onClick={()=>{setIsFormOpen(true)}} className="px-6 mx-auto py-3 font-semibold rounded-lg bg-gradient-to-br text-xl from-[#750EF7] to-purple-500 text-white cursor-pointer hover:bg-gradient-to-br hover:from-purple-400 hover:to-blue-400 transition-all duration-200">Send Now</button>

        </div>
      </div>
    )
}