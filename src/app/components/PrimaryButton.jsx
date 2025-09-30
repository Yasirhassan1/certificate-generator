export default function PrimaryButton({text}){
    return(
        <button className="px-6 py-3 font-semibold w-fit rounded-lg bg-gradient-to-br text-xl from-[var(--primaryColor)] to-purple-500 text-white cursor-pointer hover:bg-gradient-to-br hover:from-purple-400 hover:to-blue-400 transition-all duration-200">{text}</button>
    )
}