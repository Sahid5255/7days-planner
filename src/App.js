import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Component/Navbar";
import Sidebar from "./Component/Sidebar";

import Home from "./Pages/Home";
import Plans from "./Pages/Plans";
import Profile from "./Pages/Profile";
import NewPlan from "./Pages/NewPlan";

function App() {
  return (
    <BrowserRouter>

      <div>
        <Navbar />

        <div className="flex">
          <Sidebar />
          
          <div className="flex-1 max-w-100">
            <Routes>

              <Route path="/" element={<Home />} />

              <Route path="/plans" element={<Plans />} />

              <Route path="/profile" element={<Profile />} />

              <Route path="/new-plan" element={<NewPlan />} />

            </Routes>
          </div>

        </div>

      </div>

    </BrowserRouter>
  );
}

export default App;
