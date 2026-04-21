import React, { useState } from "react";
import { Monitor, Tablet, Smartphone, LaptopMinimal } from "lucide-react";
import { Segmented } from "antd";

export const ResponsiveControl = ({ children, t }: { 
  children: (viewport: "desktop" | "laptop" | "tablet" | "mobile") => React.ReactNode;
  t: any;
}) => {
  const [viewport, setViewport] = useState<"desktop" | "laptop" | "tablet" | "mobile">("desktop");
  return (
    <div className="flex flex-col">
      <div className="flex justify-between items-center !mb-2">
        <span className="text-sm text-gray-500 font-semibold">{t?.responsive}</span>
        <Segmented
          styles={{label:{display:'grid'},icon:{alignSelf:'center'}}}
          size={'medium'}
          value={viewport}
          onChange={(v) => setViewport(v as any)}
          options={[
            { value: 'desktop', icon: <Monitor size={16} /> },
            { value: 'laptop', icon: <LaptopMinimal size={16} /> },
            { value: 'tablet', icon: <Tablet size={16} /> },
            { value: 'mobile', icon: <Smartphone size={16} /> },
          ]}
        />
      </div>
      {children(viewport)}
    </div>
  );
};