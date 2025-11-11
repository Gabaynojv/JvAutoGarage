
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Car } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    setError('');
    // We only need to pass the email to the login function now
    const success = login(email);
    if (success) {
      toast({
        title: 'Login Successful',
        description: 'Welcome back!',
      });
      router.push('/');
    } else {
      setError('Invalid credentials. Please try again.');
    }
  };

  const demoLogin = (email: string) => {
    setError('');
    const success = login(email);
    if (success) {
      toast({
        title: 'Login Successful',
        description: `Welcome! You're logged in.`,
      });
      router.push('/');
    }
  }

  return (
    <div className="container flex min-h-[calc(100vh-10rem)] items-center justify-center py-12">
      <div className='w-full max-w-md'>
        <Card>
          <CardHeader className="space-y-1 text-center">
            <div className="flex justify-center mb-4">
              <Car className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="text-2xl font-headline">JvAutoGarage</CardTitle>
            <CardDescription>Enter your email below to login to your account</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            {error && (
              <Alert variant="destructive">
                <AlertTitle>Login Failed</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="m@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button className="w-full" onClick={handleLogin}>Login</Button>
            <p className="text-xs text-muted-foreground">Or continue with a demo account</p>
            <div className="grid grid-cols-2 gap-4 w-full">
              <Button variant="outline" className="w-full" onClick={() => demoLogin('user@autolist.com')}>User Account</Button>
              <Button variant="outline" className="w-full" onClick={() => demoLogin('admin@autolist.com')}>Admin Account</Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
