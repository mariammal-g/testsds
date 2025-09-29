"use client"

import { Button } from "../../components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card"
import { Avatar, AvatarFallback } from "../../components/ui/avatar"
import { Badge } from "../../components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select"
import {
  BarChart3,
  Download,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle,
  AlertTriangle,
  DollarSign,
  RefreshCw,
  Filter,
} from "lucide-react"
import { ChartContainer, ChartTooltip } from "../../components/ui/chart"
import { Bar, BarChart, Cell, Pie, PieChart, XAxis, YAxis, ResponsiveContainer } from "recharts"
import NextLink from "next/link"

export default function ReportsPage() {
  const handleRenewalPipelineClick = (period: string, contracts: number, value: number) => {
    console.log(`Clicked on renewal pipeline: ${period}`, { contracts, value })
    // Here you would typically navigate to a filtered view or show more details
    // For example: router.push(`/list-view?renewal=${period}`)
  }
  const keyMetrics = [
    {
      title: "Total Active Contracts",
      value: "47",
      change: "+5 from last month",
      trend: "up",
      icon: CheckCircle,
    },
    {
      title: "Avg Contract Value",
      value: "$87,500",
      change: "+12% from last month",
      trend: "up",
      icon: DollarSign,
    },
    {
      title: "Renewal Rate",
      value: "94%",
      change: "-2% from last month",
      trend: "down",
      icon: RefreshCw,
    },
    {
      title: "Review Cycle Time",
      value: "4.2 days",
      change: "-0.8 days improved",
      trend: "up",
      icon: Clock,
    },
  ]

  const contractValueByDept = [
    { department: "IT", value: 450000 },
    { department: "Legal", value: 275000 },
    { department: "Marketing", value: 180000 },
    { department: "Operations", value: 95000 },
  ]

  const contractsByStatus = [
    { status: "Approved", count: 32, percentage: 68, color: "#000000" },
    { status: "Under Review", count: 8, percentage: 17, color: "#666666" },
    { status: "Draft", count: 5, percentage: 11, color: "#999999" },
    { status: "Expired", count: 2, percentage: 4, color: "#cccccc" },
  ]

  const renewalPipeline = [
    { period: "Due in 30 Days", contracts: 7, value: 285000 },
    { period: "Due in 60 Days", contracts: 12, value: 540000 },
    { period: "Due in 90 Days", contracts: 18, value: 780000 },
  ]

  const slaBreaches = [
    "TechCorp Server SLA - Response time exceeded",
    "CloudCo Uptime - Service availability below 99%",
    "DataVendor Support - Resolution time missed",
  ]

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
              <NextLink href="/reviews">
                <button className="pb-4 pt-4 text-sm font-medium text-gray-600 hover:text-black">Reviews (3)</button>
              </NextLink>
              <NextLink href="/calendar">
                <button className="pb-4 pt-4 text-sm font-medium text-gray-600 hover:text-black">Calendar</button>
              </NextLink>
              <NextLink href="/search">
                <button className="pb-4 pt-4 text-sm font-medium text-gray-600 hover:text-black">Search</button>
              </NextLink>
              <button className="border-b-2 border-black pb-4 pt-4 text-sm font-medium text-black">
                Reports
              </button>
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
          {/* Page Header */}
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-3xl font-bold text-black">KPIs & Reports</h2>
            <div className="flex items-center space-x-4">
              <Select defaultValue="12months">
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Select time range" />
                </SelectTrigger>
                <SelectContent className="bg-white">
                  <SelectItem value="12months">Last 12 Months</SelectItem>
                  <SelectItem value="6months">Last 6 Months</SelectItem>
                  <SelectItem value="3months">Last 3 Months</SelectItem>
                </SelectContent>
              </Select>
              <Button className="bg-black text-white hover:bg-gray-800">
                <Download className="mr-2 h-4 w-4" />
                Export Report
              </Button>
            </div>
          </div>

          {/* Key Metrics Row */}
          <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {keyMetrics.map((metric, index) => {
              const Icon = metric.icon
              const TrendIcon = metric.trend === "up" ? TrendingUp : TrendingDown
              return (
                <Card key={index} className="border-gray-200">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-600">{metric.title}</CardTitle>
                    <Icon className="h-4 w-4 text-gray-400" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-black">{metric.value}</div>
                    <div
                      className={`flex items-center text-sm ${metric.trend === "up" ? "text-green-600" : "text-red-600"}`}
                    >
                      <TrendIcon className="mr-1 h-3 w-3" />
                      {metric.change}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Charts Row - Two Column Layout */}
          <div className="mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card className="border-gray-200 h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center text-black">
                      <BarChart3 className="mr-2 h-5 w-5" />
                      Contract Value by Department
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ChartContainer
                      config={{
                        value: {
                          label: "Contract Value",
                          color: "hsl(var(--foreground))",
                        },
                      }}
                      className="h-64 w-full"
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={contractValueByDept}
                          margin={{ top: 20, right: 20, left: 60, bottom: 20 }}
                          maxBarSize={60}
                          barCategoryGap="10%"
                        >
                          <XAxis
                            dataKey="department"
                            tick={{ fill: "#000000", fontSize: 12 }}
                            axisLine={{ stroke: "#e5e7eb" }}
                          />
                          <YAxis
                            tickFormatter={(value) => `$${value / 1000}k`}
                            tick={{ fill: "#000000", fontSize: 12 }}
                            axisLine={{ stroke: "#e5e7eb" }}
                            width={60}
                          />
                          <ChartTooltip
                            formatter={(value, name) => {
                              if (value === undefined || value === null) return ["N/A", "Contract Value"]
                              return [`$${Number(value).toLocaleString()}`, "Contract Value"]
                            }}
                            labelFormatter={(label) => label || "Department"}
                          />
                          <Bar dataKey="value" fill="#000000" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </ChartContainer>
                  </CardContent>
                </Card>
              </div>

              <div className="lg:col-span-1">
                <Card className="border-gray-200 h-full">
                  <CardHeader>
                    <CardTitle className="text-black">Contracts by Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-col items-center space-y-4">
                      <div className="flex-shrink-0">
                        <ChartContainer
                          config={{
                            count: {
                              label: "Contracts",
                            },
                          }}
                          className="h-40 w-40"
                        >
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie
                                data={contractsByStatus}
                                dataKey="count"
                                nameKey="status"
                                cx="50%"
                                cy="50%"
                                innerRadius={40}
                                outerRadius={65}
                                paddingAngle={2}
                              >
                                {contractsByStatus.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                              </Pie>
                              <ChartTooltip
                                formatter={(value, name) => {
                                  if (value === undefined || value === null) return ["N/A", name || "Status"]
                                  return [`${Number(value)} contracts`, name || "Status"]
                                }}
                              />
                            </PieChart>
                          </ResponsiveContainer>
                        </ChartContainer>
                      </div>
                      <div className="w-full space-y-2">
                        {contractsByStatus.map((item, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <div className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                              <span className="text-xs font-medium text-black">{item.status}</span>
                            </div>
                            <Badge variant="secondary" className="bg-gray-100 text-black text-xs">
                              {item.count} ({item.percentage}%)
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* Performance Tracking Row */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* SLA Performance */}
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-black">SLA Performance Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="h-5 w-5 text-red-500" />
                    <span className="font-medium text-black">Total SLA Breaches</span>
                  </div>
                  <div className="text-2xl font-bold text-red-600">{slaBreaches.length}</div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium text-black">Recent Breaches:</h4>
                  {slaBreaches.map((breach, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5" />
                      <span className="text-sm text-gray-700">{breach}</span>
                    </div>
                  ))}
                  <div className="pt-2">
                    <NextLink href="/sla-breaches">
                      <button className="text-sm text-blue-600 hover:text-blue-800 hover:underline font-medium">
                        View All
                      </button>
                    </NextLink>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Renewal Pipeline */}
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-black">Renewal Pipeline</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {renewalPipeline.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => handleRenewalPipelineClick(item.period, item.contracts, item.value)}
                    className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer group"
                  >
                    <div className="text-left">
                      <div className="font-medium text-black group-hover:text-blue-600 transition-colors">{item.period}</div>
                      <div className="text-sm text-gray-600">{item.contracts} contracts</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-black group-hover:text-blue-600 transition-colors">${item.value.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">total value</div>
                    </div>
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}