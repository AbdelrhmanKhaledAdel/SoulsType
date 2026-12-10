export function recordWeakKeyError(key: string, expected: string) {
  if (typeof window === "undefined") return;

  const typed = key.at(-1)?.toLowerCase();
  const correct = expected[key.length - 1]?.toLowerCase();

  if (!typed || correct === undefined || typed === correct) return;

  try {
    const errors: Record<string, number> = JSON.parse(
      window.localStorage.getItem("weak-keys") || "{}"
    );

    errors[correct] = (errors[correct] || 0) + 1;

    window.localStorage.setItem(
      "weak-keys",
      JSON.stringify(errors)
    );
  } catch (error) {
    console.error("Failed to save weak key:", error);
  }
}
