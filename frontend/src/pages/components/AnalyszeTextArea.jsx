import {useState} from 'react';

import { Mail } from 'lucide-react';

export const AnalyseContainer = ({text, handleChange, handleSubmit})=>{



    return(
        <div className=" w-full lg:max-w-[603.33px] pb-2 border border-[#E2E8F0] rounded-md px-5 py-3 mb-3">
        <div>
            <div className="flex items-center gap-2 py-2">
                <Mail className="text-blue-600"/>
                <p className="text-black/90 font-semibold text-xl ">Email Text</p>
            </div>
            <p className="text-[#64748B] text-sm font-semibold pb-3">Paste the full email content below (including subject and body)</p>

        </div>
        <textarea
          id="email"
          value={text}
          onChange={handleChange}
          rows={6}
          cols={40}
          placeholder="e.g Dear Customer, Your account has been suspended due to suspicios activity. click the link below immediately to verify your account and restor access: http://fake-link.com"
          className="resize-none w-full lg:max-w-[503.33px] max-h-[240px] bg-[#F8F9FF] border border-[#BDC8D1] rounded-md text-[#0B1C30] outline-none px-4 pt-3.5 pb-9 jetbrainsmono font-medium text-sm leading-5.5"
        />

        <div className="pt-4 mb-2">
            <button type="button" onClick={handleSubmit} className="text-center text-white w-full bg-[#2563EB]/90 py-2 rounded-md font-semibold cursor-pointer">Analyze Email</button>
        </div>
      </div>
    )
}