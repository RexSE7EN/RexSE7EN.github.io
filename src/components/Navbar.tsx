import { RiMoonClearLine } from "react-icons/ri";
import { PiSunHorizonBold } from "react-icons/pi";
import { GiHamburgerMenu } from "react-icons/gi";
import { SiDungeonsanddragons } from "react-icons/si";
import { useState } from "react";
import Marquee from "@tavosud/sky-marquee";


function Navbar() {
  const [isDarkMode, setDarkMode] = useState(true);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Top Nav */}
      <div className="flex gap-5 h-16 w-screen items-center p-4 sm:pl-7 md:pl-10 sm:pr-7 md:pr-10 text-white bg-slate-800">
        <div className="flex-1">
          {!isDarkMode ? (
            <img src="/seven_logo.svg" alt="RexSE7EN" className="h-13 w-auto" />
          ) : (
            <img src="/seven_logo_light.svg" alt="RexSE7EN" className="h-13 w-auto" />
          )}
        </div>  
        {/* Desktop */}
        <div className="hidden md:block flex-1 font-silkscreen font-extrabold text-[18px]">
          <nav className="flex justify-center items-center gap-5">
            <a href="/" className="hover:text-purple-400">Home</a>
            <a href="/" className="hover:text-purple-400">Projects</a>
            <a href="/" className="hover:text-purple-400">Blog</a>
            <a href="/" className="hover:text-purple-400">Contact</a>
          </nav>  
        </div>
        {/* Right Buttons */}
        <div className="flex flex-1 items-center justify-end gap-2 font-silkscreen"> 
          <div className="p-2 border-2 border-slate-700 cursor-pointer" onClick={() => setDarkMode(!isDarkMode)}>
            {!isDarkMode ? (
              <PiSunHorizonBold size={20} color="white" />
            ) : (
              <RiMoonClearLine size={20} color="white" />
            )}
          </div>
          <a
            href="https://github.com/RexSE7EN"
            target="_blank"
            rel="noopener noreferrer" 
            className="p-2 flex border-2 gap-2 h-10 cursor-pointer border-slate-700 items-center"
          >
            <img src="https://cdn.simpleicons.org/github/white?viewbox=auto" alt="GitHub logo" width="20" height="20"></img>
            <p className="hidden md:block">Github</p>
          </a>
          <div className="md:hidden p-2 border-2 border-slate-700 cursor-pointer" onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}>
            <GiHamburgerMenu size={20} />
          </div>
        </div>
      </div>
      {/* Mobile */}
      <div className={!isMobileMenuOpen?"hidden":"" + "md:hidden flex-1 w-screen font-silkscreen font-extrabold text-[18px] bg-slate-800 p-4"}>
        <nav className="flex flex-col justify-center items-center gap-5">
          <a href="/" className="hover:text-purple-400">Home</a>
          <a href="/" className="hover:text-purple-400">Projects</a>
          <a href="/" className="hover:text-purple-400">Blog</a>
          <a href="/" className="hover:text-purple-400">Contact</a>
        </nav>  
      </div> 
      

      {/* Banner Marquee */}
      <div className="flex gap-5 h-10 w-screen items-center pt-4 pb-4 text-white bg-purple-800">
        <Marquee direction="left" speed={35} gap="40px" autoFill={true} className="flex-1 items-center font-silkscreen">
          <div>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil reprehenderit adipisci consequatur, doloribus modi laboriosam aliquam totam rerum, sunt nam similique assumenda magnam, officia voluptatum maiores provident veniam earum aspernatur!</div>
          <div>Interesting news incoming..</div>
          <div>Seriously interesting news AHAHAHA</div>
        </Marquee>
      </div>
    </>
  );
}

export default Navbar;