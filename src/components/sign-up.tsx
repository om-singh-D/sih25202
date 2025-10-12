'use client';

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, FormEvent } from 'react'

export default function SignUpPage() {
    const router = useRouter();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [role, setRole] = useState<'learner' | 'employer' | 'provider' | 'admin'>('learner');

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        
        const userData: any = {
            firstName: formData.get('firstname') as string,
            lastName: formData.get('lastname') as string,
            email: formData.get('email') as string,
            password: formData.get('pwd') as string,
            role: formData.get('role') as string,
            phone: formData.get('phone') as string,
        };

        // Add role-specific fields
        if (role === 'employer' || role === 'provider') {
            userData.organization = formData.get('organization') as string;
        }
        if (role === 'employer') {
            userData.designation = formData.get('designation') as string;
        }
        if (role === 'provider') {
            userData.providerType = formData.get('providerType') as string;
        }

        try {
            const response = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userData),
            });

            const data = await response.json();

            if (response.ok) {
                // Store token and user data
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                
                // Redirect to role-based dashboard
                router.push(`/dashboard/${data.user.role}`);
            } else {
                setError(data.error || 'Registration failed. Please try again.');
            }
        } catch (err) {
            setError('Network error. Please check your connection.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="flex min-h-screen bg-zinc-50 px-4 py-16 md:py-32 dark:bg-transparent">
            <form
                onSubmit={handleSubmit}
                className="bg-card m-auto h-fit w-full max-w-sm rounded-[calc(var(--radius)+.125rem)] border p-0.5 shadow-md dark:[--color-muted:var(--color-zinc-900)]">
                <div className="p-8 pb-6">
                    <div>
                        <Link
                            href="/"
                            aria-label="go home">
                            <span className="text-2xl font-bold text-blue-600">PramanSetu</span>
                        </Link>
                        <h1 className="mb-1 mt-4 text-xl font-semibold">Create Your Account</h1>
                        <p className="text-sm">Welcome! Start building your credential portfolio</p>
                    </div>

                    {error && (
                        <div className="mt-4 rounded-md bg-red-50 border border-red-200 p-3">
                            <p className="text-sm text-red-800">{error}</p>
                        </div>
                    )}

                    <div className="mt-6 grid grid-cols-2 gap-3">
                        <Button
                            type="button"
                            variant="outline">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="0.98em"
                                height="1em"
                                viewBox="0 0 256 262">
                                <path
                                    fill="#4285f4"
                                    d="M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622l38.755 30.023l2.685.268c24.659-22.774 38.875-56.282 38.875-96.027"></path>
                                <path
                                    fill="#34a853"
                                    d="M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055c-34.523 0-63.824-22.773-74.269-54.25l-1.531.13l-40.298 31.187l-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1"></path>
                                <path
                                    fill="#fbbc05"
                                    d="M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82c0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602z"></path>
                                <path
                                    fill="#eb4335"
                                    d="M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0C79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251"></path>
                            </svg>
                            <span>Google</span>
                        </Button>
                        <Button
                            type="button"
                            variant="outline">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="1em"
                                height="1em"
                                viewBox="0 0 256 256">
                                <path
                                    fill="#f1511b"
                                    d="M121.666 121.666H0V0h121.666z"></path>
                                <path
                                    fill="#80cc28"
                                    d="M256 121.666H134.335V0H256z"></path>
                                <path
                                    fill="#00adef"
                                    d="M121.663 256.002H0V134.336h121.663z"></path>
                                <path
                                    fill="#fbbc09"
                                    d="M256 256.002H134.335V134.336H256z"></path>
                            </svg>
                            <span>Microsoft</span>
                        </Button>
                    </div>

                    <hr className="my-4 border-dashed" />

                    <div className="space-y-5">
                        <div className="space-y-2">
                            <Label
                                htmlFor="role"
                                className="block text-sm">
                                I am a
                            </Label>
                            <select
                                name="role"
                                id="role"
                                required
                                value={role}
                                onChange={(e) => setRole(e.target.value as any)}
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                                <option value="learner">Learner (Build my portfolio)</option>
                                <option value="employer">Employer (Verify credentials)</option>
                                <option value="provider">Provider (Issue credentials)</option>
                                <option value="admin">Admin (Platform management)</option>
                            </select>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-2">
                                <Label
                                    htmlFor="firstname"
                                    className="block text-sm">
                                    First Name
                                </Label>
                                <Input
                                    type="text"
                                    required
                                    name="firstname"
                                    id="firstname"
                                    autoComplete="given-name"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label
                                    htmlFor="lastname"
                                    className="block text-sm">
                                    Last Name
                                </Label>
                                <Input
                                    type="text"
                                    required
                                    name="lastname"
                                    id="lastname"
                                    autoComplete="family-name"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label
                                htmlFor="email"
                                className="block text-sm">
                                Email Address
                            </Label>
                            <Input
                                type="email"
                                required
                                name="email"
                                id="email"
                                autoComplete="email"
                            />
                        </div>

                        {(role === 'employer' || role === 'provider') && (
                            <div className="space-y-2">
                                <Label
                                    htmlFor="organization"
                                    className="block text-sm">
                                    {role === 'employer' ? 'Company Name' : 'Institution Name'}
                                </Label>
                                <Input
                                    type="text"
                                    required
                                    name="organization"
                                    id="organization"
                                    autoComplete="organization"
                                />
                            </div>
                        )}

                        {role === 'employer' && (
                            <div className="space-y-2">
                                <Label
                                    htmlFor="designation"
                                    className="block text-sm">
                                    Your Position
                                </Label>
                                <Input
                                    type="text"
                                    name="designation"
                                    id="designation"
                                    autoComplete="organization-title"
                                />
                            </div>
                        )}

                        {role === 'provider' && (
                            <div className="space-y-2">
                                <Label
                                    htmlFor="providerType"
                                    className="block text-sm">
                                    Provider Type
                                </Label>
                                <select
                                    name="providerType"
                                    id="providerType"
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                                    <option value="University">University</option>
                                    <option value="Training Institute">Training Institute</option>
                                    <option value="Online Platform">Online Platform</option>
                                    <option value="Certification Body">Certification Body</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                        )}

                        <div className="space-y-2">
                            <Label
                                htmlFor="phone"
                                className="block text-sm">
                                Phone Number (Optional)
                            </Label>
                            <Input
                                type="tel"
                                name="phone"
                                id="phone"
                                placeholder="+91-9876543210"
                                autoComplete="tel"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label
                                htmlFor="pwd"
                                className="text-sm">
                                Password
                            </Label>
                            <Input
                                type="password"
                                required
                                name="pwd"
                                id="pwd"
                                minLength={8}
                                autoComplete="new-password"
                                className="input sz-md variant-mixed"
                            />
                            <p className="text-xs text-muted-foreground">Must be at least 8 characters</p>
                        </div>

                        <Button 
                            type="submit" 
                            className="w-full"
                            disabled={loading}>
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </Button>
                    </div>
                </div>

                <div className="bg-muted rounded-(--radius) border p-3">
                    <p className="text-accent-foreground text-center text-sm">
                        Have an account ?
                        <Button
                            asChild
                            variant="link"
                            className="px-2">
                            <Link href="/login">Sign In</Link>
                        </Button>
                    </p>
                </div>
            </form>
        </section>
    )
}
