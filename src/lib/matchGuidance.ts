import { guidance } from '../data/careGuidance'

export function normalizeQuestion(question: string) {
  return question.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim()
}

// These explicit phrases can only redirect to human help. They cannot establish safety.
const dangerPhrases = [
  /\b(cannot|cant|can t|can not|unable to|struggling to|hard to) breathe\b/,
  /\b(isnt|isn t|arent|not|no longer|stopped|stop|stops|difficulty|trouble|problems?) breathing\b/,
  /\b(choking|gasping|cardiac arrest|heart attack|chest pain|stroke|unconscious|unresponsive|passed out|wont wake up|not responding|severe bleeding|bleeding heavily|overdose|seizure)\b/,
  /\b(emergency|immediate danger|in danger|missing|wandered off|cant find (him|her|them|mom|dad)|suicide|suicidal|(kill|hurt|harm) (myself|himself|herself|themselves)|want to die)\b/,
]

export function hasExplicitDanger(question: string) {
  // Exclude only first-person work absences before punctuation is removed.
  // “Mom went missing, work called” must still show urgent contacts.
  const normalized = normalizeQuestion(question.replace(/\bi(?: keep| am|['’]m) missing work\b/gi, ' '))
  return dangerPhrases.some(pattern => pattern.test(normalized))
}

export function searchGuidance(question: string) {
  const normalized = normalizeQuestion(question)
  if (!normalized || hasExplicitDanger(question)) return []
  // Broad topics can open the library, but never infer a topic from a condition
  // mentioned in a longer, unsupported question (such as a medication dose).
  if (/^(dementia|alzheimers?)( care| caregiving| disease)?$/.test(normalized)) {
    return guidance.filter(item => ['diagnosis', 'late-day-agitation', 'peer-support'].includes(item.id))
  }
  const padded = ` ${normalized} `
  return guidance
    .map((item) => ({
      item,
      score: item.keywords.reduce((total, keyword) => total + (padded.includes(` ${normalizeQuestion(keyword)} `) ? keyword.split(' ').length : 0), 0),
    }))
    .filter(({ score }) => score > 0).sort((a, b) => b.score - a.score).map(({ item }) => item)
}
