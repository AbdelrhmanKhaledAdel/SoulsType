import { Zap, Timer, File, ArrowRight } from "lucide-react";
import { Bebas_Neue } from "next/font/google";
import Link from "next/link";
import Image from "next/image";

const bebas = Bebas_Neue({
    weight: "400",
    subsets: ["latin"],
});

function LevelCard({ id, text, duration, word, difficulty, src, bgDifficulty }: { id: number, text: string, duration: number, difficulty: string, word: number, src: string, bgDifficulty: string }) {

    return (
        <div className="bg-white overflow-hidden shadow-md dark:bg-[#161b22] w-fit rounded-md hover:shadow-[#f7b722] shadow-gray-500 duration-300 max-w-115" key={id}>
            <div className="relative h-20 overflow-hidden">
                <div className="px-4 py-3 absolute top-0 left-0 z-2 w-full h-full bg-linear-to-r from-white dark:from-[#0d1117] dark:via-[#0d1117]/90 via-white/90 ">
                    <div className="flex items-center justify-between">
                        <h2 className={`text-[#192060] font-black ${bebas.className} text-3xl flex items-center gap-2 ${id === 8 ? "text-yellow-400!" : ""}`}><Zap className="text-yellow-400" /> Level {id}</h2>
                        {id === 1 ? <span className="rounded-full bg-yellow-400 px-3 py-1 text-[10px] font-bold text-[#192060]">START HERE</span> : ""}
                    </div>
                    <p className="text-gray-600 max-w-125 w-full">{text}</p>
                </div>
                <div className="w-fit">
                    <Image src={src} className="bg-cover bg-no-repeat bg-center" width={2000} height={2000} alt={""} />
                </div>
            </div>
            <div className="px-6 py-4 z-2 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-1.5">
                        <span className="text-[#192060] py-1 flex items-center justify-center px-1 rounded-full bg-gray-200 dark:bg-gray-500"><Timer/></span>
                        <div className="flex flex-col">
                            <span className="text-[#192060] font-bold text-[17px]">{duration}s</span>
                            <span className="text-gray-400 font-bold">Time</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="text-[#192060] py-1 flex items-center justify-center px-1 rounded-full bg-gray-200 dark:bg-gray-500"><File/></span>
                        <div className="flex flex-col">
                            <span className="text-[#192060] font-bold text-[17px]">{word}</span>
                            <span className="text-gray-400 font-bold">Words</span>
                        </div>
                    </div>
                    <div className="flex items-center flex-col">
                        <span className={`text-white font-bold text-[13px] bg-[${bgDifficulty}] px-3 rounded-full`}>{difficulty}</span>
                        <span className="text-gray-400 font-bold">Difficulty</span>
                    </div>
                </div>
                <Link href={`/practice?practiceId=${id}`}>
                    <button className={`bg-[#192060] mt-2.5 w-fit flex items-center text-white py-2 px-4 rounded-md duration-300 hover:bg-[#192060]/80 cursor-pointer ${id === 8 ? "bg-[#f7b722]! text-[#192060]! hover:bg-[#f7b722]/80!":""}`}>
                        Start Practice <ArrowRight className="ml-4" />
                    </button>
                </Link>
            </div>
        </div>
    );
}

export default LevelCard;
