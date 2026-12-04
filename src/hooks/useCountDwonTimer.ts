import { useState, useCallback, useRef, useEffect } from "react";

const useCountDwonTimer = (seconds: number) => {
    const [timeLeft, setTimeLeft] = useState(seconds);
    const interValRef = useRef<NodeJS.Timeout | null>(null);
    // Start Time + Time minus Every Second
    const startCountdown = useCallback(() => {
        console.log("starting Countdown...");
        interValRef.current = setInterval(() =>  setTimeLeft((timeLeft) => timeLeft - 1), 1000);
    }, [setTimeLeft])
    // Resert Time + Clear Time
    const resetCountdown = useCallback(() => {
        console.log("resetting Countdown...");
        if (interValRef.current) {
            clearInterval(interValRef.current);
            setTimeLeft(seconds);
        }
    }, [seconds]);
    // If Time Finished
    useEffect(() => {
        if (!timeLeft && interValRef.current) clearInterval(interValRef.current);
    }, [timeLeft, interValRef]);

    return { timeLeft, startCountdown, resetCountdown }
}

export default useCountDwonTimer;