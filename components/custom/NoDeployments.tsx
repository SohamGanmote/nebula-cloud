import { Rocket } from "lucide-react"

export default function NoDeployments() {
  return <><div className="flex flex-col items-center justify-center h-[60vh] text-center px-4">
    <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-muted shadow-sm mb-6">
      <Rocket className="w-8 h-8 text-muted-foreground" />
    </div>

    <h2 className="text-2xl font-semibold text-foreground">
      No deployments yet
    </h2>

    <p className="mt-2 text-muted-foreground max-w-md">
      Get started by deploying your first application.
      Connect a GitHub repository and go live in seconds.
    </p>
  </div>
  </>
}