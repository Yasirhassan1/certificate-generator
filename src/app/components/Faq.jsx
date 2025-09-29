export default function Faq({question, answer}){
    return <div className="faq flex flex-col gap-2">
            <p className="font-semibold text-black text-lg">{question}</p>
            <p className="text-gray-600">{answer}</p>
            </div>
}