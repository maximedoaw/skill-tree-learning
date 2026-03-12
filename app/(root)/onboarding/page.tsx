import { OnboardingWizard } from "@/components/onboarding/onboarding-wizard";
import { Navbar } from "@/components/landing/navbar";

export default function OnboardingPage() {
    return (
        <div className="min-h-screen bg-gray-50/50 flex flex-col font-sans relative overflow-hidden">
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

            <Navbar />

            {/* Main Content */}
            <main className="flex-1 flex flex-col pt-32 pb-12 relative z-10">
                <div className="max-w-4xl mx-auto px-4 w-full">
                    <OnboardingWizard />
                </div>
            </main>
        </div>
    );
}
