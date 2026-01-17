"use client"

import { useEffect, useState } from "react"
import PackageCard from "../../components/custom/PackageCard"

export interface Package {
  id: string
  name: string
  isInstalled: boolean
}

export default function Packages() {
  const [packages, setPackages] = useState<Package[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const res = await fetch("/api/sys-packages")

        if (!res.ok) {
          throw new Error("Failed to fetch packages")
        }

        const data: Package[] = await res.json()
        setPackages(data)
      } catch (err) {
        setError("Unable to load server packages")
      } finally {
        setLoading(false)
      }
    }

    fetchPackages()
  }, [])

  return (
    <>
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Server Packages
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Manage and install packages on your server.
        </p>
      </div>

      {loading && <p>Loading packages...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      )}
    </>
  )
}
