"use client";
import { useState, useEffect } from "react";
import { PuckEditor} from "@esima/builder";
import  "@esima/builder/dist/index.css"; 
import { Spin } from "antd";

// خواندن استیت‌های گلوبال از Jotai
import { useAtomValue } from 'jotai';
import { langAtom, dictAtom, dirAtom } from '@/store/i18nAtom';
import { themeAtom } from '@/store/themeAtom';

const myCustomConfig = {
  categories: {
    customPanel: {
      title: "کامپوننت‌های اختصاصی اسیما",
      components: ["EsimaProfileCard"]
    }
  },
  components: {
    EsimaProfileCard: {
      fields: {
        name: { type: "text", label: "نام کاربر" },
        role: { type: "text", label: "نقش" }
      },
      defaultProps: { name: "علی احمدی", role: "مدیر سیستم" },
      render: ({ name, role }) => (
        // این کامپوننت مستقیما از کلاس‌های تیلویند پنل استفاده می‌کند
        <div className="p-6 bg-white shadow-lg rounded-xl border-2 border-indigo-500 m-4">
           <h3 className="text-xl text-indigo-700 font-bold mb-2">کارت پرسنلی: {name}</h3>
           <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm">
             {role}
           </span>
           <p className="mt-4 text-gray-500 text-sm">این کامپوننت در هسته بیلدر وجود ندارد و از بیرون تزریق شده است!</p>
        </div>
      )
    }
  }
};

export default function BuilderDemoPage() {
  const [data, setData] = useState(null);
  
  // دسترسی به زبان، دیکشنری و تم فعلی
  const lang = useAtomValue(langAtom);
  const dict = useAtomValue(dictAtom);
  const dir = useAtomValue(dirAtom);
  const themeMode = useAtomValue(themeAtom);

  useEffect(() => {
    const savedData = localStorage.getItem("esima-builder-demo");
    setData(savedData ? JSON.parse(savedData) : {});
  }, []);

  const handleSave = (newJsonData) => {
    localStorage.setItem("esima-builder-demo", JSON.stringify(newJsonData));
  };

  if (!data) return <div className="flex h-screen items-center justify-center"><Spin size="large" /></div>;

  return (
    <div className="h-screen w-full">
      <PuckEditor 
        initialData={data} 
        onPublish={handleSave}
        dir={dir}
        extraConfig={myCustomConfig}
        lang={lang}
      />
    </div>
  );
}