import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Your Path to
              <span className="text-primary"> Athletic Excellence</span>
            </h1>
            <p className="mt-6 text-xl text-muted-foreground max-w-3xl mx-auto">
              The premier platform connecting athletes with college recruiters and NIL opportunities.
              Get discovered based on your performance, not just your highlight reel.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/register">Get Started Free</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/athletes">Browse Athletes</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold">How It Works</h2>
            <p className="mt-4 text-muted-foreground">
              A transparent, data-driven approach to athletic recruiting
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Create Your Profile</h3>
              <p className="text-muted-foreground">
                Build a comprehensive profile with your stats, achievements, highlight videos,
                and academic information.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Get Your Star Rating</h3>
              <p className="text-muted-foreground">
                Our transparent algorithm analyzes your performance, physical attributes,
                academics, and NIL potential.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Get Discovered</h3>
              <p className="text-muted-foreground">
                Coaches and brands search our directory to find athletes that match
                their criteria. Your profile works for you 24/7.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Star Rating Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">
                Transparent Star Rating System
              </h2>
              <p className="text-muted-foreground mb-6">
                Unlike other platforms, we show you exactly how your rating is calculated.
                Our weighted algorithm considers multiple factors:
              </p>
              <div className="space-y-4">
                {[
                  { label: "Performance Metrics", weight: "40%", desc: "On-field achievements and stats" },
                  { label: "Physical Attributes", weight: "20%", desc: "Measurables and athletic profile" },
                  { label: "Academic Standing", weight: "15%", desc: "GPA and eligibility status" },
                  { label: "Social/NIL Potential", weight: "15%", desc: "Social media presence and marketability" },
                  { label: "Evaluations", weight: "10%", desc: "Coach and scout assessments" },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-12 text-sm font-bold text-primary">{item.weight}</div>
                    <div>
                      <p className="font-medium">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl">
              <div className="text-center">
                <div className="text-6xl text-yellow-400 mb-4">★★★★★</div>
                <p className="text-2xl font-bold">5.0 - Elite NIL Prospect</p>
                <p className="text-muted-foreground mt-2">Top 1% of all athletes</p>
              </div>
              <div className="mt-8 space-y-2">
                {[
                  { stars: "4.5", label: "Power 5 Ready" },
                  { stars: "4.0", label: "D1 Potential" },
                  { stars: "3.5", label: "High D1/Mid-Major" },
                  { stars: "3.0", label: "Solid College Athlete" },
                ].map((tier) => (
                  <div key={tier.stars} className="flex justify-between text-sm">
                    <span>{tier.stars} Stars</span>
                    <span className="text-muted-foreground">{tier.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Get Discovered?</h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of athletes already on the platform. Create your profile
            in minutes and start connecting with opportunities.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/register">Create Your Profile</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-xl font-bold">AthleteHub</div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <Link href="/athletes" className="hover:text-foreground">Athletes</Link>
              <Link href="/login" className="hover:text-foreground">Sign In</Link>
              <Link href="/register" className="hover:text-foreground">Get Started</Link>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 AthleteHub. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
