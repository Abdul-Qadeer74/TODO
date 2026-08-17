import React from "react";
import ChevronIcon from "./Chevronlcon";
import { ListIcon } from "lucide-react";

const Todos = () => {
  return (
    <div className="h-[15%] flex items-center justify-center   rounded-xl px-2  bg-[#a5966f]/10 backdrop-blur-sm">
      <div className=" flex items-center justify-center w-full h-full">
        <div className="flex items-center justify-start h-full w-[7%] ">
          <ListIcon />
        </div>
        <div className=" flex items-center justify-start h-full w-[88%]">
          YOUR TODOS
        </div>
      </div>
      <div className="flex items-center justify-center h-full w-[5%] ">
        <ChevronIcon />
      </div>
    </div>
  );
};

export default Todos;
