import { defineAction } from "astro:actions"
import { z } from 'astro:schema'

export const server = {
  validateAnswer: {
    handler: async (input: {
      selectedAnswer: number,
      correctAnswer: number,
      currentQuestion: number,
      totalQuestions: number,
      currentScore: number
    }) => {
      const isCorrect = input.selectedAnswer === input.correctAnswer;
      const newScore = isCorrect ? input.currentScore + 1 : input.currentScore;
      
      return {
        success: true,
        data: {
          isCorrect,
          currentScore: newScore,
          currentQuestion: input.currentQuestion + 1,
          isComplete: input.currentQuestion + 1 >= input.totalQuestions
        }
      }
    }
  }
}