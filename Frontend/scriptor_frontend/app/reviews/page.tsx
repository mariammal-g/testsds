"use client"

import { Button } from "../../components/ui/button"
import { Badge } from "../../components/ui/badge"
import { Avatar, AvatarFallback } from "../../components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table"
import { Download, ChevronUp, ChevronDown } from "lucide-react"
import NextLink from "next/link"

export default function ReviewsPage() {
  const pendingReviews = [
    {
      name: "NDA-StartupXYZ",
      type: "NDA",
      submittedBy: "Sarah Jones",
      department: "Legal",
      reviewDeadline: "08/25/2024",
      contractId: "nda-startupxyz-001",
    },
    {
      name: "Service Agreement-DataFlow", 
      type: "Service Agreement",
      submittedBy: "Lisa Chen",
      department: "Operations",
      reviewDeadline: "08/28/2024",
      contractId: "sa-dataflow-001",
    },
    {
      name: "Software License-NewTech",
      type: "Software License", 
      submittedBy: "Mike Johnson",
      department: "IT",
      reviewDeadline: "09/02/2024",
      contractId: "sl-newtech-001",
    },
  ]

  const getTypeColor = (type: string) => {
    switch (type) {
      case "NDA":
        return "bg-blue-100 text-blue-800"
      case "Service Agreement":
        return "bg-green-100 text-green-800"
      case "Software License":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const isDeadlineSoon = (deadline: string) => {
    const today = new Date()
    const deadlineDate = new Date(deadline)
    const diffTime = deadlineDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays <= 3 // Within 3 days
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center space-x-8">
            <h1 className="text-2xl font-bold text-black">Scriptor</h1>
            <nav className="flex space-x-6">
              <NextLink href="/dashboard">
                <button className="pb-4 pt-4 text-sm font-medium text-gray-600 hover:text-black">Dashboard</button>
              </NextLink>
              <NextLink href="/list-view">
                <button className="pb-4 pt-4 text-sm font-medium text-gray-600 hover:text-black">Contracts</button>
              </NextLink>
              <button className="border-b-2 border-black pb-4 pt-4 text-sm font-medium text-black">Reviews (3)</button>
              <NextLink href="/calendar">
                <button className="pb-4 pt-4 text-sm font-medium text-gray-600 hover:text-black">Calendar</button>
              </NextLink>
              <NextLink href="/search">
                <button className="pb-4 pt-4 text-sm font-medium text-gray-600 hover:text-black">Search</button>
              </NextLink>
              <NextLink href="/reports">
                <button className="pb-4 pt-4 text-sm font-medium text-gray-600 hover:text-black">Reports</button>
              </NextLink>
              <NextLink href="/team">
                <button className="pb-4 pt-4 text-sm font-medium text-gray-600 hover:text-black">Team</button>
              </NextLink>
              <NextLink href="/settings">
                <button className="pb-4 pt-4 text-sm font-medium text-gray-600 hover:text-black">Settings</button>
              </NextLink>
            </nav>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-sm text-gray-600">Wilson & Associates</span>
            <Avatar>
              <AvatarFallback className="bg-gray-100 text-black">WA</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <div className="p-6">
        {/* Page Header */}
        <div className="mb-6">
          <div>
            <h2 className="text-3xl font-bold text-black">Pending Reviews</h2>
            <p className="text-gray-600">Contracts awaiting your review and approval ({pendingReviews.length} contracts)</p>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-sm text-gray-600">Showing {pendingReviews.length} contracts pending your review</p>
        </div>

        {/* Reviews Table */}
        <div className="rounded-lg border border-gray-200 bg-white">
          <Table>
            <TableHeader>
              <TableRow className="border-gray-200">
                <TableHead className="font-semibold text-black">
                  <div className="flex items-center space-x-1">
                    <span>Contract Name</span>
                    <ChevronUp className="h-3 w-3" />
                  </div>
                </TableHead>
                <TableHead className="font-semibold text-black">Type</TableHead>
                <TableHead className="font-semibold text-black">
                  <div className="flex items-center space-x-1">
                    <span>Submitted By</span>
                    <ChevronDown className="h-3 w-3 text-gray-400" />
                  </div>
                </TableHead>
                <TableHead className="font-semibold text-black">
                  <div className="flex items-center space-x-1">
                    <span>Department</span>
                    <ChevronDown className="h-3 w-3 text-gray-400" />
                  </div>
                </TableHead>
                <TableHead className="font-semibold text-black">
                  <div className="flex items-center space-x-1">
                    <span>Review Deadline</span>
                    <ChevronDown className="h-3 w-3 text-gray-400" />
                  </div>
                </TableHead>
                <TableHead className="font-semibold text-black"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pendingReviews.map((contract, index) => (
                <TableRow key={index} className="border-gray-200 hover:bg-gray-50">
                  <TableCell className="font-medium text-black">
                    <NextLink href="/contract-review" className="hover:text-blue-600 cursor-pointer">
                      {contract.name}
                    </NextLink>
                  </TableCell>
                  <TableCell>
                    <Badge className={`${getTypeColor(contract.type)} border-0`}>
                      {contract.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-gray-900">{contract.submittedBy}</TableCell>
                  <TableCell className="text-gray-900">{contract.department}</TableCell>
                  <TableCell className={`${isDeadlineSoon(contract.reviewDeadline) ? "text-red-600 font-medium" : "text-gray-900"}`}>
                    {contract.reviewDeadline}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <NextLink href="/contract-review">
                        <button className="p-1 text-gray-400 hover:text-black">
                          <Download className="h-4 w-4" />
                        </button>
                      </NextLink>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Empty state if no reviews */}
        {pendingReviews.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Download className="h-12 w-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No pending reviews</h3>
            <p className="text-gray-600">All caught up! No contracts require your review at this time.</p>
          </div>
        )}
      </div>
    </div>
  )
}