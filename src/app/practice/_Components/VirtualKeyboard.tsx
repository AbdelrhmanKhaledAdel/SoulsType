/* eslint-disable react-hooks/set-state-in-effect */
import { keyboardRows } from "@/data/fingerMapping";
import { useState, useEffect } from "react"

function VirtualKeyboard({ userInput }: { userInput: string }) {
    const [isAction, setIsAction] = useState(false);

    useEffect(() => {
        if (!userInput) {
            setIsAction(false);
            return;
        };
        setIsAction(true)
        const timer = setTimeout(() => {
            setIsAction(false)
        }, 500);
        return () => clearTimeout(timer)
    }, [userInput]);

    return (
        <div className=" flex justify-center">
            <div className="flex flex-col gap-3">
                {
                    keyboardRows.map((item, index) => (
                        <div className="flex items-center justify-center gap-3" key={index}>
                            {
                                item.map((x) => {
                                    const Active = isAction && userInput.at(-1) === x
                                    return (
                                        <div key={x} className={`
                                            ${Active ? "bg-main text-white" : "bg-background"}
                                            border-2 rounded-md
                                            border-gray-200
                                            w-fit font-black
                                            px-4 py-3 text-gray-600
                                            dark:border-gray-700
                                            ${x === ' ' ? "max-w-80 w-full px-6 py-5" : ""}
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
        </div>
    )
}

export default VirtualKeyboard