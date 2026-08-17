import React, { useEffect } from "react";
import Navbar from "./Components/Navbar";
import Main from "./Components/Main";
import Profile from "./Components/Profile";
import Todos from "./Components/Todos";

const App = () => {
  return (
    <div className="h-screen w-screen bg-[url('/image.webp')] bg-cover bg-center  p-2 flex items-center flex-col justify-evenly">
      <Profile />
      <div className="h-[70%] lg:w-[50%] md:w-[60%] sm:w-[90%] xs:w-[90%] gap-2 flex flex-col justify-between">
        <Navbar />
        <Todos />
        <Main />
      </div>
    </div>
  );
};

export default App;
