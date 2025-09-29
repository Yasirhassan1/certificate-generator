import CustomerReviewBox from "./CustomerReviewBox"

export default function CustomerSection(){
    const customerContent = [
        {
            description: "Brilliant piece of software. Reasonably priced (vs Canva's outrageously expensive API), and despite a few intricacies with the editor, a really fully-featured document generation API. Really great support too from Peter, the founder!",
            date: "August 17, 2025",
            userIcon: "JB",
            userName: "Jacob Burns"
        },
  {
            description: "Great Customer service. A cool guy name Peter start the conversation with me, as first I though It was an bot so I chat with him in my first language and took a moment for me to realise he is a real person (LOL), shout to them for taking their client even small issue!",
            date: "December 16, 2024",
            userIcon: "JB",
            userName: "Kiennguyrno"
        },

          {
            description: "Life-saving and incredibly intuitive! This app is absolutely phenomenal! It literally saved my life and my automations on MAKE. The idea behind it is brilliant, and the execution is flawless. It's extremely intuitive, making it super easy to work with, even for those who aren't tech experts. The user-friendly interface and seamless functionality make automation effortless. I highly recommend it to anyone looking for a reliable and efficient solution!",
            date: "March 17, 2025",
            userIcon: "JB",
            userName: "Filipe Souza"
        },

        {
            description: "Great time to value. It's simple to use, it does what it says on the tin, not obscure pricing or documentation - everything is as you expect it, and they have great customer service!",
            date: "March 13, 2025",
            userIcon: "JB",
            userName: "Elias Benussi"
        },
         
          {
            description: "After comparing several similar options, I ultimately chose Templated. I'm really enjoying its ease of use and impressive performance!",
            date: "December 19, 2024",
            userIcon: "JB",
            userName: "Siddharth Elango"
        },

        
        {
            description: "I love it. Great. I use it for a business purposes and works very well with make.com.",
            date: "December 16, 2024",
            userIcon: "JB",
            userName: "Jakub"
        },
        

         {
            description: "Great customer service. Templated is a great tool and easy to work with, and their API just makes sense. It's fast, and great for automating visuals. What really stands out is their customer service quick replies, actually helpful, and clearly invested in their users. Smart product, built right.",
            date: "March 17, 2025",
            userIcon: "JB",
            userName: "Brix Studio"
        },
          {
            description: "This is a clever idea, especially in concert with programmatic (AI-generated) SEO.",
            date: "December 16, 2024",
            userIcon: "JB",
            userName: "Jakub"
        },
         

         {
            description: "Templated is a game-changing innovation in programmatic design! So many use cases here, this a better option than Canva because they make their API private to enterprise customers only. Can't to see what the future has in store for this amazing company.",
            date: "December 16, 2024",
            userIcon: "JB",
            userName: "Antonio Romero"
        },

         {
            description: "The editor is easy to use, very similar to Canva and the API is simple enough to integrate on the backend.",
            date: "20 February 2024",
            userIcon: "JB",
            userName: "Halem Wenderson"
        },

        

       
       
    ]
    return(
        <section className="flex flex-col gap-2.5 mt-4 items-center bg-gray-100 py-10 px-5">
            <h1 className="text-xl md:text-2xl lg:text-4xl font-bold">What our customers say</h1>
            <p>People love how great our product works and how we're always there to help</p>
        <div className="customerContainer  columns-1 gap-6 lg:columns-3 mx-4 sm:columns-2 space-y-6 xl:columns-4 mt-7">
{
    customerContent.map((cur, ind)=>{
        return(
            <CustomerReviewBox key={ind} description={cur.description} date= {cur.date} userIcon={cur.userIcon} userName = {cur.userName} />
        )
    })
}
        </div>
        </section>
    )
}