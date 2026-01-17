"use client"

import { useState } from "react"
import { Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

import { useToast } from "@/hooks/use-toast"

const EditDomainModel = ({
  open,
  setOpen,
}: {
  open: boolean
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
}) => {
  const { toast } = useToast()
  const [editDomainValue, setEditDomainValue] = useState("")

  const handleUpdateDomain = () => {
    toast({
      title: "Domain Updated",
      description: "Your project domain has been changed.",
    })
  }

  return <Dialog open={open} onOpenChange={setOpen}>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Edit Domain Name</DialogTitle>
        <DialogDescription>
          Change the custom domain for Project.
        </DialogDescription>
      </DialogHeader>
      <div className="py-4">
        <Label htmlFor="edit-domain">New Domain Name</Label>
        <div className="relative mt-2">
          <Globe className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            id="edit-domain"
            className="pl-9"
            placeholder="myapp.com"
            value={editDomainValue}
            onChange={(e) => setEditDomainValue(e.target.value)}
          />
        </div>
      </div>
      <DialogFooter>
        <Button variant="outline" onClick={() => setOpen(false)}>
          Cancel
        </Button>
        <Button onClick={handleUpdateDomain}>Save Changes</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
}
export default EditDomainModel;