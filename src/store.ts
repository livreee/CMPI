import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { questions } from './data/questions'

interface Quiz {
  answers: number[]
  index: number
  choose: (value: number) => void
  back: () => void
  reset: () => void
}

export const useQuiz = create<Quiz>()(persist((set) => ({
  answers: [], index: 0,
  choose: value => set(({ index, answers }) => ({
    answers: [...answers.slice(0, index), value, ...answers.slice(index + 1)],
    index: Math.min(index + 1, questions.length - 1),
  })),
  back: () => set(({ index }) => ({ index: Math.max(0, index - 1) })),
  reset: () => set({ answers: [], index: 0 }),
}), {
  name: 'cmti-quiz',
  version: 1,
  merge(stored, current) {
    const data = stored as Partial<Quiz> | undefined
    if (!data || !Array.isArray(data.answers) || data.answers.length > questions.length ||
      !data.answers.every((answer, i) => Number.isInteger(answer) && questions[i]?.options[answer]) ||
      !Number.isInteger(data.index) || data.index! < 0 ||
      data.index! > Math.min(data.answers.length, questions.length-1)) return current
    return { ...current, index: data.index!, answers: data.answers }
  },
}))
