"use client"

import {
  User,
  GitBranch,
  Settings,
  Zap,
  Shield,
  Router,
  ListChecks,
  LucideIcon,
} from "lucide-react"
import type React from "react"
import { useState } from "react"


interface SectionProps {
  title: string
  icon: LucideIcon
  children: React.ReactNode
}

function Section({ title, icon: Icon, children }: SectionProps) {
  return (
    <section className="scroll-mt-20" id={title.toLowerCase().replace(/\s+/g, "-")}>
      <div className="flex items-start gap-4 mb-6">
        <div className="flex-shrink-0">
          <Icon className="w-10 h-10 text-gray-500" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mt-2"></div>
        </div>
      </div>
      <div className="ml-14">{children}</div>
    </section>
  )
}

interface CodeBlockProps {
  code: string
  isSmall?: boolean
}

function CodeBlock({ code, isSmall = false }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={`relative bg-gray-900 rounded-lg overflow-hidden ${isSmall ? "mb-4" : "mb-6"} border`}>
      <button
        onClick={copyToClipboard}
        className="absolute top-3 right-3 px-3 py-1.5 bg-gray-700 hover:bg-gray-600 text-gray-100 text-sm rounded transition-colors"
      >
        {copied ? "✓ Copied" : "Copy"}
      </button>
      <pre className={`text-gray-100 overflow-x-auto font-mono ${isSmall ? "p-3 text-xs" : "p-6 text-sm"}`}>
        <code>{code}</code>
      </pre>
    </div>
  )
}

interface StepCardProps {
  step: number
  title: string
  children: React.ReactNode
}

function StepCard({ step, title, children }: StepCardProps) {
  return (
    <div className="flex gap-4 p-5 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors">
      <div className="flex-shrink-0">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold">
          {step}
        </div>
      </div>
      <div className="flex-1">
        <h4 className="font-semibold text-gray-900 mb-2">{title}</h4>
        <div className="text-gray-600 text-sm">{children}</div>
      </div>
    </div>
  )
}


export default function ManualPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 pb-20 space-y-20">
      {/* User Creation Section */}
      <Section title="Step 1: Create Cloud User" icon={User}>
        <p className="text-gray-600 mb-6 leading-relaxed">
          Create a new system user called "cloud" with sudo privileges for deployment and management tasks.
        </p>
        <CodeBlock
          code={`# Create the 'cloud' user
sudo adduser username cloud

# Add the user to sudoers
sudo visudo

# Add this line at the end of the sudoers file:
cloud ALL=(root) NOPASSWD: \
/bin/mv, \
/bin/ln, \
/bin/rm, \
/usr/sbin/nginx, \
/bin/systemctl`}
        />
        <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-400 rounded">
          <p className="text-sm text-blue-900">
            <strong>Tip:</strong> The NOPASSWD option allows the cloud user to run sudo commands without entering a
            password, useful for automated deployments.
          </p>
        </div>
      </Section>

      {/* GitHub Clone Section */}
      <Section title="Step 2: Clone GitHub Repository" icon={GitBranch}>
        <p className="text-gray-600 mb-6 leading-relaxed">
          Clone your project from GitHub and set proper permissions for the cloud user.
        </p>
        <CodeBlock
          code={`# Switch to cloud user
su - cloud

# Navigate to home directory
cd ~

# Clone your repository
git clone https://github.com/yourusername/yourproject.git
cd yourproject`}
        />
      </Section>

      {/* Environment Variables Section */}
      <Section title="Step 3: Configure Environment Variables" icon={Settings}>
        <p className="text-gray-600 mb-6 leading-relaxed">
          Set up your .env file with all necessary environment variables for the application.
        </p>
        <CodeBlock
          code={`# Create and edit .env file
nano .env

# Add your environment variables:
NEXT_PUBLIC_LOCAL_IP=192.168.x.x
NEXT_PUBLIC_STATIC_IP=182.26.xxx.xx
NEXT_PUBLIC_DOMAIN=sohamg.in`}
        />
        <div className="mt-6 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded">
          <p className="text-sm text-yellow-900">
            <strong>Important:</strong> Keep your .env file secure and never commit it to Git. Add it to .gitignore.
          </p>
        </div>
      </Section>

      {/* PM2 Installation & Setup */}
      <Section title="Step 4: Install and Configure PM2" icon={Zap}>
        <p className="text-gray-600 mb-6 leading-relaxed">
          Install PM2 globally and set up your application to run on port 3000 with automatic startup.
        </p>
        <CodeBlock
          code={`# Install PM2 globally (as cloud user with sudo)
sudo npm install -g pm2

# Install project dependencies
npm install

# Start the application with PM2
pm2 start npm --name "cloud-app" -- start

# Save PM2 configuration
pm2 save

# Enable PM2 startup on system boot
pm2 startup systemd -u cloud --hp /home/cloud`}
        />
        <div className="mt-6 p-4 bg-green-50 border-l-4 border-green-400 rounded">
          <p className="text-sm text-green-900">
            <strong>Verify:</strong> Check status with: <code className="bg-white px-2 py-1 rounded">pm2 status</code>
          </p>
        </div>
      </Section>

      {/* UFW Firewall Section */}
      <Section title="Step 5: Open Ports with UFW Firewall" icon={Shield}>
        <p className="text-gray-600 mb-6 leading-relaxed">
          Configure the Ubuntu Firewall (UFW) to allow traffic on ports 3000-3005 for your application.
        </p>
        <CodeBlock
          code={`# Enable UFW (if not already enabled)
sudo ufw enable

# Allow SSH (important to keep access!)
sudo ufw allow 22/tcp

# Allow ports 3000-3005
sudo ufw allow 3000:3005/tcp

# Allow HTTP and HTTPS (optional)
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp

# Check UFW status
sudo ufw status`}
        />
        <div className="mt-6 p-4 bg-purple-50 border-l-4 border-purple-400 rounded">
          <p className="text-sm text-purple-900">
            <strong>Ports opened:</strong> 3000, 3001, 3002, 3003, 3004, 3005 are now accessible from outside.
          </p>
        </div>
      </Section>

      {/* Router Port Forwarding */}
      <Section title="Step 6: Configure Router Port Forwarding" icon={Router}>
        <p className="text-gray-600 mb-6 leading-relaxed">
          Set up port forwarding on your router to expose your application to the internet.
        </p>

        <div className="space-y-4">
          <StepCard step={1} title="Access Router Admin Panel">
            <p>
              Open your browser and navigate to your router's IP (usually 192.168.1.1 or 192.168.0.1). Log in with
              admin credentials.
            </p>
          </StepCard>

          <StepCard step={2} title="Find Port Forwarding Settings">
            <p>
              Look for sections like "Port Forwarding", "Virtual Server", or "NAT" in your router settings. The exact
              location varies by router manufacturer (TP-Link, Netgear, ASUS, etc.).
            </p>
          </StepCard>

          <StepCard step={3} title="Configure Port Forwarding Rules">
            <CodeBlock
              code={`External Port Range: 3000 - 3005
Internal IP Address: 192.168.x.x  (your server's local IP)
Internal Port Range: 3000 - 3005
Protocol: TCP
Enable: Yes`}
              isSmall={true}
            />
          </StepCard>

          <StepCard step={4} title="Save and Restart (if needed)">
            <p>
              Apply the settings. Some routers require a restart. Your application is now accessible via your public
              IP on ports 3000-3005.
            </p>
          </StepCard>
        </div>

        <div className="mt-6 p-4 bg-red-50 border-l-4 border-red-400 rounded">
          <p className="text-sm text-red-900">
            <strong>Security Note:</strong> Only open ports you actually need. Consider using a reverse proxy like
            Nginx for better security and to expose only port 80/443.
          </p>
        </div>
      </Section>

      {/* Quick Reference */}
      <Section title="Quick Reference Commands" icon={ListChecks}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="font-semibold text-gray-900 mb-3">PM2 Commands</h4>
            <code className="text-sm text-gray-700 space-y-2 block">
              pm2 start app
              <br />
              pm2 stop all
              <br />
              pm2 restart all
              <br />
              pm2 logs
              <br />
              pm2 save
              <br />
              pm2 delete all
            </code>
          </div>

          <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="font-semibold text-gray-900 mb-3">UFW Commands</h4>
            <code className="text-sm text-gray-700 space-y-2 block">
              sudo ufw status
              <br />
              sudo ufw allow 3000
              <br />
              sudo ufw delete allow 3000
              <br />
              sudo ufw disable
              <br />
              sudo ufw enable
            </code>
          </div>
        </div>
      </Section>
    </div>
  )
}
