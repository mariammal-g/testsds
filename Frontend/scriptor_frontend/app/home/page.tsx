import { Button } from "../../components/ui/button"
import { Card, CardContent } from "../../components/ui/card"
import { FileText, Clock, RefreshCw } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-black">Scriptor</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-600 hover:text-black transition-colors">
                Home
              </a>
              <a href="#" className="text-gray-600 hover:text-black transition-colors">
                Pricing
              </a>
              <a href="#" className="text-gray-600 hover:text-black transition-colors">
                Login
              </a>
            </nav>
            <Button className="bg-black text-white hover:bg-gray-800">Get Started</Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-black mb-6 leading-tight">
            Centralize Your Contracts.
            <br />
            Track Every Obligation.
            <br />
            Never Miss a Renewal.
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
            The contract lifecycle management platform built for small to mid-sized professional services firms who
            can't afford enterprise solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-black text-white hover:bg-gray-800 px-8 py-3 text-lg">
              Get Started - $79/month
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-black text-black hover:bg-gray-50 px-8 py-3 text-lg bg-transparent"
            >
              See How It Works
            </Button>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-black mb-6">Simple, Transparent Pricing</h2>
          <p className="text-xl text-gray-600 mb-12">One plan that scales with your team</p>

          <Card className="max-w-md mx-auto border-2 border-black">
            <CardContent className="p-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-2">Professional</h3>
                <div className="mb-6">
                  <span className="text-5xl font-bold text-black">$79</span>
                  <span className="text-gray-600">/month</span>
                </div>
                <p className="text-gray-600 mb-8">For up to 5 team members</p>

                <ul className="text-left space-y-3 mb-8">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-black rounded-full mr-3"></span>
                    Unlimited contract storage
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-black rounded-full mr-3"></span>
                    Advanced search & filtering
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-black rounded-full mr-3"></span>
                    Automated renewal alerts
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-black rounded-full mr-3"></span>
                    Obligation tracking & reminders
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-black rounded-full mr-3"></span>
                    Custom reporting dashboard
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-black rounded-full mr-3"></span>
                    Email & Slack integrations
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-black rounded-full mr-3"></span>
                    Role-based access controls
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-black rounded-full mr-3"></span>
                    Priority email support
                  </li>
                </ul>

                <Button className="w-full bg-black text-white hover:bg-gray-800 py-3 text-lg">Sign Up Now</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            <Card className="border-0 shadow-none bg-transparent">
              <CardContent className="p-0 text-center">
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-black mb-4">Centralize Contracts</h3>
                <p className="text-gray-600 leading-relaxed">
                  Move beyond SharePoint folders and email chains. Store all your contracts in one secure, searchable
                  location with intelligent organization.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-none bg-transparent">
              <CardContent className="p-0 text-center">
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-black mb-4">Track Obligations</h3>
                <p className="text-gray-600 leading-relaxed">
                  Monitor SLAs, compliance requirements, and key deliverables automatically. Never miss a critical
                  deadline or obligation again.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-none bg-transparent">
              <CardContent className="p-0 text-center">
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
                  <RefreshCw className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-black mb-4">Manage Renewals</h3>
                <p className="text-gray-600 leading-relaxed">
                  Automated reminders and renewal tracking ensure you never miss renewal deadlines or lose revenue from
                  expired contracts.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg text-gray-600 mb-12">
            Trusted by law firms, consultancies, and professional services teams
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            <div className="text-gray-400 font-semibold text-lg">ACME LAW</div>
            <div className="text-gray-400 font-semibold text-lg">SMITH & PARTNERS</div>
            <div className="text-gray-400 font-semibold text-lg">CONSULTING PLUS</div>
            <div className="text-gray-400 font-semibold text-lg">LEGAL EXPERTS</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h2 className="text-xl font-bold text-black">Scriptor</h2>
            </div>
            <nav className="flex flex-wrap gap-6 mb-4 md:mb-0">
              <a href="#" className="text-gray-600 hover:text-black transition-colors">
                About
              </a>
              <a href="#" className="text-gray-600 hover:text-black transition-colors">
                Support
              </a>
              <a href="#" className="text-gray-600 hover:text-black transition-colors">
                Privacy
              </a>
              <a href="#" className="text-gray-600 hover:text-black transition-colors">
                Terms
              </a>
            </nav>
            <div className="text-gray-600">
              <p>Contact: hello@scriptor.com</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}