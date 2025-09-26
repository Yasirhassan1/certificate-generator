import Link from "next/link"
import Image from "next/image"
export default function Header(){
    return(
        <header className="flex h-[56px] border-b border-gray-200 shadow items-center px-5">
            <nav className="flex justify-between w-full flex-wrap">
            <Link href="/" className="text-xl md:text-2xl lg:text-3xl font-mono">MyCerti</Link>

             <div className="center flex gap-5 items-center">
                <Link href={"/"}>Case Studies</Link>
                <Link href={"/"}>Demo Tools</Link>
                <Link href={"/"}>API Documentation</Link>
                <Link href={"/"}>Pricing</Link>
             </div>

             <div className="signUpContainers flex gap-3  items-center">
                <Link href={"/"} className="px-3 rounded-full border text-sm py-2 border-gray-200 flex items-center gap-2 hover:shadow-xl hover:scale-105 transition duration-200">
                <Image width={20} height={20} src="/logo.png" alt="" />
                Join with Google
                </Link>
                <Link href={"/"} className="bg-gradient-to-br from-blue-400 to-blue-600 py-1 px-3 rounded-md text-white hover:scale-105 transition duration-200">Sign up</Link>
             </div>
            </nav>
            
        </header>
    )
}