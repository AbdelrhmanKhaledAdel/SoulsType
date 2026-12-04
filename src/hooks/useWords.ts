import { useCallback, useState } from "react";
import { faker } from "@faker-js/faker";
import { letterLessons } from "@/data/data";

// Bookcase
const generateWords = (count: number, params: string | number | null) => {
    const characters = letterLessons.find((item) => item.id === params);
    const isNumber: boolean = !Number.isNaN(Number(params))
    return isNumber ? faker.word.words(count).toLowerCase() : characters?.text ?? "";
}

// const generateWords = (count: number) => faker.word.words(count).toLowerCase();

// Words State + Update Now Words
export const useWords = (count: number, params: string | number | null) => {
    const [words, setWords] = useState<string>(generateWords(count, params));
    const updateWords = useCallback(() => setWords(generateWords(count, params)), [count, params]);
    return { words, updateWords };
}