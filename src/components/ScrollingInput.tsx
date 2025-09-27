import { useState, type RefObject } from "react";
import { Search } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";

interface ScrollingInputProps {
  placeholder?: string;
  onSearch?: (value: string) => void;
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
}

const ScrollingInput = ({
  placeholder = "Ask AI",
  onSearch,
  scrollContainerRef,
}: ScrollingInputProps) => {
  const [inputValue, setInputValue] = useState("");
  const { scrollY } = useScroll({
    container: scrollContainerRef,
  });

  const screenHeight = window.innerHeight;

  const secondScreenStart = screenHeight;

  const thirdScreenStart = screenHeight * 2;

  // Transform scroll values for smooth animations
  const inputWidth = useTransform(
    scrollY,
    [secondScreenStart, thirdScreenStart, thirdScreenStart + 200],
    [250, 250, 600]
  );

  // 判断是否显示按钮
  const showButton = useTransform(
    scrollY,
    [secondScreenStart, thirdScreenStart, thirdScreenStart + 200],
    ["none", "none", "block"]
  );
  const opacity = useTransform(
    scrollY,
    [secondScreenStart * 0.8, secondScreenStart],
    [0, 1]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(inputValue);
  };

  return (
    <motion.div
      className="bottom-8 left-1/2 z-40 flex justify-center"
      style={{
        opacity,
        position: "sticky",
      }}
      initial={{ opacity: 0, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.form
        onSubmit={handleSubmit}
        className="relative flex items-center"
        style={{ width: inputWidth }}
      >
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground z-10" />
        <motion.input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={placeholder}
          className="w-full h-14 px-6 pl-14 pr-32
                     bg-input-glass backdrop-blur-xl
                     border border-input-glass
                     rounded-full
                     text-foreground placeholder:text-muted-foreground
                     focus:outline-none focus:border-input-focus focus:shadow-glow
                     transition-all duration-300 ease-out
                     shadow-input"
          whileFocus={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        />
        <motion.button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2
                     bg-foreground text-background
                     px-6 py-2 rounded-full
                     font-medium text-sm
                     hover:bg-foreground/90
                     transition-colors duration-200"
          style={{
            display: showButton,
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Start for free
        </motion.button>
      </motion.form>
    </motion.div>
  );
};
export default ScrollingInput;
