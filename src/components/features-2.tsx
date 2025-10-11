import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Shield, Link2, Brain, Languages, CheckCircle, Sparkles } from 'lucide-react'
import { ReactNode } from 'react'

export default function Features() {
    return (
        <section className="py-16 md:py-32" id="how-it-works">
            <div className="@container mx-auto max-w-6xl px-6">
                <div className="text-center mb-16">
                    <h2 className="text-balance text-4xl font-semibold lg:text-5xl">How It Works - Simple 3-Step Process</h2>
                    <p className="mt-4 text-lg text-muted-foreground">Connect, verify, and showcase your skills in minutes</p>
                </div>
                
                {/* 3-Step Process */}
                <div className="grid gap-8 md:grid-cols-3 mb-20">
                    <Card className="border-2 border-blue-100 shadow-lg">
                        <CardHeader className="pb-3 text-center">
                            <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-blue-100">
                                <Link2 className="size-8 text-blue-600" />
                            </div>
                            <div className="text-4xl font-bold text-blue-600 mb-2">1</div>
                            <h3 className="text-xl font-semibold">Connect</h3>
                        </CardHeader>
                        <CardContent className="text-center">
                            <p className="text-sm">Link your credentials from multiple learning platforms and training providers in one unified portfolio</p>
                        </CardContent>
                    </Card>

                    <Card className="border-2 border-green-100 shadow-lg">
                        <CardHeader className="pb-3 text-center">
                            <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-green-100">
                                <Shield className="size-8 text-green-600" />
                            </div>
                            <div className="text-4xl font-bold text-green-600 mb-2">2</div>
                            <h3 className="text-xl font-semibold">Verify</h3>
                        </CardHeader>
                        <CardContent className="text-center">
                            <p className="text-sm">Authenticate your skills through blockchain and NCVET-backed verification for maximum credibility</p>
                        </CardContent>
                    </Card>

                    <Card className="border-2 border-purple-100 shadow-lg">
                        <CardHeader className="pb-3 text-center">
                            <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-purple-100">
                                <CheckCircle className="size-8 text-purple-600" />
                            </div>
                            <div className="text-4xl font-bold text-purple-600 mb-2">3</div>
                            <h3 className="text-xl font-semibold">Showcase</h3>
                        </CardHeader>
                        <CardContent className="text-center">
                            <p className="text-sm">Present your stackable credentials to employers and institutions with confidence</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Key Benefits */}
                <div className="text-center mb-12">
                    <h2 className="text-balance text-3xl font-semibold lg:text-4xl">Key Benefits</h2>
                    <p className="mt-4 text-lg text-muted-foreground">Why choose our platform for your credential management</p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    <div className="flex gap-4 p-6 rounded-lg bg-blue-50/50 border border-blue-100">
                        <Shield className="size-6 text-blue-600 flex-shrink-0 mt-1" />
                        <div>
                            <h3 className="font-semibold mb-2">Trusted & Secure Verification</h3>
                            <p className="text-sm text-muted-foreground">Powered by DigiLocker & blockchain technology</p>
                        </div>
                    </div>

                    <div className="flex gap-4 p-6 rounded-lg bg-green-50/50 border border-green-100">
                        <Link2 className="size-6 text-green-600 flex-shrink-0 mt-1" />
                        <div>
                            <h3 className="font-semibold mb-2">Seamless Integration</h3>
                            <p className="text-sm text-muted-foreground">Connect with major training providers and universities</p>
                        </div>
                    </div>

                    <div className="flex gap-4 p-6 rounded-lg bg-purple-50/50 border border-purple-100">
                        <Brain className="size-6 text-purple-600 flex-shrink-0 mt-1" />
                        <div>
                            <h3 className="font-semibold mb-2">AI-Powered NSQF Mapping</h3>
                            <p className="text-sm text-muted-foreground">Intelligent learning pathways and skill recommendations</p>
                        </div>
                    </div>

                    <div className="flex gap-4 p-6 rounded-lg bg-orange-50/50 border border-orange-100">
                        <Languages className="size-6 text-orange-600 flex-shrink-0 mt-1" />
                        <div>
                            <h3 className="font-semibold mb-2">Multilingual Support</h3>
                            <p className="text-sm text-muted-foreground">Accessible platform in all Indian languages</p>
                        </div>
                    </div>

                    <div className="flex gap-4 p-6 rounded-lg bg-teal-50/50 border border-teal-100">
                        <CheckCircle className="size-6 text-teal-600 flex-shrink-0 mt-1" />
                        <div>
                            <h3 className="font-semibold mb-2">Lifelong Learning</h3>
                            <p className="text-sm text-muted-foreground">Continuous skill development tracking</p>
                        </div>
                    </div>

                    <div className="flex gap-4 p-6 rounded-lg bg-indigo-50/50 border border-indigo-100">
                        <Sparkles className="size-6 text-indigo-600 flex-shrink-0 mt-1" />
                        <div>
                            <h3 className="font-semibold mb-2">Enhanced Employability</h3>
                            <p className="text-sm text-muted-foreground">Stand out to employers with verified credentials</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
