"use client"

import { useEffect, useState } from "react"
import { useToast } from "@/hooks/use-toast"
import EditDomainModel from "./EditDoaminModel"
import ProjectCard from "./ProjectCard"
import NoDeployments from "./NoDeployments"

export interface Deployment {
  id: string;
  name: string;
  github: string;
  framework: string;
  domain: string;
  updated: string;
  port: number
}

const ProjectList = () => {
  const { toast } = useToast()

  const [deployments, setDeployments] = useState<Deployment[] | null>([])

  const [open, setOpen] = useState(false)
  const [editingDeployment, setEditingDeployment] = useState<Deployment | null>(null)
  const [editDomainValue, setEditDomainValue] = useState("")

  useEffect(() => {
    const fetchDeployments = async () => {
      try {
        const res = await fetch("/api/deployments");
        const data = await res.json();

        if (data.status) {
          setDeployments(data.data);
        } else {
          console.error("Failed to fetch deployments:", data.message);
        }
      } catch (err) {
        console.error("Error fetching deployments:", err);
      }
    };

    fetchDeployments();
  }, []);

  if ((deployments && deployments.length === 0) || !deployments) {
    return <NoDeployments />
  }

  return <>
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {deployments.map((deployment) => (
        <ProjectCard
          id={deployment.id}
          name={deployment.name}
          github={deployment.github}
          framework={deployment.framework}
          domain={deployment.domain}
          updated={deployment.updated}
          port={deployment.port}
        />
      ))}
    </div>

    <div className="mt-2 p-3 bg-yellow-50 border-l-4 border-yellow-400 rounded text-sm text-yellow-900">
      ⚠️ Domain mapping must be done manually. Visit your domain provider and add an <strong>A record</strong> with your static IP and domain name. That’s it — now you can access your deployed website using your domain.
    </div>

    <EditDomainModel open={open} setOpen={setOpen} />
  </>
}
export default ProjectList;