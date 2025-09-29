"use client"

import { Button } from "../../components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card"
import { Avatar, AvatarFallback } from "../../components/ui/avatar"
import { Badge } from "../../components/ui/badge"
import { Textarea } from "../../components/ui/textarea"
import { Input } from "../../components/ui/input"
import { Label } from "../../components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select"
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
  Edit,
  Download,
  Share,
  ZoomIn,
  ZoomOut,
  Maximize,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Clock,
  Paperclip,
  FileText,
  Calendar,
  User,
  Building,
  DollarSign,
  AlertTriangle,
  Plus,
  RefreshCw,
} from "lucide-react"
import NextLink from "next/link"
import { useState } from "react"

export default function ContractDetail() {
  const [isRecordSLADialogOpen, setIsRecordSLADialogOpen] = useState(false)
  const [isRenewDialogOpen, setIsRenewDialogOpen] = useState(false)
  const [currentRenewalDate, setCurrentRenewalDate] = useState("2025-09-15")
  const [newRenewalDate, setNewRenewalDate] = useState("")
  const [slaBreaches, setSlaBreaches] = useState([
    {
      id: 1,
      comment: "Support response exceeded 24-hour SLA",
      dateTime: "2024-08-10T14:30",
      reportedBy: "John Smith"
    },
    {
      id: 2,
      comment: "System downtime exceeded 99.9% uptime guarantee",
      dateTime: "2024-07-28T09:15",
      reportedBy: "Sarah Jones"
    },
    {
      id: 3,
      comment: "Project milestone delivered 3 days late",
      dateTime: "2024-07-15T16:45",
      reportedBy: "Mike Johnson"
    }
  ])
  
  const [newSLABreach, setNewSLABreach] = useState({
    comment: "",
    dateTime: new Date().toISOString().slice(0, 16), // YYYY-MM-DDTHH:MM format for datetime-local
  })

  const handleRecordSLABreach = () => {
    const breach = {
      id: slaBreaches.length + 1,
      comment: newSLABreach.comment,
      dateTime: newSLABreach.dateTime,
      reportedBy: "Current User"
    }
    
    setSlaBreaches([...slaBreaches, breach])
    setNewSLABreach({ 
      comment: "", 
      dateTime: new Date().toISOString().slice(0, 16)
    })
    setIsRecordSLADialogOpen(false)
    console.log("SLA Breach recorded:", breach)
  }

  const handleRenewContract = () => {
    setCurrentRenewalDate(newRenewalDate)
    setNewRenewalDate("")
    setIsRenewDialogOpen(false)
    console.log("Contract renewed until:", newRenewalDate)
  }

  const calculateDaysUntilRenewal = () => {
    const today = new Date()
    const renewal = new Date(currentRenewalDate)
    const diffTime = renewal - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const getRenewalStatus = () => {
    const daysUntil = calculateDaysUntilRenewal()
    if (daysUntil < 0) return { text: "Expired", color: "text-red-600" }
    if (daysUntil <= 30) return { text: `${daysUntil} days left`, color: "text-orange-600" }
    if (daysUntil <= 90) return { text: `${daysUntil} days left`, color: "text-yellow-600" }
    return { text: `${daysUntil} days left`, color: "text-green-600" }
  }

  // Set default new renewal date when dialog opens
  const openRenewDialog = () => {
    const currentDate = new Date(currentRenewalDate)
    const nextYear = new Date(currentDate.setFullYear(currentDate.getFullYear() + 1))
    setNewRenewalDate(nextYear.toISOString().split('T')[0])
    setIsRenewDialogOpen(true)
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
                <button className="border-b-2 border-black pb-4 pt-4 text-sm font-medium text-black">Contracts</button>
              </NextLink>
              <NextLink href="/reviews">
                <button className="pb-4 pt-4 text-sm font-medium text-gray-600 hover:text-black">Reviews (3)</button>
              </NextLink>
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
      <div className="border-b border-gray-100 bg-gray-50 px-6 py-3">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <NextLink href="/dashboard">
            <span className="hover:text-black cursor-pointer">Dashboard</span>
          </NextLink>
          <ChevronRight className="h-4 w-4" />
          <NextLink href="/list-view">
            <span className="hover:text-black cursor-pointer">Contracts</span>
          </NextLink>
          <ChevronRight className="h-4 w-4" />
          <span className="text-black font-medium">MSA-TechCorp-2024</span>
        </div>
      </div>

      {/* Contract Header */}
      <div className="border-b border-gray-200 bg-white px-6 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-3xl font-bold text-black">MSA-TechCorp-2024</h1>
            <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
              <CheckCircle className="mr-1 h-3 w-3" />
              Approved
            </Badge>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" className="border-gray-300 bg-transparent">
              <Edit className="mr-2 h-4 w-4" />
              Edit
            </Button>
            <Button variant="outline" size="sm" className="border-gray-300 bg-transparent">
              <Download className="mr-2 h-4 w-4" />
              Download
            </Button>
            <Button variant="outline" size="sm" className="border-gray-300 bg-transparent">
              <Share className="mr-2 h-4 w-4" />
              Share
            </Button>
            <Dialog open={isRenewDialogOpen} onOpenChange={setIsRenewDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="border-green-300 text-green-600 hover:bg-green-50 bg-transparent" onClick={openRenewDialog}>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Renew Contract
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px] bg-white border border-gray-200 shadow-lg">
                <DialogHeader>
                  <DialogTitle className="text-xl font-bold text-black">Renew Contract</DialogTitle>
                  <DialogDescription className="text-gray-600 mt-2">
                    Extend the contract with a new renewal date.
                  </DialogDescription>
                </DialogHeader>
                <div className="py-4 space-y-4">
                  <div className="bg-gray-50 p-4 rounded-md">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Current Renewal Date:</span>
                      <span className="text-sm font-semibold text-black">{new Date(currentRenewalDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-sm text-gray-600">Status:</span>
                      <span className={`text-sm font-semibold ${getRenewalStatus().color}`}>{getRenewalStatus().text}</span>
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="new-renewal-date" className="text-black">New Renewal Date</Label>
                    <Input 
                      id="new-renewal-date"
                      type="date"
                      value={newRenewalDate}
                      onChange={(e) => setNewRenewalDate(e.target.value)}
                      className="mt-1"
                    />
                  </div>
                </div>
                <DialogFooter className="border-t border-gray-100 pt-4">
                  <Button
                    variant="outline"
                    onClick={() => setIsRenewDialogOpen(false)}
                    className="border-gray-300 bg-white hover:bg-gray-50 text-gray-700"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleRenewContract}
                    disabled={!newRenewalDate}
                    className="bg-green-600 text-white hover:bg-green-700"
                  >
                    Renew Contract
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Dialog open={isRecordSLADialogOpen} onOpenChange={setIsRecordSLADialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="border-orange-300 text-orange-600 hover:bg-orange-50 bg-transparent">
                  <AlertTriangle className="mr-2 h-4 w-4" />
                  Record SLA Breach
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px] bg-white border border-gray-200 shadow-lg">
                <DialogHeader>
                  <DialogTitle className="text-xl font-bold text-black">Record SLA Breach</DialogTitle>
                  <DialogDescription className="text-gray-600 mt-2">
                    Document a service level agreement breach for this contract.
                  </DialogDescription>
                </DialogHeader>
                <div className="py-4 space-y-4">
                  <div>
                    <Label htmlFor="datetime" className="text-black">Date and Time of Breach</Label>
                    <Input 
                      id="datetime"
                      type="datetime-local"
                      value={newSLABreach.dateTime}
                      onChange={(e) => setNewSLABreach({...newSLABreach, dateTime: e.target.value})}
                      className="mt-1"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="comment" className="text-black">Comment</Label>
                    <Input 
                      id="comment"
                      placeholder="Brief description of the SLA breach..."
                      value={newSLABreach.comment}
                      onChange={(e) => setNewSLABreach({...newSLABreach, comment: e.target.value})}
                      className="mt-1"
                    />
                  </div>
                </div>
                <DialogFooter className="border-t border-gray-100 pt-4">
                  <Button
                    variant="outline"
                    onClick={() => setIsRecordSLADialogOpen(false)}
                    className="border-gray-300 bg-white hover:bg-gray-50 text-gray-700"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleRecordSLABreach}
                    disabled={!newSLABreach.comment.trim()}
                    className="bg-orange-600 text-white hover:bg-orange-700"
                  >
                    Record Breach
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex">
        {/* Left Panel - Document Viewer */}
        <div className="flex-1 border-r border-gray-200 bg-gray-50">
          {/* PDF Toolbar */}
          <div className="border-b border-gray-200 bg-white px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <ZoomOut className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <ZoomIn className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Maximize className="h-4 w-4" />
                  Fit to Width
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="text-sm text-gray-600">Page 1 of 12</span>
                <Button variant="outline" size="sm">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* PDF Viewer */}
          <div className="flex h-[calc(100vh-200px)] items-center justify-center p-8">
            <div className="relative h-full w-full max-w-2xl bg-white shadow-lg">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <FileText className="mx-auto h-16 w-16 text-gray-400 mb-4" />
                  <p className="text-gray-600 mb-2">Master Service Agreement</p>
                  <p className="text-sm text-gray-500">TechCorp Inc. - 12 pages</p>
                  <div className="absolute top-4 right-4 bg-gray-100 px-2 py-1 text-xs text-gray-600 rounded">
                    READ-ONLY
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Details */}
        <div className="w-96 bg-white p-6 space-y-6">
          {/* Contract Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-black">Contract Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <Building className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Vendor</p>
                  <p className="font-medium text-black">TechCorp Inc.</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <User className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Owner</p>
                  <p className="font-medium text-black">John Smith</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <FileText className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Contract Type</p>
                  <p className="font-medium text-black">Master Service Agreement</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Effective Date</p>
                  <p className="font-medium text-black">January 15, 2024</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-4 w-4 text-gray-400" />
                <div className="flex-1">
                  <p className="text-sm text-gray-600">Renewal Date</p>
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-black">{new Date(currentRenewalDate).toLocaleDateString()}</p>
                    <span className={`text-xs font-semibold ${getRenewalStatus().color}`}>
                      {getRenewalStatus().text}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <DollarSign className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Contract Value</p>
                  <p className="font-medium text-black">$125,000</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Notice Days</p>
                  <p className="font-medium text-black">60 days</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Payment Terms</p>
                  <p className="font-medium text-black">Net 30</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Review Status */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-black">Review Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="font-medium text-black">Review Status: Complete</span>
              </div>

              {/* Progress Timeline */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="h-2 w-2 rounded-full bg-green-600"></div>
                  <span className="text-sm text-gray-600">Uploaded</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="h-2 w-2 rounded-full bg-green-600"></div>
                  <span className="text-sm text-gray-600">Under Review</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="h-2 w-2 rounded-full bg-green-600"></div>
                  <span className="text-sm text-gray-600">Approved</span>
                </div>
              </div>

              {/* Reviewers */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-black">Sarah Jones (Legal)</span>
                  </div>
                  <span className="text-xs text-gray-500">01/20/2024</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-black">Mike Johnson (IT)</span>
                  </div>
                  <span className="text-xs text-gray-500">01/18/2024</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Attachments */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-lg text-black">
                <span>Attachments (3)</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                <div className="flex items-center space-x-2">
                  <Paperclip className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-black">Amendment 1 - March 2024.pdf</span>
                </div>
                <Download className="h-4 w-4 text-gray-400 cursor-pointer hover:text-black" />
              </div>
              <div className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                <div className="flex items-center space-x-2">
                  <Paperclip className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-black">Email Correspondence.pdf</span>
                </div>
                <Download className="h-4 w-4 text-gray-400 cursor-pointer hover:text-black" />
              </div>
              <div className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                <div className="flex items-center space-x-2">
                  <Paperclip className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-black">Signed Copy.pdf</span>
                </div>
                <Download className="h-4 w-4 text-gray-400 cursor-pointer hover:text-black" />
              </div>
            </CardContent>
          </Card>

          {/* Related Contracts */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-black">Related Contracts (2)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded">
                <span className="text-sm text-black">Order Form #001 - TechCorp</span>
                <Badge variant="secondary" className="ml-auto text-xs">
                  Child
                </Badge>
              </div>
              <div className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded">
                <span className="text-sm text-black">Order Form #002 - TechCorp</span>
                <Badge variant="secondary" className="ml-auto text-xs">
                  Child
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* SLA Breaches */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-lg text-black">
                <span>SLA Breaches ({slaBreaches.length})</span>
                <AlertTriangle className="h-5 w-5 text-orange-500" />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {slaBreaches.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">No SLA breaches recorded</p>
              ) : (
                slaBreaches.slice(0, 5).map((breach) => (
                  <div key={breach.id} className="border border-gray-200 rounded-md p-3 space-y-2">
                    <p className="text-sm text-black">{breach.comment}</p>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>{new Date(breach.dateTime).toLocaleDateString()} at {new Date(breach.dateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      <span>By: {breach.reportedBy}</span>
                    </div>
                  </div>
                ))
              )}
              {slaBreaches.length > 5 && (
                <button className="text-sm text-blue-600 hover:text-blue-800 mt-2">
                  View all {slaBreaches.length} breaches
                </button>
              )}
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-black">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-1">
                <p className="text-sm text-black">Contract approved by Sarah Jones</p>
                <p className="text-xs text-gray-500">6 months ago</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-black">Amendment uploaded by John Smith</p>
                <p className="text-xs text-gray-500">3 months ago</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-black">Renewal reminder sent</p>
                <p className="text-xs text-gray-500">2 weeks ago</p>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="space-y-2">{/* Schedule Renewal button removed */}</div>
        </div>
      </div>
    </div>
  )
}