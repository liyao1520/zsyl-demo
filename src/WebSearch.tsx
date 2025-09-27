import { useEffect, useState } from "react";
import ScrollableList from "./components/ScrollableList";
import ShinyText from "./components/ShinyText";

interface WebSearchData {
  desc: string;
  icon: string;
  title: string;
  url: string;
}
interface SSEData {
  id: string;
  conversation_id: string;
  message_id: string;
  role: string;
  content: {
    id: string;
    items: WebSearchData[];
    title: string;
    type: string;
  }[];
}
const mockSSE = (cb: (data: string) => void) => {
  setTimeout(() => {
    cb(
      `data: {"id":"tooluse_Gfv6ofqVQy2cPjIVKnvvjA","conversation_id":"799ae5a8-19e0-44d5-9b65-ca4368f0a7f0","message_id":"tooluse_Gfv6ofqVQy2cPjIVKnvvjA","role":"assistant","content":[{"id":"2a6b9602-2ef9-43e7-9090-8bfb5de33a9b","items":[],"title":"Online Search Results","type":"onlineSearch"}],"timestamp":1757919843280}`
    );
  }, 300);
  setTimeout(() => {
    cb(
      `data: {"id":"tooluse_Gfv6ofqVQy2cPjIVKnvvjA","conversation_id":"799ae5a8-19e0-44d5-9b65-ca4368f0a7f0","message_id":"tooluse_Gfv6ofqVQy2cPjIVKnvvjA","role":"assistant","content":[{"id":"cb056d18-e0c1-4a67-9fa8-c4f39b3a8052","items":[{"desc":"Leonard A. Lauder, Philanthropist and Cosmetics Heir, Dies at 92","icon":"https://www.nytimes.com/vi-assets/static-assets/ios-ipad-144x144-28865b72953380a40aa43318108876cb.png","title":"nytimes.com","url":"https://www.nytimes.com/2025/06/15/business/leonard-a-lauder-dead.html"},{"desc":"Family links Microsoft death to overwork, burnout | Windows Central","icon":"https://cdn.mos.cms.futurecdn.net/flexiimages/e3utnesr6b1647264394.png","title":"windowscentral.com","url":"https://www.windowscentral.com/microsoft/microsoft-engineer-found-dead-at-silicon-valley-campus-sparks-renewed-debate-over-tech-burnout"},{"desc":"Thomas Siebel - Wikipedia","icon":"https://en.wikipedia.org/static/favicon/wikipedia.ico","title":"wikipedia.org","url":"https://en.wikipedia.org/wiki/Thomas_Siebel"},{"desc":"Family of Microsoft employee who died warn tech companies not to ...","icon":"https://padailypost.com/wp-content/uploads/2017/07/post_logo-smaller-2.png","title":"padailypost.com","url":"https://padailypost.com/2025/08/29/family-of-microsoft-employee-who-died-warn-tech-companies-not-to-overwork-workers/"},{"desc":"Obituaries - Autumn 2025 - STANFORD magazine","icon":"https://stanfordmag.org/packs/media/images/favicon-893e94720235aa87bb04006d499f4bc7.png","title":"stanfordmag.org","url":"https://stanfordmag.org/contents/obituaries-autumn-2025"},{"desc":"Yahoo! Finance Meet all 33 Silicon Valley power players at Trump’s high-profile tech dinner—and here’s Elon Musk’s explanation for why he wasn’t there","icon":"https://s.yimg.com/cv/apiv2/default/finance/favicon-180x180.png","title":"yahoo.com","url":"https://finance.yahoo.com/news/meet-33-silicon-valley-power-144226245.html"},{"desc":"Wikipedia Silicon Valley - Wikipedia","icon":"https://en.wikipedia.org/static/favicon/wikipedia.ico","title":"wikipedia.org","url":"https://en.wikipedia.org/wiki/Silicon_Valley"},{"desc":"Washingtonian Meet DC’s 2025 Tech Titans - Washingtonian","icon":"https://www.washingtonian.com/wp-content/themes/washingtonian/favicon.ico","title":"washingtonian.com","url":"https://www.washingtonian.com/2025/09/09/meet-dcs-2025-tech-titans/"},{"desc":"NYTimes C. Richard Kramlich, Early Investor in Silicon Valley, Dies at 89 - The New York Times","icon":"https://www.nytimes.com/vi-assets/static-assets/ios-ipad-144x144-28865b72953380a40aa43318108876cb.png","title":"nytimes.com","url":"https://www.nytimes.com/2025/02/06/technology/c-richard-kramlich-dead.html"},{"desc":"Bloomberg Microsoft Engineer Pratik Pandey Dies on Silicon Valley Campus - Bloomberg","icon":"https://www.bloomberg.com/favicon-black.png","title":"bloomberg.com","url":"https://www.bloomberg.com/news/articles/2025-08-28/microsoft-engineer-pratik-pandey-dies-on-silicon-valley-campus"}],"title":"Online Search Results","type":"onlineSearch"}],"timestamp":1757919843280}`
    );
  }, 3300);
};

const WebSearch = () => {
  const [searchResults, setSearchResults] = useState<WebSearchData[]>([]);
  useEffect(() => {
    let ignore = false;
    mockSSE((data) => {
      if (ignore) return;
      const webSearchData = JSON.parse(data.split("data: ")[1]) as SSEData;
      setSearchResults(webSearchData.content[0].items);
    });
    return () => {
      ignore = true;
    };
  }, []);
  return (
    <div className="m-4 p-4 border border-[var(--color-border)]   rounded-3xl max-w-[700px]">
      <ShinyText
        className="font-bold"
        text="Web Searching..."
        disabled={false}
        speed={3}
      />
      {searchResults.length > 0 && (
        <ScrollableList
          items={searchResults.map((item) => ({
            id: item.url,
            content: (
              <div className="flex items-center space-x-3 overflow-hidden">
                <img src={item.icon} alt={item.title} className="w-4 h-4" />
                <span className="flex-shrink-0 text-nowrap">{item.title}</span>
                <span className="flex-shrink-0 text-stone-500">|</span>
                <span className="flex-1 truncate text-nowrap">{item.desc}</span>
              </div>
            ),
          }))}
          height="96px"
          className="rounded-lg"
          showScrollToBottom={true}
        />
      )}
    </div>
  );
};

export default WebSearch;
