import Faq from "./Faq"

export default function FaqsSection(){
    const faqs = [
        {
            question: "Can I use these certificates for official purposes?",
            answer: "While our certificates are professionally designed, please note that this tool is intended for creating legitimate certificates for educational, training, and recognition purposes. The certificates generated should not be used for fraudulent purposes or to misrepresent official credentials."
        },

        {
            question: "How do I customize my certificate?",
            answer: "Simply select your preferred template from our gallery, then fill in the required fields in the form. You can customize text, add logos, and adjust various elements to match your needs. Our intuitive interface makes it easy to create professional-looking certificates in minutes."
        },
        {
            question: "What file formats can I download my certificate in?",
            answer: "You can download your certificates as high-resolution PDF files perfect for printing, or as PNG/JPG images for digital sharing on social media and email."
        },

        {
            question: "Can I create certificates for my entire class or team?",
            answer: "Yes! While our free tool allows individual certificate creation, you can generate multiple certificates by filling out the form multiple times. Perfect for creating certificate for project completions, team achievements, or class graduations. For bulk generation, check out our API solution for automated workflows."
        },
        {
            question: "Are these certificates suitable for schools and universities?",
            answer: "Absolutely! Our certificate templates are designed for educational institutions, training centers, and academic programs. They include proper formatting for graduation certificates, course completion, and academic achievement recognition."
        },
        {
            question: "Can I add my school or company logo to the certificates?",
            answer: "Yes, you can upload your organization's logo and customize the certificate with your brand colors and fonts to maintain consistency with your institutional branding."
        },
        {
            question: "How do I ensure my certificates look professional when printed?",
            answer: "Our certificates are designed at high resolution (300 DPI) and optimized for standard 8.5 X 11 paper printing. For best results, use high-quality cardstock or certificate paper."
        },
    ]
    return(
        <section className="flex flex-col mt-5 px-5 bg-gray-100 py-12">
        <h1 className="text-2xl md:text-3xl  lg:text-4xl font-bold self-center">Certicate Generator FAQS</h1>
        <p className="self-center text-center">Common questions about creating certificates</p>

        <div className="faqs flex flex-col gap-4 max-w-3xl md:w-3xl self-center md:ml-10 mt-12">
            {
                faqs.map((cur, ind)=>{
                    return <Faq key={ind} question={cur.question} answer={cur.answer} />
                })
            }
        </div>
        </section>
    )
}