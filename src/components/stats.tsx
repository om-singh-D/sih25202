export default function StatsSection() {
    return (
        <section className="py-16 md:py-24 bg-gradient-to-b from-white to-blue-50/30">
            <div className="mx-auto max-w-6xl space-y-8 px-6 md:space-y-16">
                <div className="grid gap-12 divide-y *:text-center md:grid-cols-3 md:gap-8 md:divide-x md:divide-y-0">
                    <div className="space-y-4 pt-6 md:pt-0">
                        <div className="text-5xl font-bold text-blue-600">1M+</div>
                        <p className="text-muted-foreground">Credentials Aggregated</p>
                    </div>
                    <div className="space-y-4 pt-6 md:pt-0">
                        <div className="text-5xl font-bold text-green-600">500+</div>
                        <p className="text-muted-foreground">Trusted Employers</p>
                    </div>
                    <div className="space-y-4 pt-6 md:pt-0">
                        <div className="text-5xl font-bold text-purple-600">200+</div>
                        <p className="text-muted-foreground">Training Providers</p>
                    </div>
                </div>

                {/* Trusted Partners Section */}
                <div className="mt-16 pt-16 border-t">
                    <h3 className="text-2xl font-semibold text-center mb-8">Trusted Partners</h3>
                    <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
                        <div className="flex flex-col items-center gap-2">
                            <div className="h-16 px-8 flex items-center justify-center bg-white rounded-lg border-2 border-blue-100 shadow-sm">
                                <span className="font-semibold text-blue-900">NCVET</span>
                            </div>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <div className="h-16 px-8 flex items-center justify-center bg-white rounded-lg border-2 border-green-100 shadow-sm">
                                <span className="font-semibold text-green-900">DigiLocker</span>
                            </div>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <div className="h-16 px-8 flex items-center justify-center bg-white rounded-lg border-2 border-purple-100 shadow-sm">
                                <span className="font-semibold text-purple-900">AICTE</span>
                            </div>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <div className="h-16 px-8 flex items-center justify-center bg-white rounded-lg border-2 border-orange-100 shadow-sm">
                                <span className="font-semibold text-orange-900">NSDC</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
