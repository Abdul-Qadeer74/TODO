import React, { useEffect } from "react";
import { X, MoveRight } from "lucide-react";
import CheckCircleIcon from "./CheckCircleIcon";
import DotIcon from "./DotIcon";
import { useThemeStore, useTaskStore } from "./Store";

const Main = () => {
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
    deleteTask,
  } = useTaskStore();

  useEffect(() => {
    localStorage.setItem("Task", JSON.stringify(tasks));
  }, [tasks]);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    addTask(title, Description);
    setTitle("");
    setDescription("");
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark", Darkmode);
  }, [Darkmode]);

  function delNote(index) {
    deleteTask(index);
  }

  return (
    <div className="h-[50%] lg:w-[40%] sm:w-[90%] xs:w-[95%]  flex flex-col   bg-white/90 backdrop-blur-sm    ">
      {tasks.length === 0 ? (
        <p className="h-full w-full flex items-center justify-center text-2xl  text-[#808586] ">
          No Tasks Today.
        </p>
      ) : (
        <div className="flex flex-wrap  overflow-y-auto   h-[45%] w-full  [&::-webkit-scrollbar]:hidden  ">
          {tasks.map((tasks, index) => (
            <div
              key={index}
              className="h-[45%]  w-full   border-1 border-amber-50 flex    items-center justify-evenly p-1 justify-evenly     overflow-hidden shrink-0
              bg-[#a5966f]/30 backdrop-blur-sm "
            >
              <CheckCircleIcon className=" w-[5%]" />

              <div className="h-[77%] w-full ">
                <h3 className="text-xl text-[#68696a] h-[80%] overflow-hidden w-[80%] ">
                  {tasks.title}
                </h3>
              </div>
              <DotIcon />
            </div>
          ))}
        </div>
      )}
      {isAddOpen && (
        <div className="h-[90%] w-full  rounded-xl flex  items-center justify-center fixed bg-black/70 backdrop-blur-sm ">
          <div className="h-full w-full flex  flex-col ">
            <form
              onSubmit={handleFormSubmit}
              className="h-[90%] w-full flex items-center justify-evenly flex-col"
            >
              <div className="h-full w-[90%]  flex items-center justify-evenly">
                <input
                  type="text"
                  placeholder="Task Heading"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="h-[20%] w-[90%] border-1 rounded dark:border-[#b4b4b4] dark:text-[#b4b4b4] flex items-center p-2 text-[#2b3439]"
                />
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="h-[20%] w-[35%] border-1 border-[#b4b4b4] text-red-500 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-[20%] w-[35%] border-1 border-[#b4b4b4] text-white rounded "
                >
                  Save Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      <div className="w-full h-[50%] flex flex-col justify-evenly ">
        <div className="h-[35%] border-1 flex items-center p-1">
          <h1>Completed</h1>
        </div>
        <div className="h-[35%] border-1 flex items-center p-1">
          <h1>time</h1>
        </div>
        <div className="h-[30%]">
          <button
            onClick={() => {
              delNote(index);
            }}
            className="h-full w-full  text-red-500 bg-red-300/70 backdrop-blur-sm rounded  flex items-center justify-evenly text-xl cursor-pointer  "
          >
            DELETE
          </button>
        </div>
      </div>
    </div>
  );
};

export default Main;
