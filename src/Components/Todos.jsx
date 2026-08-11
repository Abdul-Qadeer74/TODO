import React from "react";
import ChevronIcon from "./Chevronlcon";
import { ListIcon } from "lucide-react";

const Todos = () => {
  return (
    <div className="h-[8%] lg:w-[40%] sm:w-[90%] xs:w-[95%]  flex items-center justify-between rounded-xl px-2  bg-[#a5966f]/10 backdrop-blur-sm">
      <div className=" flex w-full">
        <div className="h-[30%] w-[5%] ">
          <ListIcon />
        </div>
        <div className="w-[95%]">YOUR TODOS</div>
      </div>
      <div className="h-[50%] w-[5%] ">
        <ChevronIcon />
      </div>
    </div>
  );
};

export default Todos;
