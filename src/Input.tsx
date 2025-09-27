import { useRef } from "react";
import ScrollingInput from "./components/ScrollingInput";

const Input = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  return (
    <div
      className="size-full overflow-scroll"
      style={{
        position: "relative",
        transform: "translateZ(0)",
      }}
      ref={scrollContainerRef}
    >
      <div className="h-screen flex items-center justify-center">
        <div className="relative max-w-[1000px] w-full h-[200px] rounded-xl  shadow bg-white">
          <textarea
            defaultValue={"Hello, world!"}
            className="w-full h-full p-4 rounded-xll outline-none resize-none"
          ></textarea>
          <button className="absolute right-4 bottom-4 bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition-colors">
            Start for free
          </button>
        </div>
      </div>

      <div className="h-screen flex items-center justify-center"></div>
      <div className="h-screen flex flex-col items-center justify-center"></div>
      <div className="text-4xl font-bold text-center mb-4">Get started AI</div>
      <ScrollingInput scrollContainerRef={scrollContainerRef} />
      <div className="h-screen flex items-center justify-center "></div>
    </div>
  );
};

export default Input;
