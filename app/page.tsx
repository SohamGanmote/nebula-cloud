import Link from "next/link";
import { Zap, Lock, Wallet } from "lucide-react"

export default function HomePage() {
  return (
    <>

      {/* Hero Section */}
      <div className="py-32">
        <div className="space-y-8">
          {/* Main Headline */}
          <div className="space-y-6">
            <h1 className="text-6xl md:text-7xl font-bold text-gray-900 leading-tight text-balance">
              Deploy Apps on Your
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Own Servers
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl leading-relaxed">
              Full control over your infrastructure. No vendor lock-in. Deploy with confidence.
            </p>
          </div>

          {/* CTA Buttons */}
          <div>
            <Link
              href="/deployments"
              className="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-lg hover:shadow-lg hover:opacity-90 transition-all"
            >
              Get Started
            </Link>
            <Link
              href="/ports"
              className="px-8 py-4 border-2 border-gray-900 text-gray-900 font-semibold rounded-lg hover:bg-gray-50 transition-colors text-center ml-4"
            >
              Monitor Ports
            </Link>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="group bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Deploy Instantly
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm">
              Push to production in minutes with our streamlined deployment process.
              No complex CI/CD pipelines needed.
            </p>
          </div>

          {/* Card 2 */}
          <div className="group bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center mb-4">
              <Lock className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Complete Control
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm">
              Your data stays on your servers. No third-party dependencies.
              Full control over your infrastructure.
            </p>
          </div>

          {/* Card 3 */}
          <div className="group bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-yellow-50 flex items-center justify-center mb-4">
              <Wallet className="w-6 h-6 text-yellow-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Cost Effective
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm">
              Pay only for the servers you use. No platform fees or hidden charges.
              Transparent pricing always.
            </p>
          </div>

        </div>
      </div>

      {/* How It Works */}
      <div className="py-20">
        <div className="space-y-12">
          <h2 className="text-5xl font-bold text-gray-900 text-center">How It Works</h2>

          <div className="space-y-8">
            {/* Step 1 */}
            <div className="flex gap-8 items-start">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                1
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Create a Server User</h3>
                <p className="text-gray-600 leading-relaxed">
                  Set up a dedicated "cloud" user on your server with proper sudo privileges for automated deployments.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-8 items-start">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                2
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Clone Your Repository</h3>
                <p className="text-gray-600 leading-relaxed">
                  Deploy your app directly from GitHub. Configure environment variables and install dependencies.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-8 items-start">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                3
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Run with PM2</h3>
                <p className="text-gray-600 leading-relaxed">
                  Use PM2 to manage your process. Auto-restart on crashes, automatic startup on server reboot.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex gap-8 items-start">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                4
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Open Ports & Forward</h3>
                <p className="text-gray-600 leading-relaxed">
                  Configure UFW firewall rules and router port forwarding to expose your app to the internet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Stats */}
      <div>
        <div className="border rounded-3xl px-6 py-16 bg-gradient-to-r from-blue-50 to-cyan-50 border-t border-blue-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                100%
              </div>
              <p className="text-gray-600 mt-2">Control Over Infrastructure</p>
            </div>
            <div>
              <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Zero
              </div>
              <p className="text-gray-600 mt-2">Vendor Lock-in</p>
            </div>
            <div>
              <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                &lt;5min
              </div>
              <p className="text-gray-600 mt-2">Setup Time</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20">
        <div className="text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Ready to Deploy?</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Follow our comprehensive setup guide and get your application running on your own servers in minutes.
          </p>
          <Link
            href="/manual"
            className="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-lg hover:shadow-lg hover:opacity-90 transition-all"
          >
            View Setup Guide
          </Link>
        </div>
      </div>
    </>
  )
}
