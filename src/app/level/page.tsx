import Link from "next/link";
import { Bebas_Neue } from "next/font/google";
import { Zap, Timer, Layers, FileText } from "lucide-react";
import { levels } from "../../data/levels";
import { letterLessons } from "@/data/data";
import LevelCard from "./_Components/LevelCard";


const bebas = Bebas_Neue({
    weight: "400",
    subsets: ["latin"],
});

function page() {
    return (
        <main>
            <div className="css flex flex-col gap-3">
                <div className="flex flex-col items-center">
                    <h1 className={`${bebas.className} text-3xl mb-3 text-main relative font-black`}>
                        Choose Your <span className="text-[#f7b722]">Challenge</span>
                        <span className="absolute bg-[#f7b722] w-40 h-1 top-6/12 rounded-[100%] -right-55 max-[700px]:hidden"></span>
                        <span className="absolute bg-[#f7b722] w-40 h-1 top-6/12 rounded-[100%] -left-55 max-[700px]:hidden"></span>
                    </h1>
                    <p className="text-gray-600 mb-3 font-semibold">Build speed. Sharpen accuracy. Beat your best.</p>
                    <div className="border-2 rounded-md border-gray-200 dark:border-gray-800  py-4 px-6 w-full max-w-90 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-main pr-2 border-r border-gray-200 dark:border-gray-700">
                            <Layers size={25} />
                            <p className="flex flex-col items-center">
                                <span className="text-xl font-black">8</span>
                                <span className="text-[14px]">Levels</span>
                            </p>
                        </div>
                        <div className="flex items-center gap-1.5 text-main pr-2 border-r border-gray-200 dark:border-gray-700">
                            <FileText size={25} />
                            <p className="flex flex-col items-center">
                                <span className="text-xl font-black">90</span>
                                <span className="text-[14px]">Words max</span>
                            </p>
                        </div>
                        <div className="flex items-center gap-1.5 text-main">
                            <Timer size={25} />
                            <p className="flex flex-col items-center">
                                <span className="text-xl font-black">120</span>
                                <span className="text-[14px]">sec max</span>
                            </p>
                        </div>
                    </div>
                </div>
                <div className="flex flex-wrap gap-5 mt-4 justify-between">
                    {
                        levels.map((item) => (
                            <LevelCard  key={item.id} id={item.id} bgDifficulty={item.bgDifficulty} src={item.src} word={item.wordCount} duration={item.duration} difficulty={item.difficulty} text={item.text} />
                        ))
                    }
                </div>
            </div>
            <div className="css flex flex-col gap-3 bg-background-two">
                <div className="flex flex-col items-center">
                    <h1 className={`${bebas.className} text-3xl mb-3 text-main relative font-black flex items-center gap-1`}>
                        <Zap className="text-[#f7b722]" size={22} /> Letter Pracice
                        <span className="absolute bg-[#f7b722] w-40 h-1 top-6/12 rounded-[100%] -right-55 max-[700px]:hidden"></span>
                        <span className="absolute bg-[#f7b722] w-40 h-1 top-6/12 rounded-[100%] -left-55 max-[700px]:hidden"></span>
                    </h1>
                    <p className="text-gray-600 mb-3 font-semibold">Master Every Key, One Letter at a Time.</p>
                </div>
                <div className="px-20 max-sm:px-5 py-20 flex flex-wrap justify-center gap-2">
                    {
                        letterLessons.map((letter) => (
                            <Link href={`/practice?practiceId=${letter.id}`} key={letter.id}>
                                <div className="bg-background border boder-gray-200 duration-300 hover:scale-110 rounded-md w-fit px-4 py-3 text-gray-600 font-black">
                                    <span>{letter.letter}</span>
                                </div>
                            </Link>
                        ))
                    }
                </div>
            </div>

        </main>
    )
}

export default page;