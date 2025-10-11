import { Users, Building2, GraduationCap, ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function IntegrationsSection() {
    return (
        <section className="py-24 md:py-32 bg-gradient-to-b from-blue-50/50 to-white">
            <div className="mx-auto max-w-6xl px-6">
                <div className="mx-auto max-w-3xl space-y-6 text-center mb-16">
                    <h2 className="text-balance text-3xl font-semibold md:text-4xl lg:text-5xl">User Roles & Quick Access</h2>
                    <p className="text-muted-foreground text-lg">Choose your role to get started with the platform</p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {/* Learners */}
                    <div className="group relative overflow-hidden rounded-2xl border-2 border-blue-100 bg-white p-6 shadow-lg transition-all hover:shadow-xl hover:border-blue-300 hover:-translate-y-1" id="learners">
                        <div className="mb-6 flex size-16 items-center justify-center rounded-full bg-blue-100">
                            <Users className="size-8 text-blue-600" />
                        </div>
                        <h3 className="text-xl font-semibold mb-3">Learners</h3>
                        <p className="text-muted-foreground text-sm mb-6 min-h-[3rem]">Build and showcase your comprehensive skill portfolio</p>
                        <Button asChild size="lg" className="w-full bg-blue-600 hover:bg-blue-700 text-sm">
                            <Link href="/learners">
                                <span className="whitespace-normal leading-tight">Aggregate & Showcase Skills</span>
                            </Link>
                        </Button>
                    </div>

                    {/* Employers */}
                    <div className="group relative overflow-hidden rounded-2xl border-2 border-green-100 bg-white p-6 shadow-lg transition-all hover:shadow-xl hover:border-green-300 hover:-translate-y-1" id="employers">
                        <div className="mb-6 flex size-16 items-center justify-center rounded-full bg-green-100">
                            <Building2 className="size-8 text-green-600" />
                        </div>
                        <h3 className="text-xl font-semibold mb-3">Employers</h3>
                        <p className="text-muted-foreground text-sm mb-6 min-h-[3rem]">Verify candidate credentials instantly and securely</p>
                        <Button asChild size="lg" className="w-full bg-green-600 hover:bg-green-700 text-sm">
                            <Link href="/employers">
                                <span className="whitespace-normal leading-tight">Verify Credentials</span>
                            </Link>
                        </Button>
                    </div>

                    {/* Providers */}
                    <div className="group relative overflow-hidden rounded-2xl border-2 border-purple-100 bg-white p-6 shadow-lg transition-all hover:shadow-xl hover:border-purple-300 hover:-translate-y-1" id="providers">
                        <div className="mb-6 flex size-16 items-center justify-center rounded-full bg-purple-100">
                            <GraduationCap className="size-8 text-purple-600" />
                        </div>
                        <h3 className="text-xl font-semibold mb-3">Providers</h3>
                        <p className="text-muted-foreground text-sm mb-6 min-h-[3rem]">Issue and manage verified micro-credentials</p>
                        <Button asChild size="lg" className="w-full bg-purple-600 hover:bg-purple-700 text-sm">
                            <Link href="/providers">
                                <span className="whitespace-normal leading-tight">Issue & Manage</span>
                            </Link>
                        </Button>
                    </div>

                    {/* Regulators/Admin */}
                    <div className="group relative overflow-hidden rounded-2xl border-2 border-orange-100 bg-white p-6 shadow-lg transition-all hover:shadow-xl hover:border-orange-300 hover:-translate-y-1">
                        <div className="mb-6 flex size-16 items-center justify-center rounded-full bg-orange-100">
                            <ShieldCheck className="size-8 text-orange-600" />
                        </div>
                        <h3 className="text-xl font-semibold mb-3">Regulators</h3>
                        <p className="text-muted-foreground text-sm mb-6 min-h-[3rem]">Monitor and govern the credential ecosystem</p>
                        <Button asChild size="lg" className="w-full bg-orange-600 hover:bg-orange-700 text-sm">
                            <Link href="/admin">
                                <span className="whitespace-normal leading-tight">Monitor Ecosystem</span>
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}
