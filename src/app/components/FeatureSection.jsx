import FeatureCard from "./FeatureCard"
import DownloadIcon from "./iconComponents/DownloadIcon"
import LifeTimeIcon from "./iconComponents/LifeTimeIcon"
import TemplateIcon from "./iconComponents/TemplateIcon"
import SimplicityIcon from "./iconComponents/SimplicityIcon"
export default function FeatureSection(){
    const features = [
        {
            title: "Select a Free Template",
            description: "Choose from our library of professional, pre-designed templates. Simply select the one that fits your need, then quickly fill in the necessary details to personalize and issue your official certificate.",
            icon: TemplateIcon,
        },
        {
            title: "No Design Skills Needed",
            description: "Our intuitive certificate maker is designed for everyone. You don't need any prior design experience or specialized knowledge to create and issue beautiful, professional-looking certificates instantly.",
             icon: SimplicityIcon,
        },

         {
            title: "Free Forever Access",
            description: "Bookmark this page and generate unlimited certificates for all your awardees. Use the tool across all your devices—desktop, tablet, and mobile—with continuous, free access to downloading and creating.",
             icon: LifeTimeIcon,
        },

        {
            title: "High-Res Downloads",
            description: "Save your certificate as a high-resolution PDF for printing, or download it as a PNG file. Easily use your credentials in presentations, on social media, or anywhere you need a clear digital asset.",
            icon: DownloadIcon,

        }

    ]
    return(
        <section className="bg-gray-100 px-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 flex-col gap-3 lg:gap-6  py-12 md:mt-7">
        {
            features.map((cur, ind)=>{
                return <FeatureCard key={ind} title={cur.title} description={cur.description} Icon={cur.icon}/>
            })
        }
        </section>
    )
}

{/* <div key={ind} className="wrap flex flex-col gap-2 text-center">
                    <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold">{cur.title}</h3>
                    <p className="text-gray-600">{cur.description}</p>
                </div> */}