export default function FeatureSection(){
    const features = [
        {
            title: "Pick your free template",
            description: "Select one of the available templates, and fill in the details needed in your certificate."
        },
        {
            title: "Anyone can generate certificates",
            description: "Don't have design experience?  Anyone of any age can use the certificate maker without prior design knowledge."
        },

         {
            title: "Free for life",
            description: "You can bookmark this page & generate as many certificates as you wish for your awardees. <br/> You can use it on your desktop, tablet or mobile device & keep downloading as you create."
        },

        {
            title: "Save and print your certificate in high resolution",
            description: "You can save your certificate as  a PDF file & print it in high resolution. You can also download it as a PNG file & use it in your presentations or social media posts."
        }

    ]
    return(
        <section className="bg-gray-100 flex flex-col gap-6 items-center py-10 px-4">
        {
            features.map((cur, ind)=>{
                return <div key={ind} className="wrap flex flex-col gap-2 text-center">
                    <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold">{cur.title}</h3>
                    <p className="text-gray-600">{cur.description}</p>
                </div>
            })
        }
        </section>
    )
}