import { Github, MoreVertical, RefreshCw, Trash2, Edit2, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Deployment } from "./ProjectList"
import { timeAgo } from "@/utils/utils"

const ProjectCard = ({ id, name, github, framework, domain, updated, port }: Deployment) => {
  const handleDelete = async () => {
    try {
      const res = await fetch("/api/delete-app", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      const data = await res.json();

      if (!res.ok) {
        console.error("Failed to delete deployments:", data.message);
      }
      window.location.reload();
    } catch (err) {
      console.error("Error deleting deployments:", err);
    }
  };
  return <>
    <Card
      key={id}
      className="overflow-hidden border-slate-200 dark:border-slate-800 hover:shadow-md transition-shadow"
    >
      <CardHeader className="pb-3 flex flex-row items-start justify-between space-y-0">
        <div className="space-y-1">
          <CardTitle className="text-lg font-bold flex items-center gap-2">
            {name}
          </CardTitle>
          <CardDescription className="flex items-center gap-1.5">
            <Github className="h-3 w-3" />
            {github?.replace(/^https?:\/\//, "")}
          </CardDescription>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onClick={() => {

              }}
            >
              <Edit2 className="mr-2 h-4 w-4" /> Edit Domain
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => { }}>
              <RefreshCw className="mr-2 h-4 w-4" /> Redeploy
            </DropdownMenuItem>
            <DropdownMenuItem className="text-destructive" onClick={handleDelete}>
              <Trash2 className="mr-2 h-4 w-4" /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent className="pb-4">
        <div className="grid gap-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Framework</span>
            <span className="font-medium capitalize">{framework}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Domain</span>
            <a
              href={`http://${domain}${framework === "react" && ":8080"}`}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-primary flex items-center gap-1 hover:underline"
            >
              {domain}{framework === "react" && ":8080"}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
          {framework === "react" && (
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Access URLs</span>
              <span className="text-red-500">Not Available</span>
            </div>
          )}
          {(framework === "node" || framework === "next") && (
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Access URLs</span>
              <a
                href={`http://${process.env.NEXT_PUBLIC_LOCAL_IP}:${port}`}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-primary flex items-center gap-1 hover:underline"
              >
                localhost
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={`http://${process.env.NEXT_PUBLIC_STATIC_IP}:${port}`}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-primary flex items-center gap-1 hover:underline"
              >
                public_ip
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter className="bg-slate-50 dark:bg-slate-900/50 py-3 border-t">
        <div className="flex items-center gap-2 text-xs text-muted-foreground w-full justify-between">
          <span className="flex items-center gap-1">
            <div
              className={`h-2 w-2 rounded-full bg-green-500`}
            />
            Last updated {timeAgo(updated)}
          </span>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 text-xs px-2"
            onClick={() => { }}
          >
            Redeploy
          </Button>
        </div>
      </CardFooter>
    </Card>
  </>
}

export default ProjectCard;