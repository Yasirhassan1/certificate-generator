export default function BulkGeneratorSection(){
    return(
        <div className="containerr flex flex-col gap-2 bg-gray-800 text-white px-4 items-center py-12">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center">Want to Bulk Generate Certificates?</h1>
            <p className="text-center md:text-lg">Tired of generating single certificate everytime?
            You can scale your certificate generation using Templates or using No-Code Tools</p>
            <button className="px-6 mt-4 py-3 font-semibold w-fit rounded-lg bg-gradient-to-br text-xl from-[var(--primaryColor)] to-purple-500 text-white cursor-pointer hover:bg-gradient-to-br hover:from-purple-400 hover:to-blue-400 transition-all duration-200">Generate Bulk</button>
        </div>
    )
}