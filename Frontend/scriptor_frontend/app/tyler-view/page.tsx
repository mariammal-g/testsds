"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card"
import { Badge } from "../../components/ui/badge"
import { ChevronLeft, Building2 } from "lucide-react"

export default function TylerView() {
  const [selectedCompany, setSelectedCompany] = useState(null)

  const companies = [
    {
      id: 1,
      name: "Wilson & Associates",
      email: "admin@wilsonlaw.com",
      plan: "Professional",
      signupDate: "2025-04-15T10:30:00Z",
      lastLogin: "2025-08-22T14:20:00Z",
      totalContracts: 47,
      activeContracts: 42,
      monthlyUploads: 8,
      storageUsed: 2.3,
      seatsUsed: 4,
      seatsTotal: 5,
      status: "active"
    },
    {
      id: 2,
      name: "TechCorp Inc.",
      email: "contracts@techcorp.com",
      plan: "Professional",
      signupDate: "2025-04-22T09:15:00Z",
      lastLogin: "2025-08-21T16:45:00Z",
      totalContracts: 89,
      activeContracts: 76,
      monthlyUploads: 15,
      storageUsed: 6.8,
      seatsUsed: 5,
      seatsTotal: 5,
      status: "active"
    },
    {
      id: 3,
      name: "StartupXYZ",
      email: "legal@startupxyz.com",
      plan: "Professional",
      signupDate: "2025-05-08T11:22:00Z",
      lastLogin: "2025-08-20T08:30:00Z",
      totalContracts: 12,
      activeContracts: 10,
      monthlyUploads: 3,
      storageUsed: 0.8,
      seatsUsed: 2,
      seatsTotal: 5,
      status: "active"
    },
    {
      id: 4,
      name: "Global Consulting LLC",
      email: "admin@globalconsulting.com",
      plan: "Professional",
      signupDate: "2025-05-20T14:45:00Z",
      lastLogin: "2025-08-19T12:15:00Z",
      totalContracts: 156,
      activeContracts: 142,
      monthlyUploads: 22,
      storageUsed: 9.1,
      seatsUsed: 5,
      seatsTotal: 5,
      status: "active"
    },
    {
      id: 5,
      name: "Innovate Solutions",
      email: "team@innovatesolutions.io",
      plan: "Professional",
      signupDate: "2025-06-12T13:20:00Z",
      lastLogin: "2025-08-15T10:05:00Z",
      totalContracts: 34,
      activeContracts: 28,
      monthlyUploads: 6,
      storageUsed: 3.2,
      seatsUsed: 3,
      seatsTotal: 5,
      status: "active"
    }
  ]

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800">Active</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  if (selectedCompany) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center mb-8">
            <button 
              onClick={() => setSelectedCompany(null)}
              className="mr-4 p-2 hover:bg-gray-200 rounded-md"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <h1 className="text-3xl font-bold text-black">{selectedCompany.name}</h1>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Company Overview Card */}
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-black">Company Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm text-gray-600">Company Name</label>
                  <div className="mt-1 px-3 py-2 text-black font-medium">
                    {selectedCompany.name}
                  </div>
                </div>
                <div className="pt-2 border-t border-gray-100">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Current Plan</span>
                    <span className="text-black font-medium">{selectedCompany.plan}</span>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-sm text-gray-600">Seats Used</span>
                    <span className="text-black font-medium">{selectedCompany.seatsUsed} / {selectedCompany.seatsTotal}</span>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-sm text-gray-600">Last Login</span>
                    <span className="text-black font-medium">{formatDate(selectedCompany.lastLogin)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Usage Stats Card */}
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-black">Usage Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-2xl font-bold text-black">{selectedCompany.totalContracts}</div>
                    <div className="text-sm text-gray-600">Total Contracts</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-black">{selectedCompany.activeContracts}</div>
                    <div className="text-sm text-gray-600">Active Contracts</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-black">{selectedCompany.monthlyUploads}</div>
                    <div className="text-sm text-gray-600">This Month Uploads</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-black">{selectedCompany.storageUsed} GB</div>
                    <div className="text-sm text-gray-600">Storage Used</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold text-black mb-8">Scriptor Admin</h1>
        
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle className="text-black">Companies ({companies.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {companies.map((company) => (
                <button
                  key={company.id}
                  onClick={() => setSelectedCompany(company)}
                  className="w-full p-4 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 text-left"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-gray-100 rounded-md">
                        <Building2 className="h-5 w-5 text-gray-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-black">{company.name}</div>
                        <div className="text-sm text-gray-600">{company.email}</div>
                      </div>
                    </div>
                    <div className="text-right space-y-1">
                      <div className="flex items-center space-x-2">
                        {getStatusBadge(company.status)}
                        <span className="text-sm text-gray-600">{company.plan}</span>
                      </div>
                      <div className="text-xs text-gray-500">
                        Signed up: {formatDate(company.signupDate)}
                      </div>
                      <div className="text-xs text-gray-500">
                        Last login: {formatDate(company.lastLogin)}
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-sm text-gray-600">
                    <span>{company.totalContracts} contracts</span>
                    <span>{company.seatsUsed}/{company.seatsTotal} seats</span>
                    <span>{company.storageUsed} GB used</span>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}