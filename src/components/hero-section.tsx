import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { HeroHeader } from './header'
import { InfiniteSlider } from '@/components/ui/infinite-slider'
import { ProgressiveBlur } from '@/components/ui/progressive-blur'

export default function HeroSection() {
    return (
        <>
            <HeroHeader />
            <main className="overflow-x-hidden">
                <section>
                    <div className="pb-24 pt-12 md:pb-32 lg:pb-56 lg:pt-44">
                        <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 lg:grid-cols-2 lg:items-center">
                            <div className="mx-auto max-w-lg text-center lg:ml-0 lg:text-left">
                                <h1 className="mt-8 max-w-2xl text-balance text-5xl font-medium md:text-6xl lg:mt-16 xl:text-7xl">Your Unified Digital Skill Portfolio</h1>
                                <p className="mt-6 max-w-2xl text-pretty text-xl font-medium text-blue-600">Verified, Stackable, and Trusted Nationwide</p>
                                <p className="mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">Aggregate all your micro-credentials in one secure place, aligned with India's National Skills Qualifications Framework (NSQF).</p>

                                <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
                                    <Button asChild size="lg" className="px-6 text-base bg-blue-600 hover:bg-blue-700">
                                        <Link href="/create-profile">
                                            <span className="text-nowrap">Get Started – Create Your Profile</span>
                                        </Link>
                                    </Button>
                                    <Button key={2} asChild size="lg" variant="outline" className="px-6 text-base border-blue-600 text-blue-600 hover:bg-blue-50">
                                        <Link href="/verify">
                                            <span className="text-nowrap">Verify Credentials</span>
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                            <div className="relative">
                                <Image
                                    className="w-full h-auto"
                                    src="/sih25202 hero.png"
                                    alt="Mental Health Support Illustration"
                                    height="1600"
                                    width="1600"
                                    priority
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-background/40 via-transparent to-background/40 pointer-events-none"></div>
                                <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background/30 pointer-events-none"></div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="bg-background pb-16 md:pb-32">
                    <div className="group relative m-auto max-w-6xl px-6">
                        <div className="flex flex-col items-center md:flex-row">
                            <div className="md:max-w-44 md:border-r md:pr-6">
                                <p className="text-end text-sm">Integrated with leading platforms</p>
                            </div>
                            <div className="relative py-6 md:w-[calc(100%-11rem)]">
                                <InfiniteSlider
                                    speedOnHover={20}
                                    speed={40}
                                    gap={112}>
                                    <div className="flex">
                                        <div className="mx-auto h-8 px-6 flex items-center justify-center bg-white rounded border shadow-sm">
                                            <span className="font-bold text-lg text-purple-600">Udemy</span>
                                        </div>
                                    </div>

                                    <div className="flex">
                                        <div className="mx-auto h-8 px-6 flex items-center justify-center bg-white rounded border shadow-sm">
                                            <span className="font-bold text-lg text-blue-600">Coursera</span>
                                        </div>
                                    </div>

                                    <div className="flex">
                                        <div className="mx-auto h-8 px-6 flex items-center justify-center bg-white rounded border shadow-sm">
                                            <span className="font-semibold text-base text-orange-600">Skill India Digital</span>
                                        </div>
                                    </div>

                                    <div className="flex">
                                        <div className="mx-auto h-8 px-6 flex items-center justify-center bg-white rounded border shadow-sm">
                                            <span className="font-bold text-lg text-green-700">NPTEL</span>
                                        </div>
                                    </div>

                                    <div className="flex">
                                        <div className="mx-auto h-8 px-6 flex items-center justify-center bg-white rounded border shadow-sm">
                                            <span className="font-bold text-lg text-red-600">edX</span>
                                        </div>
                                    </div>

                                    <div className="flex">
                                        <div className="mx-auto h-8 px-6 flex items-center justify-center bg-white rounded border shadow-sm">
                                            <span className="font-semibold text-base text-indigo-600">SWAYAM</span>
                                        </div>
                                    </div>

                                    <div className="flex">
                                        <div className="mx-auto h-8 px-6 flex items-center justify-center bg-white rounded border shadow-sm">
                                            <span className="font-semibold text-base text-blue-800">LinkedIn Learning</span>
                                        </div>
                                    </div>

                                    <div className="flex">
                                        <div className="mx-auto h-8 px-6 flex items-center justify-center bg-white rounded border shadow-sm">
                                            <span className="font-semibold text-base text-teal-600">University Portals</span>
                                        </div>
                                    </div>
                                </InfiniteSlider>

                                <div className="bg-linear-to-r from-background absolute inset-y-0 left-0 w-20"></div>
                                <div className="bg-linear-to-l from-background absolute inset-y-0 right-0 w-20"></div>
                                <ProgressiveBlur
                                    className="pointer-events-none absolute left-0 top-0 h-full w-20"
                                    direction="left"
                                    blurIntensity={1}
                                />
                                <ProgressiveBlur
                                    className="pointer-events-none absolute right-0 top-0 h-full w-20"
                                    direction="right"
                                    blurIntensity={1}
                                />
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}
