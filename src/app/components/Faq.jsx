"use client"
import { useState } from "react"

export default function Faq({question, answer}){
    const [isOpen, setIsOpen] = useState(false)
    function handleClick(){
        setIsOpen((prev)=> !prev)
        
    }
    return <div className="faq flex flex-col gap-2 bg-white border  border-purple-200 p-3 rounded-lg transition-all duration-200">
        <div className="box flex gap-3 w-[70%] justify-between items-center">
            <p className={`font-semibold  ${isOpen && "text-[var(--primaryColor)]"} duration-200 transition-all w-full text-lg cursor-pointer`} onClick={handleClick}>{question}</p>
            <p>{isOpen? "-": "+"}</p>
            </div>
            <p className={`text-gray-600 ${!isOpen  && "hidden"}`}>{answer}</p>
            </div>
}

