export const getSentimentTone = (sentiment) => {
  const value = (sentiment || '').toLowerCase();
  if (value.includes('pos')) return 'positive';
  if (value.includes('neg')) return 'negative';
  return 'neutral';
};

export const sentimentClass = (sentiment) => {
  const tone = getSentimentTone(sentiment);
  if (tone === 'positive') return 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40';
  if (tone === 'negative') return 'bg-rose-500/20 text-rose-300 border-rose-400/40';
  return 'bg-slate-500/20 text-slate-300 border-slate-400/40';
};
