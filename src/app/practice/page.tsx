/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { RotateCw, ArrowLeft } from "lucide-react";
import Results from "./_Components/Results";
import UserTyping from "./_Components/UserTyping";
import Caret from "./_Components/Caret";
import useEngine from "@/hooks/useEngine";
import { calculateAccuracyPercentage } from "@/utils/calculateAccuracy";
import { levels } from "../../data/levels"
import Link from "next/link";
import VirtualKeyboard from "./_Components/VirtualKeyboard";
import HandsGuide from "./_Components/HandsGuide";
import { recordWeakKeyError } from "@/utils/weakKeys";
import { letterLessons } from "@/data/data";


const Practice = () => {
    const searchParams = useSearchParams();
    const level = searchParams.get("practiceId");
    
    const currentLevel = levels.find(
        (item) => item.id === Number(level)
    );
    const { state, words, timeLeft, typed, errors, totalTyped, restart } = useEngine({
        TimeCount: currentLevel?.duration ?? 30,
        wordCount: currentLevel?.wordCount ?? 15,
        params: level
    });

    const isRunning = state === "run";

    useEffect(() => {
        // If State = finish 
        const preventSpaceScroll = (e: { code: string; preventDefault: () => any }) => {
            if (isRunning && e.code === "Space") return e.preventDefault();
        };
        window.addEventListener("keydown", preventSpaceScroll);
        return () => {
            window.removeEventListener("keydown", preventSpaceScroll)
        }
    }, [isRunning]);

    useEffect(() => {
        recordWeakKeyError(typed, words);
    },[typed, words]);

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const wpm = Math.floor(((totalTyped - errors) / 5) / ((60 - timeLeft) / 60));

    return (
        <main>
            <div className=" flex css flex-col gap-2.5 bg-background-two">
                <Link href="/level"><button className="bg-[#192060] text-white py-2 w-fit px-4 rounded-md flex items-center gap-1.5 cursor-pointer duration-300 hover:bg-main/80"><ArrowLeft /></button></Link>
                <div className="flex items-center flex-col gap-2.5">
                    <div className="bg-background py-3 px-4 rounded-md w-full h-fit">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="relative"
                        >
                            <p className="text-[20px] px-15 py-15 leading-8 text-gray-600 font-semibold">{words}</p>
                            <div className="px-15 py-15 absolute top-0 flex">
                                <UserTyping words={words} userInput={typed} />
                                <Caret />
                            </div>
                        </motion.div>
                    </div>
                    <div className="flex items-center justify-center gap-4 w-full">
                        <button className="bg-main text-white py-2 px-4 rounded-md flex items-center gap-1.5 cursor-pointer duration-300 hover:bg-main/80" onClick={restart}>Restart <RotateCw /></button>
                        <span className={`bg-background py-2 px-4 rounded-md flex items-center gap-1.5 font-bold text-green-500 ${timeLeft <= 15 ? "text-orange-500!" : ""} ${timeLeft === 10 ? "text-red-500!" : ""}`}>{minutes}:{seconds.toString().padStart(2, '0')}</span>
                        <span className="bg-main text-white py-2 px-4 rounded-md flex items-center gap-1.5 font-bold">WPM: {wpm}</span>
                    </div>
                    {
                        state === "finish" ?
                            <Results
                                error={errors}
                                accuracyPercentage={calculateAccuracyPercentage(errors, totalTyped)}
                                total={totalTyped}
                                className="mt-4"
                            /> : <div className="css pb-20! relative">
                                <VirtualKeyboard userInput={typed} />
                                <HandsGuide activeKey={typed} className="w-full max-w-2xl" />
                            </div>
                    }
                </div>
            </div>

        </main>
    );
}

export default Practice;