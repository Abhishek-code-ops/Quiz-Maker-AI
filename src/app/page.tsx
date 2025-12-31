import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Activity,
  BarChart2,
  BookOpenCheck,
  Clock,
  FileText,
  PlusCircle,
  TrendingUp,
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const recentQuizzes = [
    { id: '1', title: 'Introduction to React', questions: 10, time: 5 },
    { id: '2', title: 'Advanced JavaScript Concepts', questions: 20, time: 15 },
    { id: '3', title: 'Firebase Fundamentals', questions: 15, time: 10 },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, here's a summary of your activities.
          </p>
        </div>
        <Button asChild size="lg" className="w-full sm:w-auto">
          <Link href="/create">
            <PlusCircle />
            Create New Quiz
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Quizzes</CardTitle>
            <BookOpenCheck className="text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+2 since last month</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Score</CardTitle>
            <TrendingUp className="text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85%</div>
            <p className="text-xs text-muted-foreground">+5% since last month</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Quizzes</CardTitle>
            <Activity className="text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Ready to take</p>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="text-2xl mb-4">
          Recent Quizzes
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {recentQuizzes.map(quiz => (
            <Card key={quiz.id} className="flex flex-col hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl">{quiz.title}</CardTitle>
                <CardDescription className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-2">
                  <span className="flex items-center gap-1.5 text-sm">
                    <FileText className="size-4" />
                    {quiz.questions} Questions
                  </span>
                  <span className="flex items-center gap-1.5 text-sm">
                    <Clock className="size-4" />
                    {quiz.time} min
                  </span>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow" />
              <CardFooter className="flex justify-between">
                <Button variant="outline" asChild>
                  <Link href={`/quiz/${quiz.id}/results`}>
                    <BarChart2 /> View Results
                  </Link>
                </Button>
                <Button asChild>
                  <Link href={`/quiz/${quiz.id}`}>Start Quiz</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
