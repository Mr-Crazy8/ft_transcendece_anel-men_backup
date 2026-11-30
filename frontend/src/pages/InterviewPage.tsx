import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import ProgressBar from '../components/ui/ProgressBar'
import SectionHeader from '../components/ui/SectionHeader'

const QUESTIONS = [
    {
        id: 1,
        question: 'Describe a time you had to debug a complex distributed system issue What tools did you use?',
        expectedKeyPoints: ['distributed tracing', 'logs', 'metrics', 'hypothesis-driven debugging'],
    },
    {
        id: 2,
        question: 'How would you design a rate limiter for a  high-throughput API? Consider edge cases.',
        expectedKeyPoints: ['token bucket', 'sliding window', 'distributed coordination', 'burst handling'],
    },
    {
        id: 3,
        question: 'Explain the CAP theorem and how you choose consistency vs availability in practice.',
        expectedKeyPoints: ['partition tolerance', 'trade-offs', 'eventual consistency', 'strong consistency use cases'],
    },
    {
        id: 4,
        question: 'What are thy key challenges in maintaining data consistency across microservices?',
        expectedKeyPoints: ['saga pattern', 'eventual consistency', 'outbox pattern', 'idempotency'],
    },
    {
       id: 5,
       question: 'How do you approach capacity planning for a rapidly growing service?',
       expectedKeyPoints: ['load testing', 'bottleneck identification', 'auto-scaling', 'cost optimization'],                                                                                                                                                                                                                                                                
    },
]




export default function InterviewPage() {
    const [currentStep, setCurrentStep] = useState(0)
    const [answers, setAnswers] = useState<Record<number, string>>({})
    const navigate = useNavigate()


    const currentQuestion = QUESTIONS[currentStep]


    const progress = ((currentStep + 1) / QUESTIONS.length) * 100

    const handleAnswerChange = (text: string) => {
        setAnswers((prev) => ({ ...prev, [currentQuestion.id]: text}))
    }

    const handleNext = () => {
        if (currentStep < QUESTIONS.length - 1) {
            setCurrentStep((prev) => prev +1)
        }
        else {
            console.log('Interview submitted:', answers)
            navigate('/interview/pending')
        }
    }


    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep((prev) => prev - 1)
        }
    }

    return (
        <section className="mx-auto max-w-3xl py-8">
            <ProgressBar value={progress} />

            <SectionHeader 
                title={`Interview - Question ${currentStep + 1} of ${QUESTIONS.length}`}
            />
            <div className="space-y-6">
                <div className="bg-[#1A1B22] border border-[#2A2B35] rounded-lg p-6">
                    <p className="text-lg leading-relaxed text-[#F4F4F7]">
                        {currentQuestion.question}
                    </p>
                </div>
                <div>
                    <label htmlFor="answer" className="block text-sm font-medium text-[#F4F4F7] mb-2">Your answer</label>
                    <textarea 
                        id="answer"
                        value={answers[currentQuestion.id] || ''}
                        onChange={(e) => handleAnswerChange(e.target.value)}
                        className="w-full min-h-[160px] resize-none bg-[#14151C] border border-[#2A2B35] rounded-lg px-4 py-3 text-[#F4F4F7] placeholder:text-[#6D7689] focus:border-[#6C63FF] focus:outline-none transition-colors"
                        placeholder="Type your answer here"
                        rows={6}                    
                    />
                </div>
                <div className="flex justify-between pt-4 border-t border-[#2A2B35]">
                    {currentStep > 0 && (
                        <Button type="button" variant="ghost" onClick={handleBack}>
                            Back
                        </Button>
                    )}
                    <Button 
                        type="button"
                        onClick={handleNext}
                        disabled={!answers[currentQuestion.id]?.trim()}                    
                    >
                        {currentStep === QUESTIONS.length - 1 ? 'Submit Interview' : 'Next'}
                    </Button>
                </div>
            </div>
        </section>
    )
}