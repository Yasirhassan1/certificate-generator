"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"


export default function Header(){
    const [menuOpen, setMenuOpen] = useState(false)
    return(
        <header className={`flex min-h-[56px] border-b fixed bg-white w-full  z-50 transition-all duration-300 border-gray-200 shadow items-center px-5 py-3 ${menuOpen && "flex-col"}`} onScroll={()=>{setMenuOpen(false)}}>
            <nav className={`flex justify-between w-full flex-wrap`}>
            <Link href="/" className="h-fit self-center">
            <Image className="w-[70px] md:w-[100px]" width={100} height={0} src={"/logoo.svg"} alt="logo"></Image>
            </Link>

             <div className={`center hidden md:flex gap-6 items-center`}>
                <Link className="hover:text-[var(--primaryColor)]" href={"/"}>Case Studies</Link>
                <Link className="hover:text-[var(--primaryColor)]" href={"/"}>Demo Tools</Link>
                <Link className="hover:text-[var(--primaryColor)]" href={"/"}>API Documentation</Link>
                <Link className="hover:text-[var(--primaryColor)]" href={"/"}>Pricing</Link>
             </div>

             <div className="signUpContainers flex gap-3  items-center">
                <Link href={"/"} className="px-3 rounded-full border text-xs py-2 hidden border-[#750EF7] md:flex items-center gap-2 hover:shadow-xl hover:scale-105 transition duration-200">
                <Image width={20} height={20} src="/logo.png" alt="" />
                Join with Google
                </Link>
                <div className="wrapper gap-5 md:gap-0 flex">
                <Link href={"/"} className="bg-gradient-to-br flex items-center justify-center from-[var(--primaryColor)] to-purple-500 py-1 px-3 rounded-md text-white hover:scale-105 transition duration-200">Sign up</Link>
                <button className={`${menuOpen ? "hidden": "block"}`} onClick={()=>{setMenuOpen(!menuOpen)}}>
                <svg className="w-5 md:hidden" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>
                </button>

                <button className={`${menuOpen ? "block": "hidden"}`} onClick={()=>{setMenuOpen(!menuOpen)}}>
                <svg className="w-8 md:hidden" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M320 112C434.9 112 528 205.1 528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112zM320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576zM231 231C221.6 240.4 221.6 255.6 231 264.9L286 319.9L231 374.9C221.6 384.3 221.6 399.5 231 408.8C240.4 418.1 255.6 418.2 264.9 408.8L319.9 353.8L374.9 408.8C384.3 418.2 399.5 418.2 408.8 408.8C418.1 399.4 418.2 384.2 408.8 374.9L353.8 319.9L408.8 264.9C418.2 255.5 418.2 240.3 408.8 231C399.4 221.7 384.2 221.6 374.9 231L319.9 286L264.9 231C255.5 221.6 240.3 221.6 231 231z"/></svg>
                </button>
             </div>
             </div>
            </nav>


             <div className={`center gap-5 items-center w-full mt-5 ${menuOpen ? "flex flex-col self-start items-start": "hidden"}`}>
                <Link className="w-full" href={"/"}>Case Studies</Link>
                <Link className="w-full" href={"/"}>Demo Tools</Link>
                <Link className="w-full" href={"/"}>API Documentation</Link>
                <Link className="w-full" href={"/"}>Pricing</Link>
                  <Link href={"/"} className="px-3 mt-2 rounded-full border text-sm py-2 self-center border-gray-200 flex items-center gap-2 hover:shadow-xl hover:scale-105 transition duration-200">
                <Image width={20} height={20} src="/logo.png" alt="" />
                <p>Join with Google</p>
                
                </Link>
             </div>
            
        </header>
    )
}