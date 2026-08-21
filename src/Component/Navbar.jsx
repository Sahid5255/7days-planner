import { Search, Bell } from "lucide-react";
import avatar from "../Assets/Ellipse 198.png";

export default function Navbar() {
  return (
    <header className="h-20 bg-[#07589c] flex items-center justify-between px-6 md:px-12 text-white">
      
      <div>
        <span className="text-3xl font-bold italic text-orange-400">
          7DP
        </span>
      </div>

    
      <div className="flex items-center gap-8">

        <button className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-[#5c788e]">
          <Search size={20} />
        </button>

        <button className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-[#5c788e]">
          <Bell size={20} />
        </button>

        <button className="hidden sm:block border border-white rounded-full px-4 py-2 text-1xl text-white font-bold">
          sahid
        </button>

        <div className="w-10 h-10 rounded-full bg-orange-400 border-2 border-white">
          <img src={avatar} alt="Profile" className="w-full h-full object-cover" />
        </div>

      </div>
    </header>
  );
}