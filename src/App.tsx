import Tabs from "./components/Tabs";
import ThemeToggle from "./components/ThemeToggle";

import { ThemeProvider } from "./contexts/ThemeContext";
import WebSearch from "./WebSearch";
import Input from "./Input";
import { useState } from "react";

function App() {
  const [activeTab, setActiveTab] = useState("tab1");
  const tabItems = [
    {
      id: "tab1",
      label: "实现web search组件",
      content: <WebSearch />,
    },
    {
      id: "tab2",
      label: "实现输入框效果",
      content: <Input />,
    },
  ];

  return (
    <ThemeProvider>
      <div className="h-full scroll-y-auto   bg-[var(--color-bg-secondary)] transition-colors duration-300">
        <Tabs
          tabsHeaderClassName={activeTab === "tab2" ? "hidden" : ""}
          tabs={tabItems}
          defaultTab="tab1"
          className="size-full"
          onChange={setActiveTab}
        />
        <ThemeToggle />
      </div>
    </ThemeProvider>
  );
}

export default App;
