

import {
  Outlet
} from 'react-router';
import {NavBar} from "./components/Navbar"
import {Footer} from "./components/Footer"



export const DashboardLayout = () => {
  return (
    <div className="">
        <NavBar/>
        <main className="bg-[#FFFFFF] px-7">
          <Outlet />
        </main>
        <Footer/>
    </div>
  );
};