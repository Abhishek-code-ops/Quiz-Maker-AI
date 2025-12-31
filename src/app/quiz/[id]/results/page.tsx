import { BarChart, Trophy, Clock, CheckCircle, XCircle, Download } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import Link from 'next/link';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

const mockResults = {
  score: 66,
  totalQuestions: 3,
  correctAnswers: 2,
  timeTaken: '05:30', // mm:ss
  questions: [
    {
      question: 'What is React?',
      userAnswer: 'A JavaScript library for building user interfaces',
      correctAnswer: 'A JavaScript library for building user interfaces',
      correct: true,
    },
    {
      question: 'What is JSX?',
      userAnswer: 'A templating engine',
      correctAnswer: 'A syntax extension for JavaScript',
      correct: false,
    },
    {
      question: 'How do you pass data to a component from outside?',
      userAnswer: 'props',
      correctAnswer: 'props',
      correct: true,
    },
  ],
};

export default function ResultsPage({ params }: { params: { id: string } }) {
    const accuracy = (mockResults.correctAnswers / mockResults.totalQuestions) * 100;
  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl">Quiz Results</h1>
        <p className="text-muted-foreground mt-1">
          Here's how you performed on the "Introduction to React" quiz.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Your Score</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{mockResults.score}%</div>
            <p className="text-xs text-muted-foreground">
              {mockResults.correctAnswers} out of {mockResults.totalQuestions}{' '}
              correct
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Time Taken</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{mockResults.timeTaken}</div>
            <p className="text-xs text-muted-foreground">Out of 10:00 minutes</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Accuracy</CardTitle>
            <BarChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{accuracy.toFixed(0)}%</div>
            <Progress value={accuracy} className="h-2 mt-2" />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Question Analysis</CardTitle>
          <CardDescription>Review your answers below.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]">#</TableHead>
                <TableHead>Question</TableHead>
                <TableHead>Your Answer</TableHead>
                <TableHead>Correct Answer</TableHead>
                <TableHead className="text-right">Result</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockResults.questions.map((q, index) => (
                <TableRow key={index} className={!q.correct ? 'bg-destructive/5' : ''}>
                  <TableCell className="font-medium">{index + 1}</TableCell>
                  <TableCell className="font-medium">{q.question}</TableCell>
                  <TableCell
                    className={cn(
                      q.correct ? 'text-green-600' : 'text-destructive'
                    )}
                  >
                    {q.userAnswer}
                  </TableCell>
                  <TableCell className="text-green-600">{q.correctAnswer}</TableCell>
                  <TableCell className="text-right">
                    {q.correct ? (
                      <CheckCircle className="h-5 w-5 text-green-600 inline" />
                    ) : (
                      <XCircle className="h-5 w-5 text-destructive inline" />
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button variant="outline"><Download className="mr-2 h-4 w-4" />Export as PDF</Button>
          <Button asChild>
            <Link href="/">Back to Dashboard</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
