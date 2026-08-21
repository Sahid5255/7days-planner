import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, User } from "lucide-react";

export default function Home() {
  return (
    <div className="p-6 md:p-10">

      <section className="bg-gradient-to-r from-[#0878cf] to-[#07589c] text-white rounded-b-xl p-6 mb-8">
        <h1 className="text-xl font-bold">
          Good Morning, sahid
        </h1>

        <p className="text-sm mt-1">
          Let's Plan your Week Together!
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <div className="bg-[#f1f5ff] rounded-lg p-8">

          <div className="flex items-center gap-3 mb-4">
            <CalendarDays className="text-[#07589c]" />
            <h2 className="text-xl font-bold">
              Your Plans
            </h2>
          </div>

          <p className="text-gray-600 mb-6">
            Create and manage your weekly plans.
          </p>

          <Link
            to="/plans"
            className="max-w-40 flex items-center gap-2 bg-[#07589c] text-white px-5 py-3 rounded-md hover:bg-[#064c88]"
          >
            View Plans
            <ArrowRight size={18} />
          </Link>

        </div>

        <div className="bg-[#f1f5ff] rounded-lg p-8">

          <div className="flex items-center gap-3 mb-4">
            <User className="text-[#07589c]" />
            <h2 className="text-xl font-bold">
              Your Profile
            </h2>
          </div>

          <p className="text-gray-600 mb-6">
            View and update your profile information.
          </p>

          <Link
            to="/profile"
            className="max-w-40 flex items-center gap-2 bg-[#07589c] text-white px-5 py-3 rounded-md hover:bg-[#064c88]"
          >
            View Profile
            <ArrowRight size={18} />
          </Link>

        </div>

      </div>

    </div>
  );
}