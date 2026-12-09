"use client";
import { Edit, RotateCwIcon } from "lucide-react";
import Image from "next/image";
import { Bebas_Neue } from "next/font/google";
import SpeedChart from "@/Components/speed/SpeedChart";
import Statistics from "./_Components/Statistics";
import RecentTests from "./_Components/RecentTests";
import WeakKeys from "./_Components/WeakKeys";

const bebas = Bebas_Neue({
    weight: "400",
    subsets: ["latin"],
});

const user = JSON.parse(
    localStorage.getItem("user") || "{}"
)

const profile = {
    id: crypto.randomUUID(),
    name: user.name,
    email: user.email
}

type WPMData = {
  day: string;
  wpm: number;
};

const data: WPMData[] = [
  { day: "Mon", wpm: 28 },
  { day: "Tue", wpm: 34 },
  { day: "Wed", wpm: 31 },
  { day: "Thu", wpm: 42 },
  { day: "Fri", wpm: 38 },
  { day: "Sat", wpm: 51 },
  { day: "Sun", wpm: 58 },
];

const handleRemoveWeakKeys = () => {
    return localStorage.removeItem("weak-keys");
};

function page() {
    return (
        <main>
            <div className="css max-[700px]:flex-col gap-3 flex items-center justify-between">
                <div className="flex flex-col gap-2 items-center">
                    <div className="max-w-50 w-full relative rounded-full border-4 border-main">
                        <Image src="/avatar.png" alt="" width={2000} height={2000} />
                        <div className="absolute bg-main py-1 px-1.5 rounded-md bottom-5 cursor-pointer left-1 text-white ">
                            <Edit />
                        </div>
                    </div>
                    <button className="bg-main mt-2.5 w-fit text-white py-2 px-4 rounded-md duration-300 hover:bg-main/80 cursor-pointer">Edit Profile</button>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <h1 className={`${bebas.className} text-3xl text-main font-black `}>{profile.name}</h1>
                    <p>{profile.email}</p>
                </div>
            </div>
            <div className="css bg-background-two">
                <SpeedChart data={data} />
            </div>
            <div className="css max-[1000px]:flex-col gap-3 flex items-center justify-between">
                <Statistics />
                <RecentTests />
            </div>
            <div className="css bg-background-two">
                <div className="flex flex-col gap-4 w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-background p-5 shadow-sm">
                    <div className="mb-4">
                        <h2 className={`${bebas.className} text-main font-bold text-2xl`}>Weak Keys</h2>
                        <p className="text-gray-400">Practice the keys you miss most often.</p>
                    </div>
                    <WeakKeys />
                    <div className="flex items-center max-sm:flex-wrap gap-2.5 w-full justify-center">
                        <div className="flex items-center gap-2">
                            <span className="bg-red-950 rounded-full w-4 h-4"></span>
                            <p className="text-gray-400">Errors 100</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="bg-red-800 rounded-full w-4 h-4"></span>
                            <p className="text-gray-400">Errors 75</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="bg-red-600 rounded-full w-4 h-4"></span>
                            <p className="text-gray-400">Errors 50</p>
                        </div>
                         <div className="flex items-center gap-2">
                            <span className="bg-red-400 rounded-full w-4 h-4"></span>
                            <p className="text-gray-400">Errors 25</p>
                        </div>
                         <div className="flex items-center gap-2">
                            <span className="bg-background-two rounded-full w-4 h-4"></span>
                            <p className="text-gray-400">Errors 0</p>
                        </div>
                        <button className="bg-main text-white py-2 px-4 rounded-md flex items-center gap-1.5 cursor-pointer duration-300 hover:bg-main/80" onClick={handleRemoveWeakKeys} ><RotateCwIcon /></button>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default page;
