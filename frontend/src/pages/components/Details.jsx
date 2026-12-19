import {Shield, Brain, Lightbulb} from "lucide-react";


const notes = [
    {
        icon: Shield,
        header: "What is Phishing?",
        description: "Phishing is a impersonate legitimate orginzations to steal your sensitive information."
        
    },
    {
        icon: Brain,
        header: "How It Works",
        description: "Our system uses machine learning algorithms (Random Forest, Logistic Regression and Naive Bayes) with TF-IDF feature extraction to analyze the email text."
        
    },
    {
        icon: Lightbulb,
        header: "Remember",
        description: "This tool is ofr educational purposes only it does not connect to your email account or monitor your inbox."
        
    }
]

export const Details = ()=>{
    return(
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-center gap-3 py-3 bg-[#EFF6FF] rounded-md">
                {notes.map((item, index)=>{
                    const Icon = item.icon;
                    return(
                        <div key={index} className="flex flex-col min-h-[210px] gap-3 py-3 px-3.5  ">
                            <div className={`${item.header.includes("Remember")? "bg-green-600/70" : item.header.includes("Works")? "bg-purple-400" : "bg-[#2563EB]/70"} p-3 max-w-[50px] rounded-md`}>
                                <Icon size={27} className="text-white shrink-0" fill="#ffff"/>
                            </div>
                            <div>
                                <p className="text-base font-bold text-black/70 leading-5">{item.header}</p>
                                <span className="text-sm font-medium text-[#64748B]">{item.description}</span>
                            </div>
                        </div>
                    )
                })}
            </div>
    )
}