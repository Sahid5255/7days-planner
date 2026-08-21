export default function Profile() {
  return (
    <div className="p-6 md:p-10">

      <h1 className="text-2xl font-bold mb-2">
        Profile
      </h1>

      <p className="text-gray-500 mb-8">
        Manage your personal information.
      </p>

      <div className="max-w-2xl bg-[#f1f5ff] rounded-lg p-8">

        {/* Profile picture */}
        <div className="flex items-center gap-5 mb-8">

          <div className="w-20 h-20 rounded-full bg-orange-300">
            {/* Your image goes here */}
          </div>

          <div>
            <h2 className="font-bold text-lg">
              Sahid
            </h2>

            <p className="text-gray-500">
              Weekly Planner User
            </p>
          </div>

        </div>

        {/* Form */}
        <div className="space-y-5">

          <div>
            <label className="block text-sm font-medium mb-2">
              Full Name
            </label>

            <input
              type="text"
              value="Sahid"
              readOnly
              className="w-full border border-gray-300 rounded-md px-4 py-3 bg-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-md px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button className="bg-[#07589c] text-white px-6 py-3 rounded-md">
            Save Changes
          </button>

        </div>

      </div>

    </div>
  );
}