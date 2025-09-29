import { Button } from "../../components/ui/button"
import { Card, CardContent } from "../../components/ui/card"
import { Avatar, AvatarFallback } from "../../components/ui/avatar"
import { Badge } from "../../components/ui/badge"
import { Input } from "../../components/ui/input"
import { Checkbox } from "../../components/ui/checkbox"
import { Search, X, Download, Eye, Save, ChevronLeft, ChevronRight } from "lucide-react"
import NextLink from "next/link"

export default function SearchResults() {
  const searchResults = [
    {
      id: "MSA-TechCorp-2024",
      title: "MSA-TechCorp-2024",
      vendor: "TechCorp Inc.",
      status: "Active",
      department: "IT",
      owner: "John Smith",
      effective: "01/15/2024",
      renewal: "01/15/2025",
      value: "$125,000",
      preview: "Master Service Agreement for cloud infrastructure services...",
    },
    {
      id: "Software-License-TechCorp-Tools",
      title: "Software-License-TechCorp-Tools",
      vendor: "TechCorp Inc.",
      status: "Active",
      department: "IT",
      owner: "Sarah Jones",
      effective: "03/10/2024",
      renewal: "03/10/2025",
      value: "$48,000",
      preview: "Annual software license for development tools and...",
    },
    {
      id: "Order-Form-001-TechCorp",
      title: "Order-Form-001-TechCorp",
      vendor: "TechCorp Inc.",
      status: "Active",
      department: "IT",
      owner: "Mike Johnson",
      effective: "06/01/2024",
      renewal: "12/01/2024",
      value: "$75,000",
      preview: "Order form for additional server capacity under MSA...",
    },
  ]

  const activeFilters = [
    { label: "Status: Active", value: "status-active" },
    { label: "Department: IT", value: "department-it" },
    { label: "Value: >$50K", value: "value-50k" },
    { label: "Date: Last 2 years", value: "date-2years" },
  ]

  const recentSearches = ["TechCorp", "Software license", "Expiring 2024", "Cloud services"]

  const savedSearches = [
    { name: "Active IT Contracts", query: "department:IT status:Active", count: 6 },
    { name: "Expiring This Year", query: "renewal:2024", count: 12 },
    { name: "High Value Contracts", query: "value:>100K", count: 8 },
    { name: "TechCorp Agreements", query: "vendor:TechCorp", count: 8 },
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
              <button className="border-b-2 border-black pb-4 pt-4 text-sm font-medium text-black">Search</button>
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
        {/* Left Sidebar - Filters */}
        <aside className="w-80 border-r border-gray-200 bg-gray-50 p-6">
          {/* Saved Searches section */}
          <div className="mb-6">
            <h3 className="mb-3 text-sm font-semibold text-black">Saved Searches</h3>
            <div className="space-y-2">
              {savedSearches.map((search, index) => (
                <button key={index} className="w-full text-left p-2 rounded hover:bg-gray-100 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-black font-medium">{search.name}</span>
                    <span className="text-xs text-gray-500">({search.count})</span>
                  </div>
                  <div className="text-xs text-gray-600 mt-1">{search.query}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Status Filter */}
          <div className="mb-6">
            <h3 className="mb-3 text-sm font-semibold text-black">Status</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="active" checked />
                <label htmlFor="active" className="text-sm text-black">
                  Active (5)
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="draft" />
                <label htmlFor="draft" className="text-sm text-black">
                  Draft (1)
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="review" />
                <label htmlFor="review" className="text-sm text-black">
                  Under Review (2)
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="declined" />
                <label htmlFor="declined" className="text-sm text-black">
                  Declined (0)
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="expired" />
                <label htmlFor="expired" className="text-sm text-gray-400">
                  Expired (0)
                </label>
              </div>
            </div>
          </div>

          {/* Department Filter */}
          <div className="mb-6">
            <h3 className="mb-3 text-sm font-semibold text-black">Department</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="it" checked />
                <label htmlFor="it" className="text-sm text-black">
                  IT (6)
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="legal" />
                <label htmlFor="legal" className="text-sm text-black">
                  Legal (1)
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="marketing" />
                <label htmlFor="marketing" className="text-sm text-black">
                  Marketing (1)
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="operations" />
                <label htmlFor="operations" className="text-sm text-gray-400">
                  Operations (0)
                </label>
              </div>
            </div>
          </div>

          {/* Contract Type Filter */}
          <div className="mb-6">
            <h3 className="mb-3 text-sm font-semibold text-black">Contract Type</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="msa" checked />
                <label htmlFor="msa" className="text-sm text-black">
                  Master Service Agreement (3)
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="software" />
                <label htmlFor="software" className="text-sm text-black">
                  Software License (2)
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="order" />
                <label htmlFor="order" className="text-sm text-black">
                  Order Form (2)
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="nda" />
                <label htmlFor="nda" className="text-sm text-black">
                  NDA (1)
                </label>
              </div>
            </div>
          </div>

          {/* Value Range Filter */}
          <div className="mb-6">
            <h3 className="mb-3 text-sm font-semibold text-black">Value Range</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="under10k" />
                <label htmlFor="under10k" className="text-sm text-black">
                  Under $10K (1)
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="10k-50k" />
                <label htmlFor="10k-50k" className="text-sm text-black">
                  $10K - $50K (2)
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="50k-100k" checked />
                <label htmlFor="50k-100k" className="text-sm text-black">
                  $50K - $100K (3)
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="over100k" checked />
                <label htmlFor="over100k" className="text-sm text-black">
                  Over $100K (2)
                </label>
              </div>
            </div>
          </div>

          {/* Date Range Filter */}
          <div className="mb-6">
            <h3 className="mb-3 text-sm font-semibold text-black">Date Range</h3>
            <div className="space-y-3">
              <div className="flex space-x-2">
                <Input type="date" defaultValue="2023-01-01" className="text-xs" />
                <Input type="date" defaultValue="2024-08-13" className="text-xs" />
              </div>
              <div className="flex flex-wrap gap-1">
                <Button variant="outline" size="sm" className="text-xs bg-transparent">
                  Last 30 days
                </Button>
                <Button variant="outline" size="sm" className="text-xs bg-transparent">
                  Last 6 months
                </Button>
                <Button variant="outline" size="sm" className="text-xs bg-transparent">
                  Last year
                </Button>
                <Button variant="outline" size="sm" className="text-xs bg-transparent">
                  All time
                </Button>
              </div>
            </div>
          </div>

          {/* Vendor Filter */}
          <div className="mb-8">
            <h3 className="mb-3 text-sm font-semibold text-black">Vendor</h3>
            <div className="space-y-3">
              <Input placeholder="Filter by vendor..." className="text-sm" />
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="techcorp-inc" checked />
                  <label htmlFor="techcorp-inc" className="text-sm text-black">
                    TechCorp Inc. (4)
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="techcorp-solutions" />
                  <label htmlFor="techcorp-solutions" className="text-sm text-black">
                    TechCorp Solutions (2)
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="techcorp-services" />
                  <label htmlFor="techcorp-services" className="text-sm text-black">
                    TechCorp Services (2)
                  </label>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {/* Search Header */}
          <div className="mb-6">
            <div className="mb-4 flex items-center space-x-2 text-sm text-gray-600">
              <span>Contracts</span>
              <ChevronRight className="h-4 w-4" />
              <span className="text-black">Search Results</span>
            </div>

            <div className="mb-4 flex items-center space-x-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input defaultValue="TechCorp" className="pl-10 pr-10" placeholder="Search contracts..." />
                <button className="absolute right-3 top-1/2 -translate-y-1/2">
                  <X className="h-4 w-4 text-gray-400 hover:text-black" />
                </button>
              </div>
              <Button variant="outline" className="border-black text-black hover:bg-gray-50 bg-transparent">
                <Save className="mr-2 h-4 w-4" />
                Save search
              </Button>
            </div>

            <p className="text-sm text-gray-600 mb-4">Found 8 contracts matching 'TechCorp'</p>

            {/* Active Filters */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              {activeFilters.map((filter, index) => (
                <Badge key={index} variant="secondary" className="bg-gray-100 text-black">
                  {filter.label}
                  <button className="ml-2">
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
              <button className="text-sm text-black underline hover:no-underline">Clear all filters</button>
            </div>
          </div>

          {/* Results Header */}
          <div className="mb-4 flex items-center justify-between">
            <div></div>
            <Button variant="outline" className="border-black text-black hover:bg-gray-50 bg-transparent">
              <Download className="mr-2 h-4 w-4" />
              Export Results
            </Button>
          </div>

          {/* Search Results */}
          <div className="space-y-4 mb-6">
            {searchResults.map((result, index) => (
              <Card key={index} className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-black mb-2">
                        {result.title.split("TechCorp").map((part, i) => (
                          <span key={i}>
                            {part}
                            {i < result.title.split("TechCorp").length - 1 && (
                              <mark className="bg-yellow-200 px-1">TechCorp</mark>
                            )}
                          </span>
                        ))}
                      </h3>
                      <div className="mb-2 flex items-center space-x-4 text-sm text-gray-600">
                        <span>{result.vendor}</span>
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          {result.status}
                        </Badge>
                        <span>{result.department}</span>
                        <span>{result.owner}</span>
                      </div>
                      <div className="mb-3 flex items-center space-x-6 text-sm text-gray-600">
                        <span>Effective: {result.effective}</span>
                        <span>Renewal: {result.renewal}</span>
                        <span className="font-medium text-black">Value: {result.value}</span>
                      </div>
                      <p className="text-sm text-gray-600">{result.preview}</p>
                    </div>
                    <div className="ml-6 flex space-x-2">
                      <NextLink href="/contract-view">
                        <Button variant="outline" size="sm">
                          <Eye className="mr-2 h-4 w-4" />
                          View
                        </Button>
                      </NextLink>
                      <Button variant="outline" size="sm">
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">Showing 1-8 of 8 results</p>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" disabled>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" className="bg-black text-white">
                1
              </Button>
              <Button variant="outline" size="sm" disabled>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}