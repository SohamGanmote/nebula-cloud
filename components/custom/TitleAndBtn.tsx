"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import AddNewProjectModel from "./AddNewProjectModel"

const PageTitle = () => {
  const [open, setOpen] = useState(false)
  return <div className="flex items-center justify-between mb-6">
    <h1 className="text-3xl font-bold tracking-tight">Cloud Deployment</h1>
    <Button onClick={() => setOpen(true)}>
      <Plus className="mr-2 h-4 w-4" /> New Project
    </Button>

    <AddNewProjectModel open={open} setOpen={setOpen} />
  </div>
}
export default PageTitle;