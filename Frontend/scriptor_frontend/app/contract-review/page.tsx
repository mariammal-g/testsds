"use client"

import { Button } from "../../components/ui/button"
import { Card, CardContent } from "../../components/ui/card"
import { Avatar, AvatarFallback } from "../../components/ui/avatar"
import { Badge } from "../../components/ui/badge"
import { Textarea } from "../../components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../components/ui/dialog"
import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Maximize,
  Download,
  Printer,
  Share2,
  CheckCircle,
  Flag,
  X,
} from "lucide-react"
import NextLink from "next/link"
import { useState } from "react"

export default function ReviewInterface() {
  const [isDeclineDialogOpen, setIsDeclineDialogOpen] = useState(false)
  const [contractStatus, setContractStatus] = useState("Under Review")

  const handleDeclineContract = () => {
    setContractStatus("Declined")
    setIsDeclineDialogOpen(false)
    // Here you would typically make an API call to update the contract status
    console.log("Contract declined")
  }

  const comments = [
    {
      id: 1,
      text: "Payment terms need clarification",
      author: "Sarah Jones",
      time: "2 hours ago",
      pinPosition: { top: "25%", left: "40%" },
      replies: [],
    },
    {
      id: 2,
      text: "Liability cap seems low for this contract value",
      author: "Sarah Jones",
      time: "1 hour ago",
      pinPosition: { top: "45%", left: "60%" },
      replies: [
        {
          author: "John Smith",
          text: "Will discuss with vendor",
          time: "30 minutes ago",
        },
      ],
    },
    {
      id: 3,
      text: "Missing witness signature line",
      author: "Sarah Jones",
      time: "30 minutes ago",
      pinPosition: { top: "75%", left: "50%" },
      replies: [],
    },
  ]

  const otherReviewers = [
    { name: "Mike Johnson", role: "IT", status: "Pending" },
    { name: "Legal Team", role: "", status: "Complete" },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header - Matching existing design */}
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

      {/* Breadcrumb */}
      <div className="border-b border-gray-200 bg-gray-50 px-6 py-3">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <NextLink href="/dashboard">
            <span className="hover:text-black cursor-pointer">Dashboard</span>
          </NextLink>
          <ChevronRight className="h-4 w-4" />
          <span className="hover:text-black cursor-pointer">Reviews</span>
          <ChevronRight className="h-4 w-4" />
          <span className="text-black font-medium">MSA-TechCorp-2024 Review</span>
        </div>
      </div>

      {/* Review Header */}
      <div className="border-b border-gray-200 bg-white px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <div>
              <h2 className="text-xl font-bold text-black">MSA-TechCorp-2024</h2>
              <p className="text-sm text-gray-600">Reviewer: Sarah Jones (Legal)</p>
            </div>
            <div className="flex items-center space-x-4">
              <div>
                <span className="text-sm text-gray-600">Due Date: </span>
                <span className="text-sm font-medium text-red-600">August 20, 2024</span>
              </div>
              <Badge className={contractStatus === "Declined" ? "bg-red-100 text-red-800 hover:bg-red-100" : "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"}>
                {contractStatus}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100vh-180px)]">
        {/* Left Panel - Document Viewer */}
        <div className="flex-1 border-r border-gray-200 bg-white">
          {/* Document Controls */}
          <div className="border-b border-gray-200 bg-gray-50 px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" className="border-gray-300 bg-transparent">
                    <ZoomOut className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm" className="border-gray-300 bg-transparent">
                    <ZoomIn className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm" className="border-gray-300 bg-transparent">
                    <Maximize className="h-4 w-4" />
                    Fit to Width
                  </Button>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" className="border-gray-300 bg-transparent">
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="text-sm text-gray-600">Page 2 of 12</span>
                <Button variant="outline" size="sm" className="border-gray-300 bg-transparent">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Document Viewer with Comment Pins */}
          <div className="relative h-full overflow-auto bg-gray-100 p-8">
            <div className="mx-auto max-w-2xl bg-white shadow-lg">
              {/* Mock PDF Document */}
              <div className="relative min-h-[800px] p-8">
                <div className="space-y-4 text-sm text-gray-800">
                  <h3 className="text-lg font-bold">MASTER SERVICE AGREEMENT</h3>
                  <p>
                    This Master Service Agreement ("Agreement") is entered into on [DATE] between TechCorp Inc.
                    ("Company") and Wilson & Associates ("Service Provider").
                  </p>

                  <h4 className="font-semibold mt-6">1. SCOPE OF SERVICES</h4>
                  <p>
                    Service Provider shall provide consulting services as detailed in individual Statements of Work...
                  </p>

                  <h4 className="font-semibold mt-6">2. TERM AND TERMINATION</h4>
                  <p>
                    This Agreement shall commence on the Effective Date and continue for a period of two (2) years...
                  </p>

                  <h4 className="font-semibold mt-6">3. PAYMENT TERMS</h4>
                  <p>
                    Company shall pay Service Provider according to the rates and schedule specified in each Statement
                    of Work. Payment terms are Net 30 days from invoice date...
                  </p>

                  <h4 className="font-semibold mt-6">4. CONFIDENTIALITY</h4>
                  <p>Both parties acknowledge that they may have access to confidential information...</p>

                  <h4 className="font-semibold mt-6">5. LIABILITY AND INDEMNIFICATION</h4>
                  <p>Service Provider's total liability under this Agreement shall not exceed $50,000...</p>

                  <div className="mt-12 space-y-8">
                    <div>
                      <p className="font-semibold">COMPANY:</p>
                      <div className="mt-4 space-y-2">
                        <div className="border-b border-gray-400 w-48"></div>
                        <p className="text-xs">Signature</p>
                      </div>
                    </div>

                    <div>
                      <p className="font-semibold">SERVICE PROVIDER:</p>
                      <div className="mt-4 space-y-2">
                        <div className="border-b border-gray-400 w-48"></div>
                        <p className="text-xs">Signature</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Comment Pins */}
                {comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="absolute flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white cursor-pointer hover:bg-red-600"
                    style={{
                      top: comment.pinPosition.top,
                      left: comment.pinPosition.left,
                    }}
                  >
                    {comment.id}
                  </div>
                ))}
                <div
                  className="absolute flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-xs font-bold text-white cursor-pointer hover:bg-blue-600"
                  style={{
                    top: "35%",
                    left: "25%",
                  }}
                >
                  4
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Review Tools */}
        <div className="w-96 bg-gray-50 p-6 overflow-auto">
          {/* Review Actions */}
          <div className="mb-6">
            <h3 className="mb-4 text-sm font-semibold text-black">Review Actions</h3>
            <div className="space-y-3">
              <Button
                className="w-full justify-start border-green-600 text-green-600 hover:bg-green-50 bg-transparent"
                variant="outline"
                disabled={contractStatus === "Declined"}
              >
                <CheckCircle className="mr-2 h-4 w-4" />
                Approve
              </Button>
              <Button
                className="w-full justify-start border-red-600 text-red-600 hover:bg-red-50 bg-transparent"
                variant="outline"
                disabled={contractStatus === "Declined"}
              >
                <Flag className="mr-2 h-4 w-4" />
                Flag Issue
              </Button>
              {contractStatus !== "Declined" && (
                <Dialog open={isDeclineDialogOpen} onOpenChange={setIsDeclineDialogOpen}>
                  <DialogTrigger asChild>
                    <Button
                      className="w-full justify-start border-red-600 text-red-600 hover:bg-red-50 bg-transparent"
                      variant="outline"
                    >
                      <X className="mr-2 h-4 w-4" />
                      Decline Contract
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px] bg-white border border-gray-200 shadow-lg">
                    <DialogHeader>
                      <DialogTitle className="text-xl font-bold text-black">Decline Contract</DialogTitle>
                      <DialogDescription className="text-gray-600 mt-2">
                        Are you sure you want to decline this contract? This action will mark the contract as declined and cannot be undone.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="py-4 border-t border-gray-100 mt-4">
                      <div className="bg-gray-50 p-4 rounded-md">
                        <p className="text-sm text-gray-600 mb-2">
                          Contract: <span className="font-semibold text-black">MSA-TechCorp-2024</span>
                        </p>
                        <p className="text-sm text-gray-600">
                          Vendor: <span className="font-semibold text-black">TechCorp Inc.</span>
                        </p>
                      </div>
                    </div>
                    <DialogFooter className="border-t border-gray-100 pt-4">
                      <Button
                        variant="outline"
                        onClick={() => setIsDeclineDialogOpen(false)}
                        className="border-gray-300 bg-white hover:bg-gray-50 text-gray-700"
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={handleDeclineContract}
                        className="bg-red-600 text-white hover:bg-red-700"
                      >
                        Decline Contract
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              )}
            </div>
          </div>

          {/* Comments Thread */}
          <div className="mb-6">
            <h3 className="mb-4 text-sm font-semibold text-black">Comments</h3>
            <div className="space-y-4">
              {comments.map((comment) => (
                <Card key={comment.id} className="border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-2">
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                        {comment.id}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-black">{comment.text}</p>
                        <p className="mt-1 text-xs text-gray-500">
                          By: {comment.author} - {comment.time}
                        </p>

                        {/* Replies */}
                        {comment.replies.map((reply, index) => (
                          <div key={index} className="mt-3 ml-4 border-l-2 border-gray-200 pl-3">
                            <p className="text-sm text-black">{reply.text}</p>
                            <p className="text-xs text-gray-500">
                              {reply.author} replied - {reply.time}
                            </p>
                          </div>
                        ))}

                        <div className="mt-2 flex space-x-2">
                          <Button variant="ghost" size="sm" className="h-auto p-0 text-xs text-gray-600">
                            Reply
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-auto p-0 text-xs text-green-600 hover:text-green-700"
                          >
                            Resolve
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Add New Comment */}
          <div className="mb-6">
            <h3 className="mb-3 text-sm font-semibold text-black">Add New Comment</h3>
            <Textarea placeholder="Add your comment for pin 4..." className="mb-3 border-gray-300" />
            <div className="flex space-x-2">
              <Button size="sm" className="bg-black text-white hover:bg-gray-800">
                Post Comment
              </Button>
              <Button variant="outline" size="sm" className="border-gray-300 bg-transparent">
                Cancel
              </Button>
            </div>
          </div>

          {/* Review Summary */}
          <div className="mb-6">
            <h3 className="mb-3 text-sm font-semibold text-black">Review Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Comments:</span>
                <span className="text-black">3 active</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Started:</span>
                <span className="text-black">August 15, 2024</span>
              </div>
            </div>
          </div>

          {/* Other Reviewers */}
          <div className="mb-6">
            <h3 className="mb-3 text-sm font-semibold text-black">Other Reviewers</h3>
            <div className="space-y-2">
              {otherReviewers.map((reviewer, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <span className="text-black">
                    {reviewer.name} {reviewer.role && `(${reviewer.role})`}
                  </span>
                  {reviewer.status === "Complete" ? (
                    <div className="flex items-center text-green-600">
                      <CheckCircle className="mr-1 h-3 w-3" />
                      <span className="text-xs">Complete</span>
                    </div>
                  ) : (
                    <span className="text-xs text-gray-500">Pending</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Document Actions */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-black">Document Actions</h3>
            <div className="space-y-2">
              <Button variant="ghost" size="sm" className="w-full justify-start text-gray-600 hover:text-black">
                <Download className="mr-2 h-4 w-4" />
                Download Original
              </Button>
              <Button variant="ghost" size="sm" className="w-full justify-start text-gray-600 hover:text-black">
                <Printer className="mr-2 h-4 w-4" />
                Print
              </Button>
              <Button variant="ghost" size="sm" className="w-full justify-start text-gray-600 hover:text-black">
                <Share2 className="mr-2 h-4 w-4" />
                Share Review Link
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}