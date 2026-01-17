"use client"

import { useState } from "react"
import { Github, Globe, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"

export interface Deployment {
  name: string
  github: string
  framework: string
  domain: string
  updated: string
  port: number
}

const AddNewProjectModel = ({
  open,
  setOpen,
}: {
  open: boolean
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
}) => {
  const { toast } = useToast()

  const [newName, setNewName] = useState("")
  const [newRepo, setNewRepo] = useState("")
  const [newLanguage, setNewLanguage] = useState("next")
  const [newDomain, setNewDomain] = useState("")
  const [newPort, setNewPort] = useState<number | "">("")
  const [isDeploying, setIsDeploying] = useState(false)
  const [useVite, setUseVite] = useState(true)

  const handleDeploy = async () => {
    if (!newName || !newRepo || !newDomain || ((newLanguage === "node" || newLanguage === "next") && !newPort)) {
      toast({
        title: "Missing fields",
        description: "Please fill in all deployment details.",
      });
      return;
    }

    setIsDeploying(true);

    try {
      const payload = {
        name: newName,
        githubUrl: newRepo,
        framework: newLanguage,
        domainName: newDomain,
        port: newLanguage === "node" || newLanguage === "next" ? Number(newPort) : undefined,
        vite: useVite
      };

      const res = await fetch("/api/deploy-app", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (data.status) {
        toast({
          title: "Deployment Successful",
          description: `Your project ${newName} is now live at ${data.domain}`,
        });
        // optionally reset form
        setNewName("");
        setNewRepo("");
        setNewDomain("");
        setNewPort("");
        setNewLanguage("node");
        setOpen(false);
        window.location.reload();
      } else {
        toast({
          title: "Deployment Failed",
          description: data.message || "Unknown error occurred",
        });
      }
    } catch (err: any) {
      toast({
        title: "Deployment Error",
        description: err.message || "Something went wrong",
      });
    } finally {
      setIsDeploying(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Deploy a new project</DialogTitle>
          <DialogDescription>Connect your repository and configure your deployment settings.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {/* Name */}
          <div className="grid gap-2">
            <Label htmlFor="name">Project Name</Label>
            <Input
              id="name"
              placeholder="My Project"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />
          </div>

          {/* GitHub */}
          <div className="grid gap-2">
            <Label htmlFor="repo">GitHub Repository URL</Label>
            <div className="relative">
              <Github className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                id="repo"
                placeholder="github.com/username/project"
                className="pl-9"
                value={newRepo}
                onChange={(e) => setNewRepo(e.target.value)}
              />
            </div>
          </div>

          {/* Framework + Port */}
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="language">Framework</Label>
              <Select value={newLanguage} onValueChange={setNewLanguage}>
                <SelectTrigger id="language" className="w-full">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="next">Next.js</SelectItem>
                  <SelectItem value="node">Node.js</SelectItem>
                  <SelectItem value="react">React.js</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Port */}
            {(newLanguage === "node" || newLanguage === "next") && (
              <div className="grid gap-2">
                <Label htmlFor="port">Port</Label>
                <Input
                  id="port"
                  type="number"
                  placeholder="4000"
                  value={newPort}
                  onChange={(e) => setNewPort(e.target.value === "" ? "" : Number(e.target.value))}
                />
              </div>
            )}

            {/* Build Tool */}
            {newLanguage === "react" && (
              <div className="grid gap-2">
                <Label>Build Tool</Label>
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="vite"
                    checked={useVite}
                    onCheckedChange={(checked) => setUseVite(!!checked)}
                  />
                  <Label htmlFor="vite" className="cursor-pointer">
                    Vite
                  </Label>
                </div>
              </div>
            )}
          </div>

          {/* Domain */}
          <div className="grid gap-2">
            <Label htmlFor="domain">Domain Name</Label>
            <div className="relative">
              <Globe className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                id="domain"
                placeholder="myapp"
                className="pl-9"
                value={newDomain}
                onChange={(e) => setNewDomain(e.target.value)}
              />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button className="w-full" onClick={handleDeploy} disabled={isDeploying}>
            {isDeploying ? (
              <>
                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                Deploying...
              </>
            ) : (
              "Deploy Project"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default AddNewProjectModel
