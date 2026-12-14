import type { LearningStyle, QuizAnswers, QuizResult } from "../types/quiz";

const LEARNING_STYLES: LearningStyle[] = ["visual", "auditory", "kinesthetic"];

export function calculateResult(answers: QuizAnswers): QuizResult {
  const scores: Record<LearningStyle, number> = {
    visual: 0,
    auditory: 0,
    kinesthetic: 0,
  };

  Object.values(answers).forEach((answer) => {
    scores[answer.style] += 1;
  });

  const totalAnswers = Object.values(scores).reduce(
    (total, score) => total + score,
    0,
  );

  const percentages: Record<LearningStyle, number> = {
    visual: 0,
    auditory: 0,
    kinesthetic: 0,
  };

  if (totalAnswers > 0) {
    LEARNING_STYLES.forEach((style) => {
      percentages[style] = Math.round((scores[style] / totalAnswers) * 100);
    });
  }

  const highestScore = Math.max(...Object.values(scores));

  const primaryStyles =
    totalAnswers === 0
      ? []
      : LEARNING_STYLES.filter((style) => scores[style] === highestScore);

  return {
    scores,
    percentages,
    primaryStyles,
  };
}
