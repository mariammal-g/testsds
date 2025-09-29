import { Button } from "../../components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card"
import { Avatar, AvatarFallback } from "../../components/ui/avatar"
import { Input } from "../../components/ui/input"
import { Label } from "../../components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select"
import { Checkbox } from "../../components/ui/checkbox"
import { Building2, Palette, Bell, CreditCard, Settings2, Upload, CheckCircle } from "lucide-react"
import NextLink from "next/link"

export default function SettingsPage() {
  const settingsNavItems = [
    { id: "company", label: "Company Profile", icon: Building2, active: true },
    { id: "branding", label: "Branding & Appearance", icon: Palette },
    { id: "notifications", label: "Renewal Reminders", icon: Bell },
    { id: "fields", label: "Custom Fields", icon: Settings2 },
    { id: "billing", label: "Billing & Subscription", icon: CreditCard },
  ]

  const customFields = [
    { name: "Vendor/Counterparty" },
    { name: "Contract Type" },
    { name: "Department" },
    { name: "Net Payment Terms" },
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
              <NextLink href="/reports">
                <button className="pb-4 pt-4 text-sm font-medium text-gray-600 hover:text-black">Reports</button>
              </NextLink>
              <NextLink href="/team">
                <button className="pb-4 pt-4 text-sm font-medium text-gray-600 hover:text-black">Team</button>
              </NextLink>
              <button className="border-b-2 border-black pb-4 pt-4 text-sm font-medium text-black">Settings</button>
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
        {/* Settings Sidebar */}
        <aside className="w-64 border-r border-gray-200 bg-gray-50 p-6">
          <nav className="space-y-2">
            {settingsNavItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  className={`flex w-full items-center space-x-3 rounded-md px-3 py-2 text-left text-sm font-medium transition-colors ${
                    item.active ? "bg-black text-white" : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="max-w-4xl">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-black">Company Profile</h2>
              <p className="text-gray-600">Manage your company information and default settings</p>
            </div>

            {/* Company Information */}
            <Card className="mb-8 border-gray-200">
              <CardHeader>
                <CardTitle className="text-black">Company Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="company-name" className="text-black">
                      Company Name
                    </Label>
                    <Input id="company-name" defaultValue="Wilson & Associates" className="border-gray-200" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="industry" className="text-black">
                      Industry
                    </Label>
                    <Select defaultValue="legal">
                      <SelectTrigger className="border-gray-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        <SelectItem value="legal">Legal Services</SelectItem>
                        <SelectItem value="consulting">Consulting</SelectItem>
                        <SelectItem value="technology">Technology</SelectItem>
                        <SelectItem value="finance">Finance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company-size" className="text-black">
                      Company Size
                    </Label>
                    <Select defaultValue="10-25">
                      <SelectTrigger className="border-gray-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        <SelectItem value="1-10">1-10 employees</SelectItem>
                        <SelectItem value="10-25">10-25 employees</SelectItem>
                        <SelectItem value="25-50">25-50 employees</SelectItem>
                        <SelectItem value="50+">50+ employees</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timezone" className="text-black">
                      Time Zone
                    </Label>
                    <Select defaultValue="eastern">
                      <SelectTrigger className="border-gray-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        <SelectItem value="eastern">Eastern Time (UTC-5)</SelectItem>
                        <SelectItem value="central">Central Time (UTC-6)</SelectItem>
                        <SelectItem value="mountain">Mountain Time (UTC-7)</SelectItem>
                        <SelectItem value="pacific">Pacific Time (UTC-8)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-black">
                      Phone
                    </Label>
                    <Input id="phone" defaultValue="(555) 123-4567" className="border-gray-200" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="website" className="text-black">
                      Website
                    </Label>
                    <Input id="website" defaultValue="wilsonlaw.com" className="border-gray-200" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address" className="text-black">
                    Address
                  </Label>
                  <Input id="address" placeholder="Street Address" className="border-gray-200" />
                  <div className="grid grid-cols-3 gap-4">
                    <Input placeholder="City" className="border-gray-200" />
                    <Input placeholder="State" className="border-gray-200" />
                    <Input placeholder="ZIP Code" className="border-gray-200" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Branding Section */}
            <Card className="mb-8 border-gray-200">
              <CardHeader>
                <CardTitle className="text-black">Branding</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="space-y-2">
                    <Label className="text-black">Company Logo</Label>
                    <div className="flex items-center space-x-4">
                      <div className="flex h-16 w-16 items-center justify-center rounded-md border border-gray-200 bg-gray-50">
                        <span className="text-xs text-gray-500">Logo</span>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Current logo: wilson-logo.png</p>
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-2 border-black text-black hover:bg-gray-50 bg-transparent"
                        >
                          <Upload className="mr-2 h-4 w-4" />
                          Upload New Logo
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="space-y-2">
                    <Label className="text-black">Primary Color</Label>
                    <div className="flex items-center space-x-3">
                      <div className="h-8 w-8 rounded-md bg-blue-900 border border-gray-200"></div>
                      <span className="text-sm text-gray-600">#1e3a8a</span>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-black text-black hover:bg-gray-50 bg-transparent"
                      >
                        Change Color
                      </Button>
                    </div>
                  </div>
                </div>
                <Button variant="outline" className="border-black text-black hover:bg-gray-50 bg-transparent">
                  Preview Changes
                </Button>
              </CardContent>
            </Card>

            {/* Notification Preferences */}
            <Card className="mb-8 border-gray-200">
              <CardHeader>
                <CardTitle className="text-black">Renewal Reminders</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <Label className="text-black">Renewal Reminders</Label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="remind-90" />
                      <Label htmlFor="remind-90" className="text-sm text-black">
                        90 days before expiration
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="remind-60" defaultChecked />
                      <Label htmlFor="remind-60" className="text-sm text-black">
                        60 days before expiration
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="remind-30" defaultChecked />
                      <Label htmlFor="remind-30" className="text-sm text-black">
                        30 days before expiration
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="remind-7" defaultChecked />
                      <Label htmlFor="remind-7" className="text-sm text-black">
                        7 days before expiration
                      </Label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Custom Fields Management */}
            <Card className="mb-8 border-gray-200">
              <CardHeader>
                <CardTitle className="text-black">Custom Fields Management</CardTitle>
                <p className="text-sm text-gray-600">Contract Custom Fields (4 active)</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {customFields.map((field, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between rounded-md border border-gray-200 p-3"
                    >
                      <div>
                        <p className="font-medium text-black">{field.name}</p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-gray-200 text-gray-600 hover:bg-gray-50 bg-transparent"
                      >
                        Edit
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Billing & Subscription */}
            <Card className="mb-8 border-gray-200">
              <CardHeader>
                <CardTitle className="text-black">Billing & Subscription</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <p className="text-sm text-gray-600">
                    Your billing and subscription is managed through Stripe. Click below to access your billing portal.
                  </p>
                  <Button className="bg-black text-white hover:bg-gray-800">Manage Billing</Button>
                </div>
              </CardContent>
            </Card>

            {/* Save Actions */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm text-green-600">Changes saved automatically</span>
              </div>
              <div className="flex space-x-3">
                <Button variant="outline" className="border-gray-200 text-gray-600 hover:bg-gray-50 bg-transparent">
                  Reset to Defaults
                </Button>
                <Button className="bg-black text-white hover:bg-gray-800">Save Changes</Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}