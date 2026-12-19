import { Link } from 'react-router';

import { ShieldEnvelope } from './ShieldEnvelope';

const Links = [
  {
    name: "Home",
    path: "/dashboard",
  },
  {
    name: "About",
    path: "/about",
  },
];
export const NavBar = () => {
  return (
    <div className="flex flex-col sm:flex-row gap-y-5 justify-between items-center px-5 py-9 bg-[#0F172A]">
      <div className="flex items-center gap-2 w-full justify-center sm:justify-start">
        <ShieldEnvelope />
        <p className="text-base sm:text-xl font-bold text-blue-300/60 text-white">
          Phishing <span className="text-[#2563EB]/70">Email Detector</span>
        </p>
      </div>
      <div className="flex items-center w-full max-w-[100px] gap-3 justify-center sm:justify-between text-sm sm:text-base font-medium font-sans sm:pr-5">
        {Links.map((link, index) => {
          return (
            <Link
              key={link.path}
              to={link.path}
              className={`text-gray-500 hover:text-white hover:border-b-2 hover:border-b-[#2563EB] `}
            >
              {link.name}
            </Link>
          );
        })}
      </div>
    </div>
  );
};
