import Image from "next/image";
import PrimaryButton from "./PrimaryButton";

export default function HeroSection(){
    return(
        <section className="wrapper flex flex-col px-5 gap-6 items-center mt-16 md:mt-24">
            <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold text-center">Generate Certificate for Free</h1>
            <p className="md:text-xl text-center text-gray-600">Build, edit & customize certificates with 100+ free templates using our certificate creator. <br />
            You can download & print in PDF format to award your students.</p>
           <PrimaryButton text={'Generate Your Certificate'}/>
           <div className="wrap p-3 border-2 rounded-md mt-5 border-gray-200">
           <Image className="w-[300px] md:w-[500px]" src={"/certificate-demo.png"} width={300} height={300} alt="demo-certificate"></Image>
           </div>
        </section>
    )
}