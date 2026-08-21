import { useState } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";

import Calender from "../Assets/Online calendar-bro 1.png";
import personalImage from "../Assets/Schedule-amico 1.png";

export default function NewPlan() {

  const [step, setStep] = useState(1);

  const [weekName, setWeekName] = useState("");

  const [plan, setPlan] = useState({
    name: "",
    priority: "",
    dueDate: "",
  });

  const [personalTime, setPersonalTime] = useState("");

  const nextStep = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const previousStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <div className="p-6 md:p-10">

      {/* Page header */}
      <div className="bg-gradient-to-r from-[#0878cf] to-[#07589c] text-white rounded-b-xl p-6 mb-8">

        <h1 className="font-bold text-lg">
          Good Morning, Sahid
        </h1>

        <p className="text-sm">
          Let's Plan your Week Together!
        </p>

      </div>


    {step === 1 && (
  <div className="bg-[#f1f5ff] rounded-lg p-8 md:p-12">

    <div className="flex flex-col md:flex-row items-center justify-between gap-10">

      {/* LEFT SIDE */}
      <div className="w-full md:w-1/2 max-w-xl">

        <h2 className="text-2xl font-bold mb-3">
          Name your Week 😊
        </h2>

        <p className="text-sm text-gray-600 mb-5 max-w-md">
          Give your weekly plans a name, e.g. RUNCACOSS planning
          quarterly roadmap...
        </p>

        <input
          type="text"
          value={weekName}
          onChange={(e) => setWeekName(e.target.value)}
          placeholder="Enter your week name"
          className="w-full border border-gray-300 rounded-md px-4 py-3 bg-white mb-5 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div className="bg-white rounded-lg p-5 shadow-md mb-6">

          <p className="text-sm text-gray-700">
            This is where all your content for the set
            week lives.
          </p>

        </div>

        <button
          onClick={nextStep}
          className="bg-[#07589c] text-white px-8 py-3 rounded-md flex items-center gap-3 hover:bg-[#064b85] transition"
        >
          Next
          <ArrowRight size={18} />
        </button>

      </div>

      <div className="w-full md:w-1/2 flex justify-center">

        <img
          src={personalImage}
          alt="Calendar illustration"
          className="w-full max-w-md object-contain"
        />

      </div>

    </div>

  </div>
)}


     {/* STEP 2 */}
{step === 2 && (
  <div className="bg-[#f1f5ff] rounded-lg p-8 md:p-12">

    <div className="flex flex-col md:flex-row items-center justify-between gap-10 md:gap-12">

      {/* LEFT SIDE */}
      <div className="w-full md:w-[48%] max-w-xl">

        <h2 className="text-2xl font-bold mb-8">
          What are your plans for this week? 🌚
        </h2>


        <div className="flex justify-between items-center mb-5">

          <h3 className="font-bold">
            Plan 1
          </h3>

          <button
            className="border border-blue-500 text-blue-600 px-3 py-2 rounded-md text-sm flex items-center gap-2 hover:bg-blue-50 transition"
          >
            <span className="text-lg">+</span>
            Add New
          </button>

        </div>


        {/* NAME */}
        <div className="flex border border-gray-300 rounded-md overflow-hidden mb-4">

          <span className="bg-[#f1f5ff] px-4 py-3 text-sm min-w-[75px] flex items-center">
            Name
          </span>

          <input
            type="text"
            value={plan.name}
            onChange={(e) =>
              setPlan({
                ...plan,
                name: e.target.value,
              })
            }
            className="flex-1 px-4 py-3 outline-none bg-transparent"
          />

        </div>


        {/* PRIORITY */}
        <div className="flex border border-gray-300 rounded-md overflow-hidden mb-4">

          <span className="bg-[#f1f5ff] px-4 py-3 text-sm min-w-[75px] flex items-center">
            Priority
          </span>

          <select
            value={plan.priority}
            onChange={(e) =>
              setPlan({
                ...plan,
                priority: e.target.value,
              })
            }
            className="flex-1 px-4 py-3 outline-none bg-transparent"
          >

            <option value="">
              Select priority
            </option>

            <option value="High">
              High
            </option>

            <option value="Medium">
              Medium
            </option>

            <option value="Low">
              Low
            </option>

          </select>

        </div>


        
        <div className="flex border border-gray-300 rounded-md overflow-hidden mb-7">

          <span className="bg-[#f1f5ff] px-4 py-3 text-sm min-w-[75px] flex items-center">
            Due date
          </span>

          <input
            type="date"
            value={plan.dueDate}
            onChange={(e) =>
              setPlan({
                ...plan,
                dueDate: e.target.value,
              })
            }
            className="flex-1 px-4 py-3 outline-none bg-transparent"
          />

        </div>


       
        <div className="flex gap-3">

       
          <button
            onClick={previousStep}
            className="border border-gray-300 px-5 py-3 rounded-md flex items-center gap-2 hover:bg-white transition"
          >
            <ArrowLeft size={18} />
            Back
          </button>


         
          <button
            onClick={nextStep}
            className="bg-[#07589c] text-white px-8 py-3 rounded-md flex items-center gap-3 hover:bg-[#064b85] transition"
          >
            Next
            <ArrowRight size={18} />
          </button>

        </div>

      </div>


      {/* RIGHT SIDE - IMAGE */}
      <div className="w-full md:w-[48%] flex justify-center">

        <img
          src={Calender}
          alt="Calendar illustration"
          className="w-[280px] md:w-[360px] lg:w-[400px] object-contain"
        />

      </div>

    </div>

  </div>
)}


      {/* STEP 3 */}
      {step === 3 && (
        <div className="bg-[#f1f5ff] rounded-lg p-8 md:p-12">

          <div className="max-w-xl">

            <h2 className="text-2xl font-bold mb-3">
              Personal Time 😊
            </h2>

            <p className="text-sm text-gray-600 mb-5">
              Scheduling personal time is important for
              maintaining work-life balance. Let's set one for you.
            </p>

            <input
              type="text"
              value={personalTime}
              onChange={(e) =>
                setPersonalTime(e.target.value)
              }
              placeholder="What do you enjoy doing?"
              className="w-full border border-gray-300 rounded-md px-4 py-3 mb-4 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button className="bg-[#07589c] text-white px-5 py-3 rounded-md mb-5">
              Suggest for me ✨
            </button>

            <div className="bg-white rounded-lg p-5 shadow-md mb-6">

              <p className="text-sm">
                On tapping on generate your personalized
                weekly planner will be created to suit your needs.
              </p>

            </div>

            <div className="flex gap-3">

              <button
                onClick={previousStep}
                className="border border-gray-300 px-5 py-3 rounded-md flex items-center gap-2"
              >
                <ArrowLeft size={18} />
                Back
              </button>

              <button
                className="bg-[#07589c] text-white px-6 py-3 rounded-md flex items-center gap-2"
              >
                Generate
                <ArrowRight size={18} />
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}