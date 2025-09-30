export default function FeatureCard({title, description, Icon}){
    return(
        <div className="box flex flex-col p-4 group rounded-lg border border-purple-300  bg-white hover:scale-105 transition-all duration-500 hover:shadow">
            <div className="bg-gray-100 flex items-center group-hover:animate-pulse justify-center border border-purple-200  w-10 h-10 rounded-lg">
           <Icon/>
           </div>
            <strong className="text-lg md:text-xl lg:text-2xl font-semibold mt-4 group-hover:text-[var(--primaryColor)] transition-all duration-400 leading-tight">{title}</strong>
            <p className="leading-relaxed text-gray-600">{description}</p>
        </div>
    )
}