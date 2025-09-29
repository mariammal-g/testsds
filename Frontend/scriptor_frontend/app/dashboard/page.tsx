"use client"

import { Button } from "../../components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card"
import { Avatar, AvatarFallback } from "../../components/ui/avatar"
import { Badge } from "../../components/ui/badge"
import { BarChart3, Upload, Clock, CheckCircle, AlertCircle, XCircle, X } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../../components/ui/dialog"
import NextLink from "next/link"
import { useState } from "react"

export default function Dashboard() {
  const [openDialog, setOpenDialog] = useState(null)
  const quickStats = [
    { title: "Renewals Due Soon", value: 7, action: "View All", icon: Clock },
    { title: "Pending Reviews", value: 3, action: "View All", icon: AlertCircle },
    { title: "Active Contracts", value: 47, action: "View All", icon: CheckCircle },
    { title: "Expiring in 30 Days", value: 2, action: "View All", icon: XCircle },
  ]

  const contractsByStatus = [
    { status: "Draft", count: 5, color: "bg-gray-400" },
    { status: "Under Review", count: 8, color: "bg-gray-600" },
    { status: "Approved", count: 32, color: "bg-black" },
    { status: "Expired", count: 2, color: "bg-gray-300" },
  ]

  const recentActivity = [
    { action: "Contract ABC-2024 approved by John Smith", time: "2 hours ago" },
    { action: "MSA-Vendor-X uploaded by Sarah Jones", time: "1 day ago" },
    { action: "Renewal reminder sent for Contract DEF-2023", time: "2 days ago" },
  ]

  const recentContracts = [
    "Service Agreement - TechCorp",
    "NDA - StartupXYZ",
    "Master Service Agreement",
    "Software License - CloudCo",
  ]

  const renewalContracts = [
    { name: "MSA - TechCorp Inc.", renewalDate: "Jan 15, 2025", daysLeft: 8 },
    { name: "Service Agreement - CloudCo", renewalDate: "Jan 22, 2025", daysLeft: 15 },
    { name: "License Agreement - DataFlow", renewalDate: "Feb 5, 2025", daysLeft: 29 },
    { name: "Partnership Agreement - InnovateTech", renewalDate: "Feb 10, 2025", daysLeft: 34 },
    { name: "Consulting Agreement - StartupXYZ", renewalDate: "Feb 15, 2025", daysLeft: 39 },
    { name: "Vendor Agreement - SystemsPro", renewalDate: "Feb 20, 2025", daysLeft: 44 },
    { name: "Framework Agreement - TechSolutions", renewalDate: "Feb 25, 2025", daysLeft: 49 }
  ]

  const expiringContracts = [
    { name: "Project Contract - ClientA", expiryDate: "Jan 18, 2025", daysLeft: 11 },
    { name: "One-time Service - ClientB", expiryDate: "Feb 2, 2025", daysLeft: 26 }
  ]

  const handleViewAll = (type) => {
    if (type === 'renewals' || type === 'expiring') {
      setOpenDialog(type)
    } else if (type === 'reviews') {
      window.location.href = '/reviews'
    } else if (type === 'active') {
      window.location.href = '/list-view?filter=active'
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center space-x-8">
            <h1 className="text-2xl font-bold text-black">Scriptor</h1>
            <nav className="flex space-x-6">
              <button className="border-b-2 border-black pb-4 pt-4 text-sm font-medium text-black">Dashboard</button>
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

      <div className="flex">
        {/* Main Content */}
        <main className="flex-1 p-6">
          {/* Action Buttons */}
          <div className="mb-8 flex space-x-4">
            <NextLink href="/">
              <Button className="bg-black text-white hover:bg-gray-800">
                <Upload className="mr-2 h-4 w-4" />
                Upload Contract
              </Button>
            </NextLink>
          </div>

          {/* Quick Stats Row */}
          <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {quickStats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <Card key={index} className="border-gray-200">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-600">{stat.title}</CardTitle>
                    <Icon className="h-4 w-4 text-gray-400" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-black">{stat.value}</div>
                    <button 
                      className="mt-2 text-sm text-black underline hover:no-underline"
                      onClick={() => handleViewAll(
                        stat.title === 'Renewals Due Soon' ? 'renewals' : 
                        stat.title === 'Expiring in 30 Days' ? 'expiring' :
                        stat.title === 'Pending Reviews' ? 'reviews' : 'active'
                      )}
                    >
                      {stat.action}
                    </button>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Contract Status Chart */}
          <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center text-black">
                  <BarChart3 className="mr-2 h-5 w-5" />
                  Contract Counts by Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {contractsByStatus.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`h-3 w-3 rounded-full ${item.color}`} />
                      <span className="text-sm font-medium text-black">{item.status}</span>
                    </div>
                    <Badge variant="secondary" className="bg-gray-100 text-black">
                      {item.count}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-black">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="space-y-1">
                    <p className="text-sm text-black">{activity.action}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </main>

        {/* Right Sidebar */}
        <aside className="w-80 border-l border-gray-200 bg-gray-50 p-6">
          {/* Quick Filters */}
          <div className="mb-8">
            <h3 className="mb-4 text-sm font-semibold text-black">Quick Filters</h3>
            <div className="space-y-2">
              <button className="w-full rounded-md bg-white px-3 py-2 text-left text-sm text-black shadow-sm hover:bg-gray-100">
                My Contracts
              </button>
              <button className="w-full rounded-md bg-white px-3 py-2 text-left text-sm text-black shadow-sm hover:bg-gray-100">
                Awaiting My Review
              </button>
            </div>
          </div>

          {/* Recent Contracts */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-black">Recent Contracts</h3>
            <div className="space-y-3">
              {recentContracts.map((contract, index) => (
                <div key={index} className="rounded-md bg-white p-3 shadow-sm">
                  <p className="text-sm text-black">{contract}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Renewals Dialog */}
      <Dialog open={openDialog === 'renewals'} onOpenChange={() => setOpenDialog(null)}>
        <DialogContent className="sm:max-w-[600px] bg-white border border-gray-200 shadow-lg">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-black">Renewals Due Soon</DialogTitle>
            <DialogDescription className="text-gray-600">
              Contracts coming up for renewal in the next 30 days
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 space-y-3 max-h-96 overflow-y-auto">
            {renewalContracts.map((contract, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-md">
                <div>
                  <p className="font-medium text-black">{contract.name}</p>
                  <p className="text-sm text-gray-600">Renewal: {contract.renewalDate}</p>
                  <p className="text-xs text-orange-600">{contract.daysLeft} days left</p>
                </div>
                <button className="text-sm text-black underline hover:no-underline">
                  View
                </button>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Expiring Contracts Dialog */}
      <Dialog open={openDialog === 'expiring'} onOpenChange={() => setOpenDialog(null)}>
        <DialogContent className="sm:max-w-[600px] bg-white border border-gray-200 shadow-lg">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-black">Expiring in 30 Days</DialogTitle>
            <DialogDescription className="text-gray-600">
              One-time contracts expiring in the next 30 days
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 space-y-3 max-h-96 overflow-y-auto">
            {expiringContracts.map((contract, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-md">
                <div>
                  <p className="font-medium text-black">{contract.name}</p>
                  <p className="text-sm text-gray-600">Expires: {contract.expiryDate}</p>
                  <p className="text-xs text-red-600">{contract.daysLeft} days left</p>
                </div>
                <button className="text-sm text-black underline hover:no-underline">
                  View
                </button>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}