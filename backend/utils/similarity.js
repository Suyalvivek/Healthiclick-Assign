export const similarityScore = (userQ, faqQ) => {
  const a = userQ.toLowerCase().split(/\W+/);
  const b = faqQ.toLowerCase().split(/\W+/);
  const setA = new Set(a);

  return b.reduce((score, word) => (setA.has(word) ? score + 1 : score), 0);
};