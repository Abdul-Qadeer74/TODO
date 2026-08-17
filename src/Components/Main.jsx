import React, { useEffect, useState } from "react";
import CheckCircleIcon from "./CheckCircleIcon";
import DotIcon from "./DotIcon";
import { useTaskStore } from "./Store";

const Main = () => {
  const {
    tasks,
    isAddOpen,
    setIsAddOpen,
    selectedTask,
    setSelectedTask,
    addTask,
    title,
    setTitle,
    deleteTask,
    toggleTaskComplete,
  } = useTaskStore();

  useEffect(() => {
    localStorage.setItem("Task", JSON.stringify(tasks));
  }, [tasks]);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask(title);
    setTitle("");
    setIsAddOpen(false);
  };

  return (
    <div className="w-full h-full flex justify-center min-h-0">
      <div className="w-full h-full min-h-0 flex flex-col gap-[2%]">
        <div
          className="
            w-full h-full min-h-0 bg-[#e1dad0]/90 backdrop-blur-md rounded-xl overflow-hidden shadow-lg border border-white/20 flex flex-col
          "
        >
          <div
            className="
              h-full overflow-y-auto overflow-x-hidden [&::-webkit-scrollbar]:hidden scrollbar-none
            "
          >
            {tasks.length === 0 ? (
              <div
                className="
                  w-full h-full flex items-center justify-center text-sm text-gray-500
                "
              >
                No Tasks Today.
              </div>
            ) : (
              <div className="w-full h-full">
                {tasks.map((task, index) => {
                  const isSelected = selectedTask?.id === task.id;
                  return (
                    <div
                      key={task.id}
                      className="w-full h-[12.5%] shrink-0"
                      onClick={() => {
                        setSelectedTask(isSelected ? null : task);
                      }}
                    >
                      <div
                        className={`w-full min-h-[15%]  p-2 border-b border-black/5 flex items-center justify-between ${isSelected ? "bg-black/5" : "hover:bg-black/5"}
                        `}
                      >
                        <div
                          className="flex items-center gap-[3%] min-w-0 flex-1
                          "
                        >
                          <button
                            type="button"
                            onClick={(e) => {
                              toggleTaskComplete(task.id);
                            }}
                            className="shrink-0"
                          >
                            <CheckCircleIcon completed={task.completed} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedTask(task)}
                            className="min-w-0 flex-1 text-left
                            "
                          >
                            <span
                              className={`text-sm sm:text-base font-medium truncate block
                                ${
                                  task.completed
                                    ? "text-gray-400"
                                    : "text-gray-800"
                                }
                              `}
                            >
                              {task.title}
                            </span>
                          </button>
                        </div>

                        <div
                          className="shrink-0 ml-[3%] w-[10%] h-[10%] flex items-center justify-center touch-none select-none
                          "
                        >
                          <DotIcon />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {selectedTask && (
            <div
              className="shrink-0 w-full h-[45%] bg-[#ebdcd0] p-5 fixed z-50 bottom-0 flex flex-col items-start justify-center
              "
            >
              <div className="text-sm sm:text-base text-gray-800 font-medium mb-[1%]">
                <span className="font-bold">Completed:</span>{" "}
                {selectedTask.completed ? "Completed" : "Not Completed"}
              </div>

              <div className="text-sm sm:text-base text-gray-800 font-medium">
                <span className="font-bold">Created At:</span>{" "}
                {selectedTask.createdAt || "No date"}
              </div>

              <button
                type="button"
                onClick={(e) => {
                  deleteTask(selectedTask.id);
                  setSelectedTask(null);
                }}
                className="w-full m-[1%] py-[2%] rounded-lg bg-red-200/80 hover:bg-red-300 text-red-600 text-sm font-bold transition-all"
              >
                Delete
              </button>
            </div>
          )}
        </div>

        {isAddOpen && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
            <form
              onSubmit={handleFormSubmit}
              className="w-full max-w-full sm:max-w-[50%] bg-[#e1dad0] p-5 rounded-2xl shadow-xl flex flex-col gap-4"
            >
              <h3 className="text-base font-bold text-gray-800">
                ADD NEW TASK
              </h3>

              <input
                type="text"
                placeholder="Task Heading"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                autoFocus
                className="w-full p-3 rounded-lg border border-gray-400 bg-white text-gray-800 focus:outline-none"
              />

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddOpen(false);
                    setTitle("");
                  }}
                  className="flex-1 py-2 rounded-lg border border-gray-400 text-red-600 font-semibold bg-white/50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 py-2 rounded-lg text-white font-semibold bg-[#a5966f] hover:bg-[#92845e]"
                >
                  Save Task
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Main;
