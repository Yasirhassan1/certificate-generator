import Image from "next/image";
import PrimaryButton from "./PrimaryButton";
import Link from "next/link";
export default function HeroSection(){
    return(
        <section className="wrapper flex flex-col lg:flex-row px-5 gap-6 items-center mt-16 md:mt-11 justify-between lg:ml-6   max-w-7xl mx-auto ">
            <div className="leftSide flex flex-col gap-3 lg:w-1/2">
            <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold text-center lg:text-left">Generate Certificate for Free</h1>
            <p className="md:text-xl text-center lg:text-left text-gray-600">Build, edit & customize certificates with 100+ free templates using our certificate creator.
            You can download & print in PDF format to award your students.</p>
           <Link href={`#templateSection`}  className="px-6 py-4 font-semibold w-fit self-center lg:self-start rounded-lg bg-gradient-to-br text-xl from-[var(--primaryColor)] to-purple-500 text-white cursor-pointer hover:bg-gradient-to-br hover:from-purple-400 hover:to-blue-400 transition-all duration-200 mt-3">Generate Your Certificate</Link>
           </div>
           <div className="wrap p-3 border-2 rounded-md mt-5 transition-all duration-300 ease-in-out border-gray-200 self-center">
           <Image className="w-[500px]" src={"/demo-certificate.png"} width={300} height={0} alt="demo-certificate"></Image>
           </div>
        </section>
    )
}