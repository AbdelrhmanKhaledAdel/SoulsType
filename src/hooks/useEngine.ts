/* eslint-disable react-hooks/set-state-in-effect */
import { useCallback, useEffect, useState } from "react";
import useCountDwonTimer from "./useCountDwonTimer";
import useTyping from "./useTyping";
import { countErrors } from "@/utils/calculateAccuracy";
import { useWords } from "./useWords";
import { recordWeakKeyError } from "@/utils/weakKeys";
// If Finished & Start Testing
export type State = "start" | "run" | "finish";

const useEngine = ({ TimeCount, wordCount, params }: { TimeCount: number, wordCount: number, params: string | number | null }) => {
    const [state, setState] = useState<State>("start");
    const { words, updateWords } = useWords(wordCount, params);
    const { timeLeft, startCountdown, resetCountdown } = useCountDwonTimer(TimeCount);
    const { typed, cursor, clearTyped, resetTotalTyped, totalTyped } = useTyping(state !== "finish" && words.length > 0);
    // Errors Words
    const [errors, setErrors] = useState(0);
    // Start State & Words Finished
    const isStarting = state === "start" && cursor > 0;
    const areWordsFinished = words.length > 0 && cursor === words.length;

    const sumErrors = useCallback(() => {
        const wordsReached = words.substring(0, cursor);
        setErrors((prevErrors) => prevErrors + countErrors(typed, wordsReached));
        
    }, [typed, words, cursor]);

    useEffect(() => {
        if (isStarting) {
            setState("run");
            startCountdown();
        }
    }, [isStarting, startCountdown, cursor]);

    useEffect(() => {
        if (!timeLeft) {
            console.log("time is up...");
            setState("finish");
            sumErrors();
        }
    }, [timeLeft, sumErrors]);

    const isRunning = state === "run";
    useEffect(() => {
        // If State = finish 
        const preventSpaceScroll = (e: { code: string; preventDefault: () => unknown }) => {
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

    useEffect(() => {
        if (areWordsFinished) {
            console.log("Words are Finished...");
            setState("finish");
            sumErrors();
            resetCountdown();
            // updateWords();
            clearTyped();
        }
    }, [cursor, words, clearTyped, typed, areWordsFinished, updateWords, timeLeft, sumErrors, resetCountdown]);

    const restart = useCallback(() => {
        console.log("restarting...");
        resetCountdown();
        resetTotalTyped();
        setState("start");
        setErrors(0);
        updateWords();
        clearTyped()
    }, [
        clearTyped,
        updateWords,
        resetCountdown,
        resetTotalTyped
    ]);

    return {
        state,
        words,
        timeLeft,
        typed,
        errors,
        totalTyped,
        restart
    }
};

export default useEngine; 