'use client';
import { useState, useEffect, use } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { useRouter } from 'next/navigation';

const mockQuestions = [
  {
    id: 'q1',
    question: 'What is React?',
    options: [
      'A JavaScript library for building user interfaces',
      'A programming language',
      'A database',
      'A CSS framework',
    ],
  },
  {
    id: 'q2',
    question: 'What is JSX?',
    options: [
      'A syntax extension for JavaScript',
      'A type of database query',
      'A templating engine',
      'A version control system',
    ],
  },
  {
    id: 'q3',
    question: 'How do you pass data to a component from outside?',
    options: ['setState', 'props', 'PropTypes', 'Redux'],
  },
];

type Answers = { [key: string]: string };

export default function QuizPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [timeLeft, setTimeLeft] = useState(10 * 60); // 10 minutes

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prevTime => {
        if (prevTime <= 1) {
          clearInterval(timer);
          // Auto-submit logic
          router.push(`/quiz/${id}/results`);
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [id, router]);

  const currentQuestion = mockQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / mockQuestions.length) * 100;

  const handleAnswerSelect = (answer: string) => {
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: answer }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < mockQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    // In a real app, save answers to Firestore
    console.log('Submitting answers:', answers);
    router.push(`/quiz/${id}/results`);
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}`;
  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-4">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Quiz: Introduction to React</CardTitle>
            <div className="font-mono text-lg font-semibold bg-muted px-3 py-1 rounded-md">
              {formatTime(timeLeft)}
            </div>
          </div>
          <div className="pt-4">
            <Label className="text-muted-foreground">
              Question {currentQuestionIndex + 1} of {mockQuestions.length}
            </Label>
            <Progress value={progress} className="mt-2" />
          </div>
        </CardHeader>
      </Card>
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">{currentQuestion.question}</h2>
            <RadioGroup
              onValueChange={handleAnswerSelect}
              value={answers[currentQuestion.id] || ''}
              className="space-y-2"
            >
              {currentQuestion.options.map((option, index) => (
                <Label
                  key={index}
                  htmlFor={`option-${index}`}
                  className="flex items-center space-x-3 p-4 rounded-lg border hover:bg-accent/50 has-[input:checked]:bg-accent/20 has-[input:checked]:border-primary transition-all cursor-pointer"
                >
                  <RadioGroupItem value={option} id={`option-${index}`} />
                  <span>{option}</span>
                </Label>
              ))}
            </RadioGroup>
          </div>

          <div className="mt-6 flex justify-between">
            <Button
              variant="outline"
              onClick={handlePrev}
              disabled={currentQuestionIndex === 0}
            >
              Previous
            </Button>
            {currentQuestionIndex < mockQuestions.length - 1 ? (
              <Button onClick={handleNext}>Next</Button>
            ) : (
              <Button onClick={handleSubmit}>Finish & Submit</Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
