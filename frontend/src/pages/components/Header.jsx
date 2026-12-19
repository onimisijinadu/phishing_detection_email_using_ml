import { Shield, Zap, Brain } from 'lucide-react';

const ads =[
    {
        icon: Shield,
        header: "Smart Detection",
        description: "Uses machine learning for accurate classifiation"
    },
    {
        icon: Zap,
        header: "Fast & Easy",
        description: "Get results in seconds"
    },
    {
        icon: Brain,
        header: "Educational Tool",
        description: "Learn how AI can help keep you safe"
    },
]

export const Header = ()=>{
    return(
        <div className="w-full pt-10 flex items-center">
            <div>
                <h1 className="text-[#0F172A] pb-2 font-bold text-xl sm:text-2xl md:text-5xl">Detect Phishing Emails</h1>
            <p className="text-[#64748B] text-sm sm:text-base font-medium max-w-[550px] pb-3">Paste an email message below and let our machine learning model analyse it for potential phishing or suspicious content. </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-center gap-3 py-3">
                {ads.map((item, index)=>{
                    const Icon = item.icon;
                    return(
                        <div key={index} className="flex min-h-[110px] items-center gap-3 py-3 px-3.5 bg-[#FFFFFF] border border-[#E2E8F0] rounded-md">
                            <div className={`${item.header.includes("Smart")? "bg-green-600/70" : item.header.includes("Educational")? "bg-purple-400" : "bg-[#2563EB]/70"} p-3`}>
                                <Icon size={27} className="text-white shrink-0" fill="#ffff"/>
                            </div>
                            <div>
                                <p className="text-base font-semibold text-[#1E293B]">{item.header}</p>
                                <span className="text-sm font-medium text-[#64748B]">{item.description}</span>
                            </div>
                        </div>
                    )
                })}
            </div>
            </div>
            <div className="w-[570px] hidden lg:block justify-center">
                <img src="./phishing.png" className="w-full object-fit"/>
            </div>
        </div>
    )
}