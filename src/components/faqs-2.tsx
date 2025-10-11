'use client'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import Link from 'next/link'

export default function FAQsTwo() {
    const faqItems = [
        {
            id: 'item-1',
            question: 'What is a micro-credential aggregator platform?',
            answer: 'A micro-credential aggregator platform consolidates all your learning credentials from various sources into one unified, verified digital portfolio aligned with NSQF standards. It enables you to showcase your skills to employers and institutions seamlessly.',
        },
        {
            id: 'item-2',
            question: 'How are credentials verified on the platform?',
            answer: 'We use blockchain technology and integrate with NCVET and DigiLocker for tamper-proof verification. Each credential is cryptographically secured and can be instantly verified by employers or institutions.',
        },
        {
            id: 'item-3',
            question: 'What is NSQF mapping and why is it important?',
            answer: 'The National Skills Qualifications Framework (NSQF) is India\'s standard for skill levels. Our AI-powered system maps your credentials to NSQF levels, making them universally recognized and helping you identify stackable learning pathways.',
        },
        {
            id: 'item-4',
            question: 'Can employers verify my credentials directly?',
            answer: 'Yes! Employers can instantly verify your credentials through our platform. Each credential has a unique verification code and blockchain record that confirms its authenticity and details.',
        },
        {
            id: 'item-5',
            question: 'Is the platform available in regional languages?',
            answer: 'Absolutely! Our platform supports all major Indian languages to ensure accessibility for learners across the country. You can switch languages anytime from the settings menu.',
        },
        {
            id: 'item-6',
            question: 'How do I start building my credential portfolio?',
            answer: 'Simply sign up, connect your accounts from learning platforms you\'ve used, and we\'ll automatically import and verify your credentials. You can also manually add credentials from other sources.',
        },
    ]

    return (
        <section className="py-16 md:py-24">
            <div className="mx-auto max-w-5xl px-4 md:px-6">
                <div className="mx-auto max-w-xl text-center">
                    <h2 className="text-balance text-3xl font-bold md:text-4xl lg:text-5xl">Frequently Asked Questions</h2>
                    <p className="text-muted-foreground mt-4 text-balance">Discover quick and comprehensive answers to common questions about our platform, services, and features.</p>
                </div>

                <div className="mx-auto mt-12 max-w-xl">
                    <Accordion
                        type="single"
                        collapsible
                        className="bg-card ring-muted w-full rounded-2xl border px-8 py-3 shadow-sm ring-4 dark:ring-0">
                        {faqItems.map((item) => (
                            <AccordionItem
                                key={item.id}
                                value={item.id}
                                className="border-dashed">
                                <AccordionTrigger className="cursor-pointer text-base hover:no-underline">{item.question}</AccordionTrigger>
                                <AccordionContent>
                                    <p className="text-base">{item.answer}</p>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>

                    <p className="text-muted-foreground mt-6 px-8">
                        Can't find what you're looking for? Contact our{' '}
                        <Link
                            href="#"
                            className="text-primary font-medium hover:underline">
                            customer support team
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    )
}
