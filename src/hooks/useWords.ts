/* eslint-disable react-hooks/set-state-in-effect */

import { useCallback, useEffect, useState } from "react";
import { faker } from "@faker-js/faker";
import { letterLessons } from "@/data/data";

const generateWords = (
  count: number,
  params: string | number | null
): string => {
  const characters = letterLessons.find(
    (item) => String(item.id) === String(params)
  );

  const isNumber =
    params !== null &&
    params !== "" &&
    !Number.isNaN(Number(params));

  if (isNumber) {
    return faker.word.words(count).toLowerCase();
  }

  return characters?.text ?? "";
};

export const useWords = (
  count: number,
  params: string | number | null
) => {
  // Initial value is identical on server and client
  const [words, setWords] = useState("");

  const updateWords = useCallback(() => {
    setWords(generateWords(count, params));
  }, [count, params]);

  // Generate words after hydration
  useEffect(() => {
    updateWords();
  }, [updateWords]);

  return { words, updateWords };
};
