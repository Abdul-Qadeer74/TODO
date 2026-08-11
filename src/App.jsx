import React, { useEffect } from "react";
import Navbar from "./Components/Navbar";
import Main from "./Components/Main";
import Profile from "./Components/Profile";
import Todos from "./Components/Todos";

const App = () => {
  return (
    <div className="h-screen w-screen bg-[url('/image.webp')] bg-cover bg-center  p-2 flex items-center flex-col justify-evenly">
      <Profile />
      <Navbar />
      <Todos />
      <Main />
    </div>
  );
};

export default App;
