"use client"

import { Button } from "../components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Avatar, AvatarFallback } from "../components/ui/avatar"
import { Input } from "../components/ui/input"
import { Label } from "../components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select"
import { Upload, FileText, Calendar, DollarSign, Users, Link, ChevronDown, ChevronRight, X } from "lucide-react"
import { useState } from "react"
import NextLink from "next/link"

export default function UploadContract() {
  const [showAssignSection, setShowAssignSection] = useState(false)
  const [showParentSection, setShowParentSection] = useState(false)
  const [vendorInput, setVendorInput] = useState("")
  const [showVendorSuggestions, setShowVendorSuggestions] = useState(false)
  const [selectedBusinessOwners, setSelectedBusinessOwners] = useState<string[]>([])
  const [businessOwnerInput, setBusinessOwnerInput] = useState("")
  const [showBusinessOwnerSuggestions, setShowBusinessOwnerSuggestions] = useState(false)
  const [selectedReviewers, setSelectedReviewers] = useState<string[]>([])
  const [reviewerInput, setReviewerInput] = useState("")
  const [showReviewerSuggestions, setShowReviewerSuggestions] = useState(false)
  const [reviewOrder, setReviewOrder] = useState("ordered")
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [reviewDeadline, setReviewDeadline] = useState("")
  const [parentContractInput, setParentContractInput] = useState("")
  const [showParentContractSuggestions, setShowParentContractSuggestions] = useState(false)
  const [dateType, setDateType] = useState("renewal")

  const vendorSuggestions = [
    "TechCorp Inc.",
    "StartupXYZ",
    "CloudCo Solutions",
    "DataFlow Systems",
    "InnovateTech Ltd.",
  ]

  const businessOwnerSuggestions = [
    "John Smith",
    "Sarah Jones",
    "Mike Wilson",
    "Emily Chen",
    "David Brown",
    "Lisa Garcia",
    "Tom Anderson",
  ]

  const reviewerSuggestions = [
    "John Smith",
    "Sarah Jones",
    "Mike Wilson",
    "Emily Chen",
    "David Brown",
    "Lisa Garcia",
    "Tom Anderson",
    "Rachel Kim",
    "Alex Thompson",
    "Maria Rodriguez",
  ]

  const parentContractSuggestions = [
    "MSA - TechCorp Inc. (2024-001)",
    "Framework Agreement - CloudCo Solutions (2024-002)",
    "Master Agreement - StartupXYZ (2023-045)",
    "Service Agreement - DataFlow Systems (2024-003)",
    "Partnership Agreement - InnovateTech Ltd. (2023-089)",
    "Vendor Agreement - TechCorp Inc. (2023-012)",
  ]

  const filteredVendors = vendorSuggestions.filter((vendor) => vendor.toLowerCase().includes(vendorInput.toLowerCase()))

  const filteredBusinessOwners = businessOwnerSuggestions.filter(
    (owner) =>
      owner.toLowerCase().includes(businessOwnerInput.toLowerCase()) && !selectedBusinessOwners.includes(owner),
  )

  const filteredReviewers = reviewerSuggestions.filter(
    (reviewer) => reviewer.toLowerCase().includes(reviewerInput.toLowerCase()) && !selectedReviewers.includes(reviewer),
  )

  const filteredParentContracts = parentContractSuggestions.filter((contract) =>
    contract.toLowerCase().includes(parentContractInput.toLowerCase()),
  )

  const handleVendorSelect = (vendor: string) => {
    setVendorInput(vendor)
    setShowVendorSuggestions(false)
  }

  const handleBusinessOwnerSelect = (owner: string) => {
    setSelectedBusinessOwners([...selectedBusinessOwners, owner])
    setBusinessOwnerInput("")
    setShowBusinessOwnerSuggestions(false)
  }

  const removeBusinessOwner = (owner: string) => {
    setSelectedBusinessOwners(selectedBusinessOwners.filter((o) => o !== owner))
  }

  const handleReviewerSelect = (reviewer: string) => {
    setSelectedReviewers([...selectedReviewers, reviewer])
    setReviewerInput("")
    setShowReviewerSuggestions(false)
  }

  const removeReviewer = (reviewer: string) => {
    setSelectedReviewers(selectedReviewers.filter((r) => r !== reviewer))
  }

  const moveReviewerUp = (index: number) => {
    if (index > 0) {
      const newReviewers = [...selectedReviewers]
      const temp = newReviewers[index]
      newReviewers[index] = newReviewers[index - 1]
      newReviewers[index - 1] = temp
      setSelectedReviewers(newReviewers)
    }
  }

  const moveReviewerDown = (index: number) => {
    if (index < selectedReviewers.length - 1) {
      const newReviewers = [...selectedReviewers]
      const temp = newReviewers[index]
      newReviewers[index] = newReviewers[index + 1]
      newReviewers[index + 1] = temp
      setSelectedReviewers(newReviewers)
    }
  }

  const handleParentContractSelect = (contract: string) => {
    setParentContractInput(contract)
    setShowParentContractSuggestions(false)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header - maintaining exact structure from dashboard */}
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

      <div className="p-6">
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center space-x-2 text-sm text-gray-600">
          <span>Dashboard</span>
          <span>&gt;</span>
          <span className="text-black">Upload Contract</span>
        </div>

        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-bold text-black">Upload Contract</h2>

          {/* File Upload Section */}
          <Card className="mb-8 border-gray-200">
            <CardContent className="p-8">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-gray-400 transition-colors">
                <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <p className="text-lg text-black mb-2">Drag and drop your contract file here, or click to browse</p>
                <p className="text-sm text-gray-500 mb-4">PDF, DOCX files up to 10MB</p>
                <Button variant="outline" className="border-black text-black hover:bg-gray-50 bg-transparent">
                  <FileText className="mr-2 h-4 w-4" />
                  Choose File
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Contract Metadata Form */}
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-black">Contract Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Two-column layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="contract-name" className="text-black">
                      Contract Name *
                    </Label>
                    <Input id="contract-name" placeholder="Enter contract name" className="mt-1" />
                  </div>

                  <div className="relative">
                    <Label htmlFor="vendor" className="text-black">
                      Vendor/Counterparty *
                    </Label>
                    <Input
                      id="vendor"
                      value={vendorInput}
                      onChange={(e) => {
                        setVendorInput(e.target.value)
                        setShowVendorSuggestions(true)
                      }}
                      onFocus={() => setShowVendorSuggestions(true)}
                      onBlur={() => setTimeout(() => setShowVendorSuggestions(false), 200)}
                      placeholder="Type to search or add new vendor"
                      className="mt-1"
                    />
                    {showVendorSuggestions && (vendorInput || filteredVendors.length > 0) && (
                      <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-48 overflow-y-auto">
                        {filteredVendors.map((vendor) => (
                          <button
                            key={vendor}
                            onClick={() => handleVendorSelect(vendor)}
                            className="w-full px-3 py-2 text-left hover:bg-gray-50 text-sm"
                          >
                            {vendor}
                          </button>
                        ))}
                        {vendorInput && !vendorSuggestions.includes(vendorInput) && (
                          <button
                            onClick={() => handleVendorSelect(vendorInput)}
                            className="w-full px-3 py-2 text-left hover:bg-gray-50 text-sm border-t border-gray-100"
                          >
                            <span className="text-gray-600">Add new: </span>
                            <span className="font-medium">{vendorInput}</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="business-owner" className="text-black">
                      Internal Business Owner *
                    </Label>
                    <div className="mt-1">
                      {selectedBusinessOwners.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-2">
                          {selectedBusinessOwners.map((owner) => (
                            <div key={owner} className="flex items-center bg-gray-100 rounded-md px-2 py-1 text-sm">
                              <span>{owner}</span>
                              <button
                                onClick={() => removeBusinessOwner(owner)}
                                className="ml-2 text-gray-400 hover:text-red-500"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="relative">
                        <Input
                          value={businessOwnerInput}
                          onChange={(e) => {
                            setBusinessOwnerInput(e.target.value)
                            setShowBusinessOwnerSuggestions(true)
                          }}
                          onFocus={() => setShowBusinessOwnerSuggestions(true)}
                          onBlur={() => setTimeout(() => setShowBusinessOwnerSuggestions(false), 200)}
                          placeholder="Type to search and add business owners"
                        />
                        {showBusinessOwnerSuggestions && (businessOwnerInput || filteredBusinessOwners.length > 0) && (
                          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-48 overflow-y-auto">
                            {filteredBusinessOwners.map((owner) => (
                              <button
                                key={owner}
                                onClick={() => handleBusinessOwnerSelect(owner)}
                                className="w-full px-3 py-2 text-left hover:bg-gray-50 text-sm"
                              >
                                {owner}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="contract-type" className="text-black">
                      Contract Type
                    </Label>
                    <Select>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select contract type" />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        <SelectItem value="msa">Master Service Agreement</SelectItem>
                        <SelectItem value="sow">Statement of Work</SelectItem>
                        <SelectItem value="nda">Non-Disclosure Agreement</SelectItem>
                        <SelectItem value="license">License Agreement</SelectItem>
                        <SelectItem value="purchase">Purchase Order</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="department" className="text-black">
                      Department
                    </Label>
                    <Select>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        <SelectItem value="legal">Legal</SelectItem>
                        <SelectItem value="it">IT</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                        <SelectItem value="finance">Finance</SelectItem>
                        <SelectItem value="operations">Operations</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="effective-date" className="text-black">
                      Effective Date *
                    </Label>
                    <div className="relative mt-1">
                      <Input id="effective-date" type="date" />
                      <Calendar className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center space-x-6 mb-2">
                      <label className="flex items-center font-medium text-black">
                        <input
                          type="radio"
                          name="dateType"
                          value="renewal"
                          checked={dateType === "renewal"}
                          onChange={(e) => setDateType(e.target.value)}
                          className="mr-2"
                        />
                        <span className="text-sm">Renewal Date</span>
                      </label>
                      <label className="flex items-center font-medium text-black">
                        <input
                          type="radio"
                          name="dateType"
                          value="expiry"
                          checked={dateType === "expiry"}
                          onChange={(e) => setDateType(e.target.value)}
                          className="mr-2"
                        />
                        <span className="text-sm">Expiry Date</span>
                      </label>
                    </div>
                    <div className="relative mt-1">
                      <Input id="renewal-date" type="date" />
                      <Calendar className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="contract-value" className="text-black">
                      Contract Value
                    </Label>
                    <div className="relative mt-1">
                      <DollarSign className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input id="contract-value" placeholder="0.00" className="pl-10" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="notice-days" className="text-black">
                      Notice Days for Termination
                    </Label>
                    <Input id="notice-days" type="number" placeholder="30" className="mt-1" />
                  </div>

                  <div>
                    <Label htmlFor="payment-terms" className="text-black">
                      Net Payment Terms
                    </Label>
                    <Select>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select payment terms" />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        <SelectItem value="net15">Net 15</SelectItem>
                        <SelectItem value="net30">Net 30</SelectItem>
                        <SelectItem value="net60">Net 60</SelectItem>
                        <SelectItem value="net90">Net 90</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Email Notifications */}
                  <div>
                    <Label htmlFor="email-notifications" className="text-black">
                      Email Notifications before Expiry
                    </Label>
                    <div className="mt-2 flex items-center space-x-3">
                      <button
                        onClick={() => setEmailNotifications(!emailNotifications)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          emailNotifications ? "bg-black" : "bg-gray-200"
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            emailNotifications ? "translate-x-6" : "translate-x-1"
                          }`}
                        />
                      </button>
                      <span className="text-sm text-gray-600">{emailNotifications ? "Enabled" : "Disabled"}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Send email reminders before contract expiry dates</p>
                  </div>

                  {/* Review Deadline */}
                  <div>
                    <Label htmlFor="review-deadline" className="text-black">
                      Review Deadline *
                    </Label>
                    <div className="relative mt-1">
                      <Input 
                        id="review-deadline" 
                        type="date" 
                        value={reviewDeadline}
                        onChange={(e) => setReviewDeadline(e.target.value)}
                        required
                      />
                      <Calendar className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Optional Assignment Section */}
              <div className="border-t border-gray-200 pt-6">
                <button
                  onClick={() => setShowAssignSection(!showAssignSection)}
                  className="flex items-center space-x-2 text-black hover:text-gray-600"
                >
                  {showAssignSection ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                  <Users className="h-4 w-4" />
                  <span className="font-medium">Assign Reviewers</span>
                </button>

                {showAssignSection && (
                  <div className="mt-4 space-y-4">
                    <div>
                      <Label htmlFor="reviewers" className="text-black">
                        Reviewers
                      </Label>
                      <div className="mt-1">
                        {selectedReviewers.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-2">
                            {selectedReviewers.map((reviewer, index) => (
                              <div
                                key={reviewer}
                                className="flex items-center bg-gray-100 rounded-md px-2 py-1 text-sm"
                              >
                                <span className="mr-1">{index + 1}.</span>
                                <span>{reviewer}</span>
                                <div className="ml-2 flex items-center space-x-1">
                                  <button
                                    onClick={() => moveReviewerUp(index)}
                                    disabled={index === 0}
                                    className="text-gray-400 hover:text-gray-600 disabled:opacity-30"
                                  >
                                    ↑
                                  </button>
                                  <button
                                    onClick={() => moveReviewerDown(index)}
                                    disabled={index === selectedReviewers.length - 1}
                                    className="text-gray-400 hover:text-gray-600 disabled:opacity-30"
                                  >
                                    ↓
                                  </button>
                                  <button
                                    onClick={() => removeReviewer(reviewer)}
                                    className="text-gray-400 hover:text-red-500"
                                  >
                                    <X className="h-3 w-3" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="relative">
                          <Input
                            value={reviewerInput}
                            onChange={(e) => {
                              setReviewerInput(e.target.value)
                              setShowReviewerSuggestions(true)
                            }}
                            onFocus={() => setShowReviewerSuggestions(true)}
                            onBlur={() => setTimeout(() => setShowReviewerSuggestions(false), 200)}
                            placeholder="Type to search and add reviewers"
                          />
                          {showReviewerSuggestions && (reviewerInput || filteredReviewers.length > 0) && (
                            <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-48 overflow-y-auto">
                              {filteredReviewers.map((reviewer) => (
                                <button
                                  key={reviewer}
                                  onClick={() => handleReviewerSelect(reviewer)}
                                  className="w-full px-3 py-2 text-left hover:bg-gray-50 text-sm"
                                >
                                  {reviewer}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label className="text-black">Review Order</Label>
                      <div className="mt-2 flex items-center space-x-6">
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="reviewOrder"
                            value="ordered"
                            checked={reviewOrder === "ordered"}
                            onChange={(e) => setReviewOrder(e.target.value)}
                            className="mr-2"
                          />
                          <span className="text-sm">Ordered</span>
                        </label>
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="reviewOrder"
                            value="shuffled"
                            checked={reviewOrder === "shuffled"}
                            onChange={(e) => setReviewOrder(e.target.value)}
                            className="mr-2"
                          />
                          <span className="text-sm">Shuffled</span>
                        </label>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {reviewOrder === "ordered"
                          ? "Contract will be sent to reviewers in the order specified above"
                          : "Contract will be sent to all reviewers simultaneously in random order"}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Parent Contract Linking */}
              <div className="border-t border-gray-200 pt-6">
                <button
                  onClick={() => setShowParentSection(!showParentSection)}
                  className="flex items-center space-x-2 text-black hover:text-gray-600"
                >
                  {showParentSection ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                  <Link className="h-4 w-4" />
                  <span className="font-medium">Link to Parent Contract</span>
                </button>

                {showParentSection && (
                  <div className="mt-4">
                    <Label htmlFor="parent-contract" className="text-black">
                      Parent Contract
                    </Label>
                    <div className="relative mt-1">
                      <Input
                        id="parent-contract"
                        value={parentContractInput}
                        onChange={(e) => {
                          setParentContractInput(e.target.value)
                          setShowParentContractSuggestions(true)
                        }}
                        onFocus={() => setShowParentContractSuggestions(true)}
                        onBlur={() => setTimeout(() => setShowParentContractSuggestions(false), 200)}
                        placeholder="Type to search existing contracts"
                      />
                      {showParentContractSuggestions && (parentContractInput || filteredParentContracts.length > 0) && (
                        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-48 overflow-y-auto">
                          {filteredParentContracts.map((contract) => (
                            <button
                              key={contract}
                              onClick={() => handleParentContractSelect(contract)}
                              className="w-full px-3 py-2 text-left hover:bg-gray-50 text-sm"
                            >
                              {contract}
                            </button>
                          ))}
                          {parentContractInput && filteredParentContracts.length === 0 && (
                            <div className="px-3 py-2 text-sm text-gray-500">
                              No contracts found matching "{parentContractInput}"
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Example: Link this Order Form to Master Service Agreement
                    </p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
                <button className="text-sm text-gray-600 hover:text-black">Cancel</button>
                <Button variant="outline" className="border-black text-black hover:bg-gray-50 bg-transparent">
                  Save as Draft
                </Button>
                <Button className="bg-black text-white hover:bg-gray-800">Save to Repository</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
