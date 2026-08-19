import React, { useEffect, useState } from "react";
import CheckCircleIcon from "./CheckCircleIcon";
import DotIcon from "./DotIcon";
import { useTaskStore } from "./Store";

const Main = () => {
  const {
    tasks,
    selectedTask,
    setSelectedTask,
    deleteTask,
    toggleTaskComplete,
    reorderTasks,
  } = useTaskStore();

  const [draggedIndex, setDraggedIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  useEffect(() => {
    localStorage.setItem("Task", JSON.stringify(tasks));
  }, [tasks]);

  const handleDragStart = (e, index) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", String(index));
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (draggedIndex !== null && draggedIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDragEnter = (e, index) => {
    e.preventDefault();

    if (draggedIndex !== null && draggedIndex !== index) {
      setDragOverIndex(index);
    }
  };
  const handleDrop = (e, dropIndex) => {
    e.preventDefault();
    e.stopPropagation();
    const storedIndex = e.dataTransfer.getData("text/plain");
    const fromIndex = Number(storedIndex);

    if (Number.isNaN(fromIndex) || fromIndex < 0 || fromIndex >= tasks.length) {
      setDraggedIndex(null);
      setDragOverIndex(null);
      return;
    }

    if (fromIndex === dropIndex) {
      setDraggedIndex(null);
      setDragOverIndex(null);
      return;
    }
    reorderTasks(fromIndex, dropIndex);
    setDraggedIndex(null);
    setDragOverIndex(null);
  };
  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };
  return (
    <div className="w-full h-full flex justify-center min-h-0">
      <div className="w-full h-full min-h-0 flex flex-col gap-[2%]">
        <div
          className="
              w-full h-[65%] min-h-0 bg-[#e1dad0]/90 backdrop-blur-md rounded-xl overflow-hidden shadow-lg border border-white/20 flex flex-col "
        >
          <div
            className="
                h-full overflow-y-auto overflow-x-hidden [&::-webkit-scrollbar]:hidden scrollbar-none "
          >
            {tasks.length === 0 ? (
              <div
                className="
                    w-full h-full flex items-center justify-center text-sm text-gray-500"
              >
                No Tasks Today.
              </div>
            ) : (
              <div className="w-full h-full  flex flex-col shrink-0 overflow-y-auto [&::-webkit-scrollbar]:hidden scrollbar-none ">
                {tasks.map((task, index) => {
                  const isSelected = selectedTask?.id === task.id;
                  const isDragging = draggedIndex === index;
                  const isDragOver = dragOverIndex === index;
                  return (
                    <div
                      key={task.id}
                      draggable={true}
                      onDragStart={(e) => handleDragStart(e, index)}
                      onDragEnter={(e) => handleDragEnter(e, index)}
                      onDragOver={(e) => handleDragOver(e, index)}
                      onDrop={(e) => handleDrop(e, index)}
                      onDragEnd={handleDragEnd}
                      className={`
                        relative
                        w-full
                        h-[35%]
                        flex

                        ${isDragging ? "opacity-40" : ""}

                        ${isDragOver ? "bg-blue-100/50" : ""}
                      `}
                    >
                      {isDragOver && (
                        <div className=" absolute top-0 left-0 right-0 h-[3px] bg-blue-500 z-20 " />
                      )}
                      <div
                        className={`w-full min-h-[15%]  p-1 border-b border-black/9 flex items-center justify-between ${isSelected ? "bg-black/5" : "hover:bg-black/5"} `}
                      >
                        <div className="flex items-center gap-[3%] min-w-0 flex-1">
                          <button
                            type="button"
                            draggable={false}
                            onDragStart={(e) => e.stopPropagation()}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleTaskComplete(task.id);
                            }}
                            className="shrink-0 cursor-pointer "
                          >
                            <CheckCircleIcon completed={task.completed} />
                          </button>

                          <button
                            type="button"
                            draggable={false}
                            onDragStart={(e) => e.stopPropagation()}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedTask(isSelected ? null : task);
                            }}
                            className=" min-w-0 flex-1 text-left cursor-pointer
                            "
                          >
                            <span
                              className={`text-sm sm:text-base font-medium block 

                                ${task.completed ? "text-gray-400 " : "text-gray-800"}`}
                            >
                              {task.title}
                            </span>
                          </button>
                        </div>

                        <div className=" shrink-0 ml-3 w-10 h-10 flex items-center justify-center cursor-grab active:cursor-grabbing pointer-events-none ">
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
            <div className="shrink-0 w-full h-[55%] bg-[#ebdcd0] p-3 bottom-0 flex flex-col items-start justify-center">
              <div className="text-sm sm:text-base text-gray-800 font-medium mb-2">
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
                className="w-full m-2 py-2 rounded-lg bg-red-200/80 hover:bg-red-300 text-red-600 text-sm font-bold transition-all"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default Main;
