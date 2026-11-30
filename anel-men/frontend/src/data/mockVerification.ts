import type { InterviewQuestion, InterviewStep } from '../types/posts'

export const interviewStep: InterviewStep = {
  current: 2,
  total: 3,
  label: 'Expertise Interview',
}

export const currentQuestionIndex = 0

export const interviewQuestions: InterviewQuestion[] = [
  {
    id: 1,
    question: 'Tell us about a technical problem you solved that changed how you approach your work.',
    hint: 'What was the challenge, what did you try, and what did you learn? Focus on your direct contribution and technical reasoning.',
  },
  {
    id: 2,
    question: 'Describe a decision you made that you would make differently today.',
    hint: 'Be specific about the context, the constraints you were under, and what the outcome taught you.',
  },
  {
    id: 3,
    question: 'How do you decide when a system is good enough to ship?',
    hint: 'Talk about the trade-offs you weigh between correctness, speed, and operability.',
  },
  {
    id: 4,
    question: 'Walk us through how you debug a problem you have never seen before.',
    hint: 'Focus on how you form and test hypotheses when the failure mode is unfamiliar.',
  },
  {
    id: 5,
    question: 'What is a belief about your field that you have changed your mind about?',
    hint: 'Explain what convinced you, and what you do differently now.',
  },
]

export const mockVerification: Record<string, any> = {
  pending: {
    title: "NexusLink — Profile Verification",
    eyebrow: "STEP 2 OF 3 · EXPERTISE INTERVIEW",
    step: "Verify Your Expertise",
    questions: interviewQuestions.slice(0, 2),
    steps: [{ current: 2, total: 3, label: 'STEP 2 OF 3: UNDER EVALUATION' }],
  },
  success: {
    title: "You're verified.",
    eyebrow: "EXPERTISE VERIFIED",
    questions: interviewQuestions.slice(0, 3),
    steps: [{ current: 3, total: 3, label: 'YOU ARE VERIFIED' }],
  },
}
