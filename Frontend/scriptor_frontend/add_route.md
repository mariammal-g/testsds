# Adding New Routes to Scripter Contract Management App

This guide documents how to add new routes/pages to this Next.js contract management application, based on patterns established while building the existing routes.

## App Architecture Overview

This is a **Next.js 15 App Router** application with the following structure:
```
scripter-upload/
├── app/                          # App Router directory
│   ├── page.tsx                  # Root route (/) - Upload Contract
│   ├── dashboard/
│   │   └── page.tsx              # /dashboard - Dashboard with stats
│   ├── list-view/
│   │   └── page.tsx              # /list-view - Contracts table
│   ├── contract-view/
│   │   └── page.tsx              # /contract-view - Contract details
│   ├── contract-review/
│   │   └── page.tsx              # /contract-review - Review interface
│   └── settings/
│       └── page.tsx              # /settings - Settings page
├── components/
│   └── ui/                       # Reusable UI components (shadcn/ui)
└── lib/
    └── utils.ts                  # Utility functions
```

## Current Routes

| Route | Description | Key Features |
|-------|-------------|--------------|
| `/` | Upload Contract | Form to upload new contracts with metadata |
| `/dashboard` | Dashboard | Stats, charts, recent activity |
| `/list-view` | Contracts List | Searchable table with filters |
| `/contract-view` | Contract Detail | Document viewer, SLA breaches, renewal |
| `/contract-review` | Review Interface | Interactive review with comments |
| `/settings` | Settings | App configuration |

## Step-by-Step Guide to Add a New Route

### 1. Create Directory Structure

For a new route like `/reports`, create:
```bash
mkdir -p app/reports
```

### 2. Create the Page Component

Create `app/reports/page.tsx`:

```tsx
"use client"

import { Button } from "../../components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card"
import { Avatar, AvatarFallback } from "../../components/ui/avatar"
// ... other UI component imports

import NextLink from "next/link"
import { useState } from "react" // if you need state

export default function ReportsPage() {
  // State management if needed
  const [someState, setSomeState] = useState("")

  return (
    <div className="min-h-screen bg-white">
      {/* Header - Copy from existing pages and modify active state */}
      <header className="border-b border-gray-200 bg-white">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center space-x-8">
            <h1 className="text-2xl font-bold text-black">Scripter</h1>
            <nav className="flex space-x-6">
              <NextLink href="/dashboard">
                <button className="pb-4 pt-4 text-sm font-medium text-gray-600 hover:text-black">Dashboard</button>
              </NextLink>
              <NextLink href="/list-view">
                <button className="pb-4 pt-4 text-sm font-medium text-gray-600 hover:text-black">Contracts</button>
              </NextLink>
              <NextLink href="/contract-review">
                <button className="pb-4 pt-4 text-sm font-medium text-gray-600 hover:text-black">Reviews</button>
              </NextLink>
              <button className="border-b-2 border-black pb-4 pt-4 text-sm font-medium text-black">Reports</button> {/* Active state */}
              <button className="pb-4 pt-4 text-sm font-medium text-gray-600 hover:text-black">Team</button>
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

      {/* Page Content */}
      <div className="p-6">
        {/* Your page content here */}
        <h2 className="text-3xl font-bold text-black mb-6">Reports</h2>
        {/* ... */}
      </div>
    </div>
  )
}
```

### 3. Update Navigation in Existing Pages

Update the navigation in ALL existing pages to include the new route:

**Files to update:**
- `app/page.tsx` (Upload Contract)
- `app/dashboard/page.tsx`
- `app/list-view/page.tsx`
- `app/contract-view/page.tsx`
- `app/contract-review/page.tsx`

**In each file, find the navigation section and add:**
```tsx
<NextLink href="/reports">
  <button className="pb-4 pt-4 text-sm font-medium text-gray-600 hover:text-black">Reports</button>
</NextLink>
```

**Set the active state** in the new page by adding `border-b-2 border-black` and `text-black` classes to the appropriate nav button.

### 4. Standard Patterns to Follow

#### **Header Structure**
All pages use this consistent header:
- Company name "Scripter" on the left
- Navigation tabs in the middle
- User info (Wilson & Associates + Avatar) on the right

#### **Navigation Patterns**
- Use `NextLink` for all navigation
- Active page has `border-b-2 border-black pb-4 pt-4 text-sm font-medium text-black`
- Inactive pages have `pb-4 pt-4 text-sm font-medium text-gray-600 hover:text-black`

#### **Color Scheme**
- **Background**: `bg-white`
- **Text**: `text-black` for headings, `text-gray-600` for secondary
- **Borders**: `border-gray-200`
- **Buttons**: Follow existing patterns (green for positive actions, orange for warnings, red for dangerous actions)

#### **Layout Patterns**
- **Full-width**: Dashboard, List View, Reports
- **Split Panel**: Contract View (left: document, right: sidebar), Contract Review (left: document, right: tools)
- **Form-based**: Upload Contract, Settings

### 5. Common UI Components Used

Import these commonly used components:
```tsx
import { Button } from "../../components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card"
import { Avatar, AvatarFallback } from "../../components/ui/avatar"
import { Badge } from "../../components/ui/badge"
import { Input } from "../../components/ui/input"
import { Label } from "../../components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select"
import { Textarea } from "../../components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../../components/ui/dialog"
```

### 6. State Management Patterns

#### **Simple Local State**
```tsx
const [isDialogOpen, setIsDialogOpen] = useState(false)
const [formData, setFormData] = useState({ field1: "", field2: "" })
```

#### **Complex Data State**
```tsx
const [items, setItems] = useState([
  { id: 1, name: "Item 1", status: "Active" },
  { id: 2, name: "Item 2", status: "Inactive" }
])

const handleAddItem = (newItem) => {
  setItems([...items, { id: items.length + 1, ...newItem }])
}
```

### 7. Dialog Patterns

For modal dialogs (forms, confirmations):
```tsx
<Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
  <DialogTrigger asChild>
    <Button>Open Dialog</Button>
  </DialogTrigger>
  <DialogContent className="sm:max-w-[425px] bg-white border border-gray-200 shadow-lg">
    <DialogHeader>
      <DialogTitle className="text-xl font-bold text-black">Dialog Title</DialogTitle>
      <DialogDescription className="text-gray-600 mt-2">
        Dialog description text.
      </DialogDescription>
    </DialogHeader>
    <div className="py-4 space-y-4">
      {/* Form fields */}
    </div>
    <DialogFooter className="border-t border-gray-100 pt-4">
      <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
        Cancel
      </Button>
      <Button onClick={handleSubmit}>
        Submit
      </Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

### 8. Example: Adding a "/teams" Route

1. **Create directory**: `mkdir -p app/teams`

2. **Create page**: `app/teams/page.tsx`
```tsx
"use client"

import { Button } from "../../components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card"
import { Avatar, AvatarFallback } from "../../components/ui/avatar"
import { Badge } from "../../components/ui/badge"
import { Users, Plus } from "lucide-react"
import NextLink from "next/link"
import { useState } from "react"

export default function TeamsPage() {
  const [teamMembers] = useState([
    { id: 1, name: "John Smith", role: "Contract Manager", status: "Active" },
    { id: 2, name: "Sarah Jones", role: "Legal Reviewer", status: "Active" },
  ])

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center space-x-8">
            <h1 className="text-2xl font-bold text-black">Scripter</h1>
            <nav className="flex space-x-6">
              <NextLink href="/dashboard">
                <button className="pb-4 pt-4 text-sm font-medium text-gray-600 hover:text-black">Dashboard</button>
              </NextLink>
              <NextLink href="/list-view">
                <button className="pb-4 pt-4 text-sm font-medium text-gray-600 hover:text-black">Contracts</button>
              </NextLink>
              <NextLink href="/contract-review">
                <button className="pb-4 pt-4 text-sm font-medium text-gray-600 hover:text-black">Reviews</button>
              </NextLink>
              <button className="pb-4 pt-4 text-sm font-medium text-gray-600 hover:text-black">KPIs & Reports</button>
              <button className="border-b-2 border-black pb-4 pt-4 text-sm font-medium text-black">Team</button>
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

      {/* Page Content */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold text-black">Team Management</h2>
            <p className="text-gray-600">Manage team members and their roles</p>
          </div>
          <Button className="bg-black text-white hover:bg-gray-800">
            <Plus className="mr-2 h-4 w-4" />
            Add Team Member
          </Button>
        </div>

        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle className="flex items-center text-black">
              <Users className="mr-2 h-5 w-5" />
              Team Members ({teamMembers.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Team member list */}
            <div className="space-y-4">
              {teamMembers.map((member) => (
                <div key={member.id} className="flex items-center justify-between border border-gray-200 rounded-md p-3">
                  <div className="flex items-center space-x-3">
                    <Avatar>
                      <AvatarFallback className="bg-gray-100 text-black">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-black">{member.name}</p>
                      <p className="text-sm text-gray-600">{member.role}</p>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-800">
                    {member.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
```

3. **Update all navigation** in existing pages to include the new Teams route

## Best Practices

1. **Consistent Styling**: Always follow the established color scheme and component patterns
2. **Navigation Updates**: Always update navigation in ALL existing pages when adding a new route
3. **State Management**: Use local state with `useState` for simple data
4. **Component Reuse**: Leverage the existing UI components from the `components/ui` directory
5. **User Experience**: Follow established UX patterns (dialogs, forms, button styles)
6. **Responsive Design**: Use Tailwind classes that work on mobile and desktop
7. **Accessibility**: Include proper labels, semantic HTML, and keyboard navigation

## Testing Your New Route

1. **Start the dev server**: `npm run dev`
2. **Visit your route**: `http://localhost:3000/your-route`
3. **Test navigation**: Ensure all navigation links work bidirectionally
4. **Verify styling**: Check that it matches other pages
5. **Test interactions**: Verify forms, dialogs, and state updates work correctly

## Integration Notes

- All routes are client-side rendered (`"use client"` directive)
- The app uses TypeScript - follow existing type patterns
- Icons come from `lucide-react`
- Styling uses Tailwind CSS with the existing design system
- Navigation uses Next.js `Link` component (`NextLink`)

This pattern has been successfully used to create 6 different routes with consistent UX and maintainable code structure.