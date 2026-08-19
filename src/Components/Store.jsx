import { create } from "zustand";

export const useTaskStore = create((set) => ({
  tasks: (() => {
    try {
      const saved = localStorage.getItem("Task");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  })(),

  selectedTask: null,
  title: "",
  setTitle: (title) => set({ title }),
  setSelectedTask: (task) => set({ selectedTask: task }),

  addTask: (title) =>
    set((state) => {
      const newTask = {
        id: Date.now().toString(),
        title: title || "Untitled Task",
        completed: false,
        createdAt: new Date().toLocaleString("en-US", {
          month: "numeric",
          day: "numeric",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }),
      };

      const updatedTasks = [newTask, ...state.tasks];
      return {
        tasks: updatedTasks,
        selectedTask: newTask,
        isAddOpen: false,
        title: "",
      };
    }),

  deleteTask: (id) =>
    set((state) => {
      const updatedTasks = state.tasks.filter((task) => task.id !== id);
      return {
        tasks: updatedTasks,
        selectedTask: state.selectedTask?.id === id ? null : state.selectedTask,
      };
    }),

  toggleTaskComplete: (id) =>
    set((state) => {
      const updatedTasks = state.tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      );

      return {
        tasks: updatedTasks,
        selectedTask:
          state.selectedTask?.id === id
            ? {
                ...state.selectedTask,
                completed: !state.selectedTask.completed,
              }
            : state.selectedTask,
      };
    }),

  reorderTasks: (fromIndex, toIndex) =>
    set((state) => {
      const newTasks = [...state.tasks];
      const [movedTask] = newTasks.splice(fromIndex, 1);
      newTasks.splice(toIndex, 0, movedTask);
      return {
        tasks: newTasks,
      };
    }),
}));
