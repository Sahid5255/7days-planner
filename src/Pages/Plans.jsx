import { Link } from "react-router-dom";
import { Plus, CalendarDays } from "lucide-react";

export default function Plans() {
  return (
    <div className="p-6 md:p-10">

      <div className="flex items-center justify-between mb-8">

        <div>
          <h1 className="text-2xl font-bold">
            My Plans
          </h1>

          <p className="text-gray-500 mt-1">
            Manage your weekly plans
          </p>
        </div>

        <Link
          to="/new-plan"
          className="bg-[#07589c] text-white px-5 py-3 rounded-md flex items-center gap-2"
        >
          <Plus size={18} />
          New Plan
        </Link>

      </div>

      <div className="bg-[#f1f5ff] rounded-lg p-12 text-center">

        <CalendarDays
          size={50}
          className="mx-auto text-[#07589c] mb-4"
        />

        <h2 className="text-xl font-bold mb-2">
          No plans yet
        </h2>

        <p className="text-gray-500 mb-6">
          Create your first weekly plan to get started.
        </p>

        <Link
          to="/new-plan"
          className="inline-flex items-center gap-2 bg-[#07589c] text-white px-5 py-3 rounded-md"
        >
          <Plus size={18} />
          Create Plan
        </Link>

      </div>

    </div>
  );
}