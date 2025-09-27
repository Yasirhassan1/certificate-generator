"use client"
import PrimaryButton from "./PrimaryButton"
import Template from "./Template"
export default function TemplateSection(){
    function formSubmit(formData){
    const name = formData.get("name")
    const date = formData.get("date")
    const signature = formData.get("signature")
    
    alert(date)
    }
    const templatesImgSrc = ["/templates/cer1.svg"]
    return(
        <section className="w-full max-w-5xl p-5 bg-gray-100 border border-gray-400 rounded-md self-center">
        <p>Choose a Template</p>
       {templatesImgSrc.map((cur, ind)=>{
        return <Template key={ind} imgSrc={cur}/>
       })}
       <form className="flex flex-col gap-3" action={formSubmit}>
        <div className="r1 flex flex-col gap-2">
            <label htmlFor="">Name</label>
            <input readOnly name="name" value={"Yasir"} type="text" className="px-3 py-2 border border-gray-400 bg-white rounded-md" />
        </div>
         <div className="r2 flex flex-col gap-2">
            <label htmlFor="">Date</label>
            <input type="date" name="date" className="px-3 py-2 border border-gray-400 bg-white rounded-md" />
        </div>

         <div className="r1 flex flex-col gap-2">
            <label htmlFor="">Signature</label>
            <input type="text" name="signature" value={"Asim"} readOnly className="px-3 py-2 border border-gray-400 bg-white rounded-md" />
        </div>

         <div className="r1 flex flex-col gap-2">
            <label htmlFor="">Details</label>
            <textarea  value={"This certificate is awarded to [Name] in recognition of their successful completion of [Degree/Academic Program Name] on [Date]. "} readOnly name="" id="" rows={4} className="px-3 py-2 border border-gray-400 bg-white rounded-md"></textarea>
        </div>

        <PrimaryButton text={"Generate"}/>
       </form>

        </section>
    )
}