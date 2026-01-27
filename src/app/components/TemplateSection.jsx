"use client"
import Template from "./Template"
export default function TemplateSection(){
    function formSubmit(formData){
    const name = formData.get("name")
    const date = formData.get("date")
    const sigature = formData.get("signature")
    
    alert(date)
    }
    const templatesImgSrc = [
        "/templates/cer2.svg",
        "/templates/cer3.svg",
        "/templates/cer2.svg",
        "/templates/cer2.svg",
        "/templates/cer2.svg",
        "/templates/cer2.svg",
    ]
    return(
        <section id="templateSection" className="w-full max-w-5xl p-5 bg-gray-100 border border-gray-400 rounded-md self-center">
        <p>Choose a Template</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 md:grid-cols-3 gap-4 place-items-center gap-x-0 mt-5">
       {templatesImgSrc.map((cur, ind)=>{
        return <Template key={ind} imgSrc={cur}/>
       })}
       </div>


        </section>
    )
}