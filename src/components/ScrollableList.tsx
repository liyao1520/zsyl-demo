import React, { useRef, useEffect, useState, useCallback } from "react";

interface ScrollableListProps {
  items: Array<{
    id: string | number;
    content: React.ReactNode;
  }>;
  height?: string;
  className?: string;
  itemClassName?: string;
  showShadows?: boolean;
  autoScroll?: boolean;
  showScrollToBottom?: boolean;
  scrollItemDelay?: number;
}

const ScrollableList: React.FC<ScrollableListProps> = ({
  items,
  height = "300px",
  className = "",
  itemClassName = "",
  showShadows = true,
  autoScroll = true,
  scrollItemDelay = 500,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showTopShadow, setShowTopShadow] = useState(false);
  const [showBottomShadow, setShowBottomShadow] = useState(false);

  const [hasInitialized, setHasInitialized] = useState(false);

  const animateToBottom = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const itemHeight = container.scrollHeight / items.length;
    const currentTop = container.scrollTop;
    for (let i = 0; i < items.length; i++) {
      setTimeout(() => {
        const container = scrollContainerRef.current;
        if (!container) return;
        container.scrollTo({
          top: currentTop + itemHeight * i,
          behavior: "smooth",
        });
      }, scrollItemDelay * i);
    }
  }, [items.length, scrollItemDelay]);

  const checkScrollPosition = useCallback(() => {
    if (!scrollContainerRef.current) return;

    const { scrollTop, scrollHeight, clientHeight } =
      scrollContainerRef.current;

    // 检查是否在顶部
    setShowTopShadow(scrollTop > 0);

    // 检查是否在底部
    const isAtBottom = scrollTop >= scrollHeight - clientHeight - 1;
    setShowBottomShadow(!isAtBottom);
  }, []);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    // 初始检查
    checkScrollPosition();

    // 添加滚动监听器
    container.addEventListener("scroll", checkScrollPosition);

    // 只在初始化时自动滚动到底部（如果启用且未初始化过）
    if (autoScroll && items.length > 0 && !hasInitialized) {
      // 使用 setTimeout 确保 DOM 已更新
      setHasInitialized(true);
      animateToBottom();
    }

    return () => {
      container.removeEventListener("scroll", checkScrollPosition);
    };
  }, [items, autoScroll, checkScrollPosition, hasInitialized, animateToBottom]);

  return (
    <div className={`relative ${className}`}>
      {/* 顶部阴影 */}
      {showShadows && showTopShadow && (
        <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-[var(--shadow-gradient-top)] via-[var(--shadow-gradient-middle)] to-transparent z-10 pointer-events-none" />
      )}

      {/* 滚动容器 */}
      <div
        ref={scrollContainerRef}
        className="overflow-y-auto scroll-smooth hide-scrollbar"
        style={{
          height,
        }}
      >
        <div>
          {items.map((item) => (
            <div
              key={item.id}
              className={` text-md text-stone-500 py-1
                ${itemClassName}
              `}
            >
              {item.content}
            </div>
          ))}
        </div>
      </div>

      {/* 底部阴影 */}
      {showShadows && showBottomShadow && (
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[var(--shadow-gradient-top)] via-[var(--shadow-gradient-middle)] to-transparent z-10 pointer-events-none" />
      )}
    </div>
  );
};

export default ScrollableList;
