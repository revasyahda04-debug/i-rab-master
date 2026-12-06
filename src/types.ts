export type WordAnalysis = {
  word: string
  role: string
  status: string
  sign: string
  reason: string
  relation: string
}
export type Exercise = {
  id: number
  level: number
  title: string
  sentence: string
  translation: string
  words: WordAnalysis[]
}
