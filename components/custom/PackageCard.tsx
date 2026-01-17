import { PackageIcon, CheckCircle2, Download, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Package as PackageCardProps } from "@/app/packages/page"

export default function PackageCard({ pkg }: { pkg: PackageCardProps }) {
  return (
    <div className="border border-border rounded-lg p-6 bg-card hover:border-accent/50 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded bg-primary/10">
            <PackageIcon className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-semibold text-foreground">{pkg.name}</h3>
        </div>
        {pkg.isInstalled && <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />}
      </div>

      <div className="mb-4 pb-4 border-t border-border pt-4">
        <p className="text-xs text-muted-foreground mb-2">Status</p>
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${pkg.isInstalled ? "bg-green-500" : "bg-yellow-500"}`} />
          <span className="text-sm font-medium text-foreground">
            {pkg.isInstalled ? "Installed" : "Not installed"}
          </span>
        </div>
      </div>

      <div className="flex gap-2">
        {!pkg.isInstalled ? (
          <Button
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Download className="w-4 h-4 mr-2" />
            Install
          </Button>
        ) : (<>
          <Button
            className="flex-1 text-primary-foreground"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Restart
          </Button>
          <Button
            variant="outline"
            className="flex-1 border-border hover:bg-muted bg-transparent"
          >
            Remove
          </Button>
        </>
        )}
      </div>
    </div>
  )
}
