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

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask(title);
    setTitle("");
  };

  return (
    <form
      className="h-[15%] flex items-center justify-between rounded-xl px-2  bg-white"
      onSubmit={handleFormSubmit}
    >
      <input
        type="text"
        placeholder="Add New Task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        className="w-full p-3 rounded-lg  bg-white text-gray-800 focus:outline-none"
      />
      <button
        type="submit"
        className="w-[28%] h-[70%]  rounded-xl p-1 flex items-center justify-evenly   border-[#666363] bg-[#a5966f]"
      >
        <Plus />
      </button>
    </form>
  );
};

export default Navbar;
