"use client"

import { Button } from "../../components/ui/button"
import { Input } from "../../components/ui/input"
import { Badge } from "../../components/ui/badge"
import { Avatar, AvatarFallback } from "../../components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table"
import { Tooltip, TooltipTrigger, TooltipContent } from "../../components/ui/tooltip"
import { Upload, Download, ChevronUp, ChevronDown } from "lucide-react"
import NextLink from "next/link"

interface Contract {
  name: string;
  vendor: string;
  status: string;
  department: string;
  owner: string;
  effectiveDate: string;
  renewalDate: string;
  value: string;
  isRenewalSoon: boolean;
  pendingReviewer?: string;
}

export default function ContractsPage() {
  const contracts: Contract[] = [
    {
      name: "MSA-TechCorp-2024",
      vendor: "TechCorp",
      status: "Declined",
      department: "IT",
      owner: "John Smith",
      effectiveDate: "01/15/2024",
      renewalDate: "01/15/2025",
      value: "$125,000",
      isRenewalSoon: false,
    },
    {
      name: "NDA-StartupXYZ",
      vendor: "StartupXYZ",
      status: "Under Review",
      department: "Legal",
      owner: "Sarah Jones",
      effectiveDate: "08/01/2024",
      renewalDate: "08/25/2024",
      value: "$0",
      isRenewalSoon: false,
      pendingReviewer: "Alex Thompson",
    },
    {
      name: "Software License-CloudCo",
      vendor: "CloudCo",
      status: "Approved",
      department: "IT",
      owner: "Mike Johnson",
      effectiveDate: "03/10/2024",
      renewalDate: "03/10/2025",
      value: "$48,000",
      isRenewalSoon: true,
    },
    {
      name: "Service Agreement-DataFlow",
      vendor: "DataFlow Inc",
      status: "Draft",
      department: "Operations",
      owner: "Lisa Chen",
      effectiveDate: "09/01/2024",
      renewalDate: "09/01/2025",
      value: "$75,000",
      isRenewalSoon: false,
    },
    {
      name: "Consulting Agreement-ProServ",
      vendor: "ProServ Solutions",
      status: "Expired",
      department: "HR",
      owner: "David Wilson",
      effectiveDate: "01/01/2023",
      renewalDate: "01/01/2024",
      value: "$32,000",
      isRenewalSoon: false,
    },
  ]

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      Draft: "bg-gray-400 text-white",
      "Under Review": "bg-yellow-500 text-white",
      Approved: "bg-green-600 text-white",
      Declined: "bg-red-500 text-white",
      Expired: "bg-red-500 text-white",
    }
    return statusConfig[status as keyof typeof statusConfig] || "bg-gray-400 text-white"
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header - maintaining uniformity with dashboard */}
      <header className="border-b border-gray-200 bg-white">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center space-x-8">
            <h1 className="text-2xl font-bold text-black">Scriptor</h1>
            <nav className="flex space-x-6">
              <NextLink href="/dashboard">
                <button className="pb-4 pt-4 text-sm font-medium text-gray-600 hover:text-black">Dashboard</button>
              </NextLink>
              <button className="border-b-2 border-black pb-4 pt-4 text-sm font-medium text-black">Contracts</button>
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
        {/* Page Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-black">Contracts</h2>
            <p className="text-gray-600">(47 contracts)</p>
          </div>
          <div className="flex space-x-3">
            <Button variant="outline" className="border-black text-black hover:bg-gray-50 bg-transparent">
              <Download className="mr-2 h-4 w-4" />
              Export CSV
            </Button>
            <NextLink href="/">
              <Button className="bg-black text-white hover:bg-gray-800">
                <Upload className="mr-2 h-4 w-4" />
                Upload Contract
              </Button>
            </NextLink>
          </div>
        </div>


        {/* Filters Row */}
        <div className="mb-6 flex flex-wrap items-center gap-4">
          <Select defaultValue="all-statuses">
            <SelectTrigger className="w-40 border-gray-300">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              <SelectItem value="all-statuses">All Statuses</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="under-review">Under Review</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="expired">Expired</SelectItem>
              <SelectItem value="declined">Declined</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="all-departments">
            <SelectTrigger className="w-44 border-gray-300">
              <SelectValue placeholder="All Departments" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              <SelectItem value="all-departments">All Departments</SelectItem>
              <SelectItem value="it">IT</SelectItem>
              <SelectItem value="legal">Legal</SelectItem>
              <SelectItem value="operations">Operations</SelectItem>
              <SelectItem value="hr">HR</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="all-vendors">
            <SelectTrigger className="w-36 border-gray-300">
              <SelectValue placeholder="All Vendors" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              <SelectItem value="all-vendors">All Vendors</SelectItem>
              <SelectItem value="techcorp">TechCorp</SelectItem>
              <SelectItem value="startupxyz">StartupXYZ</SelectItem>
              <SelectItem value="cloudco">CloudCo</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="all-types">
            <SelectTrigger className="w-36 border-gray-300">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              <SelectItem value="all-types">All Types</SelectItem>
              <SelectItem value="msa">MSA</SelectItem>
              <SelectItem value="nda">NDA</SelectItem>
              <SelectItem value="license">License</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="all-owners">
            <SelectTrigger className="w-36 border-gray-300">
              <SelectValue placeholder="All Owners" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              <SelectItem value="all-owners">All Owners</SelectItem>
              <SelectItem value="john-smith">John Smith</SelectItem>
              <SelectItem value="sarah-jones">Sarah Jones</SelectItem>
              <SelectItem value="mike-johnson">Mike Johnson</SelectItem>
              <SelectItem value="lisa-chen">Lisa Chen</SelectItem>
              <SelectItem value="david-wilson">David Wilson</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="last-12-months">
            <SelectTrigger className="w-44 border-gray-300">
              <SelectValue placeholder="Last 12 months" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              <SelectItem value="last-12-months">Last 12 months</SelectItem>
              <SelectItem value="last-6-months">Last 6 months</SelectItem>
              <SelectItem value="last-3-months">Last 3 months</SelectItem>
              <SelectItem value="last-month">Last month</SelectItem>
            </SelectContent>
          </Select>

          <button className="text-sm text-black underline hover:no-underline">Clear Filters</button>
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-sm text-gray-600">Showing 47 of 47 contracts</p>
        </div>

        {/* Contracts Table */}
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
                <TableHead className="font-semibold text-black">
                  <div className="flex items-center space-x-1">
                    <span>Vendor/Counterparty</span>
                    <ChevronDown className="h-3 w-3 text-gray-400" />
                  </div>
                </TableHead>
                <TableHead className="font-semibold text-black">Status</TableHead>
                <TableHead className="font-semibold text-black">
                  <div className="flex items-center space-x-1">
                    <span>Department</span>
                    <ChevronDown className="h-3 w-3 text-gray-400" />
                  </div>
                </TableHead>
                <TableHead className="font-semibold text-black">Owner</TableHead>
                <TableHead className="font-semibold text-black">
                  <div className="flex items-center space-x-1">
                    <span>Effective Date</span>
                    <ChevronDown className="h-3 w-3 text-gray-400" />
                  </div>
                </TableHead>
                <TableHead className="font-semibold text-black">
                  <div className="flex items-center space-x-1">
                    <span>Renewal/ Deadline/ Expiry</span>
                    <ChevronDown className="h-3 w-3 text-gray-400" />
                  </div>
                </TableHead>
                <TableHead className="font-semibold text-black">
                  <div className="flex items-center space-x-1">
                    <span>Value</span>
                    <ChevronDown className="h-3 w-3 text-gray-400" />
                  </div>
                </TableHead>
                <TableHead className="font-semibold text-black"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {contracts.map((contract, index) => (
                <TableRow key={index} className="border-gray-200 hover:bg-gray-50">
                  <TableCell className="font-medium text-black">
                    <NextLink href="/contract-view" className="hover:text-blue-600 cursor-pointer">
                      {contract.name}
                    </NextLink>
                  </TableCell>
                  <TableCell className="text-gray-900">{contract.vendor}</TableCell>
                  <TableCell>
                    {contract.status === "Under Review" && contract.pendingReviewer ? (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Badge className={`${getStatusBadge(contract.status)} border-0 cursor-help`}>{contract.status}</Badge>
                        </TooltipTrigger>
                        <TooltipContent className="bg-black text-white">
                          <p>Pending review by: {contract.pendingReviewer}</p>
                        </TooltipContent>
                      </Tooltip>
                    ) : (
                      <Badge className={`${getStatusBadge(contract.status)} border-0`}>{contract.status}</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-gray-900">{contract.department}</TableCell>
                  <TableCell className="text-gray-900">{contract.owner}</TableCell>
                  <TableCell className="text-gray-900">{contract.effectiveDate}</TableCell>
                  <TableCell className={`${contract.isRenewalSoon ? "text-red-600 font-medium" : "text-gray-900"}`}>
                    {contract.renewalDate}
                  </TableCell>
                  <TableCell className="font-medium text-gray-900">{contract.value}</TableCell>
                  <TableCell>
                    <button className="p-1 text-gray-400 hover:text-black">
                      <Download className="h-4 w-4" />
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Show</span>
            <Select defaultValue="25">
              <SelectTrigger className="w-20 border-gray-300">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white">
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="25">25</SelectItem>
                <SelectItem value="50">50</SelectItem>
              </SelectContent>
            </Select>
            <span className="text-sm text-gray-600">per page</span>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" className="border-gray-300 bg-transparent">
              Previous
            </Button>
            <Button variant="outline" size="sm" className="border-gray-300 bg-black text-white">
              1
            </Button>
            <Button variant="outline" size="sm" className="border-gray-300 bg-transparent">
              2
            </Button>
            <Button variant="outline" size="sm" className="border-gray-300 bg-transparent">
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}