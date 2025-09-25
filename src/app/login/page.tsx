'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth, useFirestore, setDocumentNonBlocking } from '@/firebase';
import {
  initiateEmailSignUp,
  initiateEmailSignIn,
} from '@/firebase/non-blocking-login';
import { useRouter } from 'next/navigation';
import { Logo } from '@/components/logo';
import {
  createUserWithEmailAndPassword,
  getAdditionalUserInfo,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth';
import { doc } from 'firebase/firestore';
import Image from 'next/image';

function GoogleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      width="24px"
      height="24px"
      {...props}
    >
      <path
        fill="#FFC107"
        d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
      />
      <path
        fill="#FF3D00"
        d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
      />
      <path
        fill="#4CAF50"
        d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.222,0-9.658-3.302-11.45-7.916l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
      />
      <path
        fill="#1976D2"
        d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C42.02,35.846,44,30.228,44,24C44,22.659,43.862,21.35,43.611,20.083z"
      />
    </svg>
  );
}

export default function LoginPage() {
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();

  const createProfile = async (uid: string, email: string | null, type: string, displayName?: string | null) => {
      const [firstName, ...lastName] = displayName?.split(' ') ?? ['', ''];
      
      if (type === 'jobSeeker') {
        const jobSeekerRef = doc(firestore, 'job_seeker_profiles', uid);
        setDocumentNonBlocking(
          jobSeekerRef,
          {
            id: uid,
            email: email,
            firstName: firstName,
            lastName: lastName.join(' '),
            skills: [],
          },
          { merge: true }
        );
      } else {
        const jobPosterRef = doc(firestore, 'job_poster_profiles', uid);
        setDocumentNonBlocking(
          jobPosterRef,
          {
            id: uid,
            email: email,
            companyName: '',
          },
          { merge: true }
        );
      }
  }

  const handleGoogleSignIn = async (userType: 'jobSeeker' | 'jobPoster') => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const additionalInfo = getAdditionalUserInfo(result);

      if (user && additionalInfo?.isNewUser) {
        await createProfile(user.uid, user.email, userType, user.displayName);
      }
      router.push('/home');
    } catch (error) {
      console.error('Google sign in error', error);
    }
  };
  
  const RoleSelector = ({ value, onValueChange }: { value: string, onValueChange: (value: string) => void }) => (
    <div className="space-y-2">
      <Label>I am a...</Label>
      <RadioGroup
        value={value}
        onValueChange={onValueChange}
        className="flex gap-4"
      >
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="jobSeeker" id="r1" />
          <Label htmlFor="r1" className="font-normal cursor-pointer">Job Seeker</Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="jobPoster" id="r2" />
          <Label htmlFor="r2" className="font-normal cursor-pointer">Job Poster</Label>
        </div>
      </RadioGroup>
    </div>
  );
  
  const AuthForm = ({ isSignUp = false }: { isSignUp?: boolean }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [userType, setUserType] = useState('jobSeeker');

    const handleSignUp = async () => {
      try {
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );
        const user = userCredential.user;

        if (user) {
          await createProfile(user.uid, user.email, userType);
        }
        router.push('/home');
      } catch (error) {
        console.error('Sign up error', error);
      }
    };

    const handleSignIn = () => {
      initiateEmailSignIn(auth, email, password);
      router.push('/home');
    };

    const title = isSignUp ? "Create an account" : "Welcome back";
    const description = isSignUp ? "Enter your details below to get started." : "Sign in to access your dashboard.";
    const buttonText = isSignUp ? "Sign Up" : "Sign In";
    const actionHandler = isSignUp ? handleSignUp : handleSignIn;
    
    return (
        <div className="space-y-4">
            <div>
                <h2 className="text-2xl font-bold tracking-tight text-accent">{title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{description}</p>
            </div>
          
            <div className="space-y-4">
                <RoleSelector value={userType} onValueChange={setUserType} />
                
                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-card px-2 text-muted-foreground">
                            {isSignUp ? 'Sign up with' : 'Sign in with'}
                        </span>
                    </div>
                </div>

                <Button variant="outline" className="w-full" onClick={() => handleGoogleSignIn(userType as 'jobSeeker' | 'jobPoster')}>
                    <GoogleIcon className="mr-2 h-5 w-5" />
                    Google
                </Button>

                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-card px-2 text-muted-foreground">
                            Or continue with email
                        </span>
                    </div>
                </div>
                
                <div className="space-y-4">
                  <div className="space-y-2">
                      <Label htmlFor={`email-${isSignUp ? 'signup' : 'signin'}`}>Email address</Label>
                      <Input
                          id={`email-${isSignUp ? 'signup' : 'signin'}`}
                          type="email"
                          placeholder="name@example.com"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                      />
                  </div>
                  <div className="space-y-2">
                      <Label htmlFor={`password-${isSignUp ? 'signup' : 'signin'}`}>Password</Label>
                      <Input
                          id={`password-${isSignUp ? 'signup' : 'signin'}`}
                          type="password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                      />
                  </div>
                </div>

                <Button className="w-full" onClick={actionHandler}>
                  {buttonText}
                </Button>
            </div>
        </div>
    );
  };

  const SignInForm = () => <AuthForm />;
  const SignUpForm = () => <AuthForm isSignUp />;

  return (
    <div className="min-h-screen w-full lg:grid lg:grid-cols-2">
      <div className="flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
            <div className="flex flex-col space-y-2 text-center">
              <div className="mx-auto h-12 w-auto">
                <Logo />
              </div>
            </div>
            <Tabs defaultValue="sign-in" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="sign-in">Sign In</TabsTrigger>
                <TabsTrigger value="sign-up">Sign Up</TabsTrigger>
            </TabsList>
            <TabsContent value="sign-in">
                <Card className="border-0 shadow-none">
                    <CardContent className="pt-6">
                        <SignInForm />
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="sign-up">
                <Card className="border-0 shadow-none">
                    <CardContent className="pt-6">
                        <SignUpForm />
                    </CardContent>
                </Card>
            </TabsContent>
            </Tabs>
        </div>
      </div>
      <div className="hidden bg-muted lg:block relative">
        <Image
          src="https://picsum.photos/seed/job-market/1200/1800"
          alt="Image"
          width="1200"
          height="1800"
          data-ai-hint="business people meeting"
          className="h-full w-full object-cover dark:brightness-[0.3]"
        />
         <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
         <div className="absolute bottom-8 left-8 right-8 text-white">
            <h3 className="font-headline text-3xl font-bold">Connect with Opportunity</h3>
            <p className="mt-2 text-lg text-white/80">Your next career move or star candidate is just a click away.</p>
         </div>
      </div>
    </div>
  );
}
