import React, { useEffect, useState } from "react";
import { Sun, Plus, Moon } from "lucide-react";
import { useTaskStore, useThemeStore } from "./Store";

const Navbar = () => {
  const { Darkmode, toggleTheme } = useThemeStore();
  const {
    tasks,
    isAddOpen,
    setIsAddOpen,
    selectedTask,
    setSelectedTask,
    addTask,
    title,
    setTitle,
    Description,
    setDescription,
  } = useTaskStore();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", Darkmode);
  }, [Darkmode]);

  return (
    <div className="h-[10%] lg:w-[40%] sm:w-[90%] xs:w-[95%] flex items-center justify-between rounded-xl px-2  bg-white">
      <div className="w-[50%] h-full text-[#808586] flex items-center text-xl  ">
        <h1>ADD NEW TASK</h1>
      </div>
      <div className="w-[50%] h-full text-[#2b3439]  flex items-center justify-end ">
        <button
          className="w-[18%] h-[70%]  rounded-xl p-1 flex items-center justify-evenly   border-[#666363] bg-[#a5966f]"
          onClick={() => setIsAddOpen(true)}
        >
          <Plus />
        </button>
        {/* <button
          className="w-[40%]  h-[90%]  rounded-4xl p-1 flex items-center justify-evenly  dark:border-1 dark:border-[#b4b4b4]"
          onClick={toggleTheme}
        >
          <p className="lg:block hidden">
            {Darkmode ? "Lightmode" : "Darkmode"}
          </p>
          {Darkmode ? <Sun /> : <Moon />}
        </button> */}
      </div>
    </div>
  );
};

export default Navbar;
