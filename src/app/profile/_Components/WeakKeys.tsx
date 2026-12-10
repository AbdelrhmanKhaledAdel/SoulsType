/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import { keyboardRows } from "@/data/fingerMapping"
import { useEffect, useState } from "react";


function WeakKeys() {
     const [weakKeys, setWeakKeys] = useState<Record<string, number>>({});

    useEffect(() => {
        try {
            const savedKeys = localStorage.getItem("weak-keys");
            setWeakKeys(savedKeys ? JSON.parse(savedKeys) : {});
        } catch (error) {
            console.error("Failed to read weak keys:", error);
            setWeakKeys({});
        }
    }, []);
    return (
    <div className="flex flex-col gap-3">
        {
            keyboardRows.map((item, index) => (
                <div className="flex items-center justify-center gap-3 max-sm:gap-1" key={index}>
                    {
                        item.map((x) => {
                            
                            return (
                                <div key={x} className={`
                                    ${weakKeys[x] >= 25 ? "bg-red-400": ""}
                                    ${weakKeys[x] >= 50 ? "bg-red-500": ""}
                                    ${weakKeys[x] >= 75 ? "bg-red-700": ""}
                                    ${weakKeys[x] >= 100 ? "bg-red-900": ""}
                                    max-sm:px-3 max-sm:py-2
                                    max-[400px]:px-2! max-[400px]:py-1!
                                    max-sm:text-sm!
                                    bg-background-two
                                    border-2 rounded-md
                                    border-gray-200
                                    w-fit font-black
                                    px-4 py-3 text-gray-600
                                    dark:border-gray-700
                                    ${x === ' ' ? "max-w-80 w-full px-6! py-5! max-[400px]:max-w-40! max-[400px]:py-3! max-[400px]:px-4!" : ""}
                                    ${x === "⬆" ? "max-w-15 w-full" : ""}
                                `}>
                                    <span>{x}</span>
                                </div>
                            )
                        })
                    }
                </div>
            ))
        }
    </div>
    );
}

export default WeakKeys;
