import React, { useEffect, useState } from "react";
import { Sun, Plus, Moon } from "lucide-react";
import { useTaskStore } from "./Store";

const Navbar = () => {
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

  return (
    <div className="h-[15%] flex items-center justify-between rounded-xl px-2  bg-white">
      <div className="w-[50%] h-full text-[#808586] flex items-center text-lg">
        <h1>ADD NEW TASK</h1>
      </div>
      <div className="w-[50%] h-full text-[#2b3439]  flex items-center justify-end ">
        <button
          className="w-[28%] h-[70%]  rounded-xl p-1 flex items-center justify-evenly   border-[#666363] bg-[#a5966f]"
          onClick={() => setIsAddOpen(true)}
        >
          <Plus />
        </button>
      </div>
    </div>
  );
};

export default Navbar;
