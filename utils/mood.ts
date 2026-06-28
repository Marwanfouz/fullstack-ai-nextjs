export type SentimentBucket = 'positive' | 'neutral' | 'negative'

export const sentimentBucket = (score: number): SentimentBucket => {
  if (score > 2) return 'positive'
  if (score < -2) return 'negative'
  return 'neutral'
}

export const moodEmoji = (score: number): string => {
  if (score >= 6) return '😄'
  if (score >= 2) return '🙂'
  if (score > -2) return '😐'
  if (score > -6) return '😟'
  return '😢'
}

export const formatSentiment = (score: number): string => {
  if (!Number.isFinite(score)) return '—'
  return score.toFixed(1)
}
