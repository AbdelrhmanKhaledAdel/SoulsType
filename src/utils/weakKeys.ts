export function recordWeakKeyError(key: string, expected: string) {
  const typed = key.at(-1)?.toLowerCase();
  const correct = expected[key.length -1]?.toLowerCase();
  if(!typed || typed === correct) return;
  const errors: Record<string, number> = JSON.parse(
    localStorage.getItem("weak-keys") || "{}"
  );
  errors[correct] = (errors[correct] || 0) + 1;
  localStorage.setItem("weak-keys", JSON.stringify(errors));
}
