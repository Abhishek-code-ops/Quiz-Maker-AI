import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ProfilePage() {
  const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar-80');
  return (
    <div>
      <h1 className="font-headline text-3xl font-bold mb-8">Profile</h1>
      <Card className="max-w-2xl">
        <CardHeader>
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src={userAvatar?.imageUrl} alt="@user" data-ai-hint={userAvatar?.imageHint}/>
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-2xl">User</CardTitle>
              <CardDescription>user@example.com</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            More profile information and settings will be available here.
          </p>
          <Button className="mt-4">Edit Profile</Button>
        </CardContent>
      </Card>
    </div>
  );
}
