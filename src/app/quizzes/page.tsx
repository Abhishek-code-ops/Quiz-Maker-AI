import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function QuizzesPage() {
  return (
    <div>
      <h1 className="font-headline text-3xl font-bold mb-8">My Quizzes</h1>
      <div className="grid gap-4">
        <Card className='text-center py-10'>
          <CardHeader>
            <CardTitle>No quizzes found</CardTitle>
            <CardDescription className='mt-2'>
              Create your first quiz to see it here.
            </CardDescription>
          </CardHeader>
          <Button asChild>
            <Link href="/create">Create Quiz</Link>
          </Button>
        </Card>
      </div>
    </div>
  );
}
