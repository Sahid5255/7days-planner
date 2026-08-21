import {Home, CalendarDays, User, Plus, LogOut,} from "lucide-react";

import { NavLink } from "react-router-dom";

export default function Sidebar() {

  const menuItems = [
    {
      name: "Home",
      path: "/",
      icon: Home,
    },
    {
      name: "New Plan",
      path: "/new-plan",
      icon: Plus,
    },
    {
      name: "Plans",
      path: "/plans",
      icon: CalendarDays,
    },
    {
      name: "Profile",
      path: "/profile",
      icon: User,
    },
  ];

  return (
    <aside className="w-52 min-h-[calc(100vh-80px)] bg-white px-3 py-10 flex flex-col justify-between">

      <div className="bg-gradient-to-b from-[#0876c9] to-[#00569d] rounded-tr-lg rounded-br-lg p-4 min-h-[400px]">

        <nav className="space-y-4">

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-4 px-3 py-3 rounded-md text-sm transition ${
                    isActive
                      ? "bg-hite/20 text-white border border-white/30"
                      : "text-black hover:bg-white/10"
                  }`
                }
              >
                <Icon size={20} />

                <span>{item.name}</span>
              </NavLink>
            );
          })}

        </nav>

      </div>

     
      <button
        className="mx-3 bg-red-600 hover:bg-red-700 text-white py-3 rounded-md flex items-center justify-center gap-3 text-sm"
      >
        <LogOut size={18} />
        Log Out
      </button>

    </aside>
  );
}