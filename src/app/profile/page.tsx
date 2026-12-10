/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState } from "react";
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

// User Type
type User = {
  name: string;
  email: string;
};

// WPM Type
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

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);

  // Get User Data
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");

      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to get user:", error);
    }
  }, []);

  // Remove Weak Keys
  const handleRemoveWeakKeys = () => {
    localStorage.removeItem("weak-keys");

    window.dispatchEvent(new Event("weak-keys-updated"));
  };

  return (
    <main>
      {/* Profile Info */}
      <div className="css max-[700px]:flex-col gap-3 flex items-center justify-between">

        <div className="flex flex-col gap-2 items-center">
          <div className="max-w-50 w-full relative rounded-full border-4 border-main">
            <Image
              src="/avatar.png"
              alt="Profile Avatar"
              width={2000}
              height={2000}
            />

            <div className="absolute bg-main py-1 px-1.5 rounded-md bottom-5 cursor-pointer left-1 text-white">
              <Edit />
            </div>
          </div>

          <button className="bg-main mt-2.5 w-fit text-white py-2 px-4 rounded-md duration-300 hover:bg-main/80 cursor-pointer">
            Edit Profile
          </button>
        </div>

        <div className="flex flex-col items-center gap-2">
          <h1 className={`${bebas.className} text-3xl text-main font-black`}>
            {user?.name || "Guest"}
          </h1>

          <p>{user?.email || "No email available"}</p>
        </div>
      </div>

      {/* Speed Chart */}
      <div className="css bg-background-two">
        <SpeedChart data={data} />
      </div>

      {/* Statistics */}
      <div className="css max-[1000px]:flex-col gap-3 flex items-center justify-between">
        <Statistics />
        <RecentTests />
      </div>

      {/* Weak Keys */}
      <div className="css bg-background-two">
        <div className="flex flex-col gap-4 w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-background p-5 shadow-sm">

          <div className="mb-4">
            <h2 className={`${bebas.className} text-main font-bold text-2xl`}>
              Weak Keys
            </h2>

            <p className="text-gray-400">
              Practice the keys you miss most often.
            </p>
          </div>

          <WeakKeys />

          <div className="flex items-center max-sm:flex-wrap gap-2.5 w-full justify-center">

            {[100, 75, 50, 25, 0].map((value) => (
              <div key={value} className="flex items-center gap-2">
                <span
                  className={`rounded-full w-4 h-4 ${
                    value === 100 ? "bg-red-950" :
                    value === 75 ? "bg-red-800" :
                    value === 50 ? "bg-red-600" :
                    value === 25 ? "bg-red-400" :
                    "bg-background-two"
                  }`}
                />

                <p className="text-gray-400">
                  Errors {value}
                </p>
              </div>
            ))}

            <button
              type="button"
              onClick={handleRemoveWeakKeys}
              className="bg-main text-white py-2 px-4 rounded-md flex items-center gap-1.5 cursor-pointer duration-300 hover:bg-main/80"
            >
              <RotateCwIcon />
            </button>

          </div>
        </div>
      </div>
    </main>
  );
}
