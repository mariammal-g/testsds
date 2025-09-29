"use client"

import { Button } from "../../components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card"
import { Avatar, AvatarFallback } from "../../components/ui/avatar"
import { Badge } from "../../components/ui/badge"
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
import { Users, UserPlus, Mail, Eye, Trash2 } from "lucide-react"
import NextLink from "next/link"
import { useState } from "react"

export default function TeamPage() {
  const [isInviteDialogOpen, setIsInviteDialogOpen] = useState(false)
  const [isViewRoleDialogOpen, setIsViewRoleDialogOpen] = useState(false)
  const [selectedRole, setSelectedRole] = useState(null)
  const [inviteForm, setInviteForm] = useState({
    name: "",
    email: "",
    role: "",
    department: ""
  })

  const handleInviteUser = () => {
    console.log("Inviting user:", inviteForm)
    // Here you would typically make an API call to invite the user
    setInviteForm({ name: "", email: "", role: "", department: "" })
    setIsInviteDialogOpen(false)
  }

  const handleViewRole = (role) => {
    setSelectedRole(role)
    setIsViewRoleDialogOpen(true)
  }

  const handleRemoveMember = (memberName, memberEmail) => {
    if (confirm(`Are you sure you want to remove ${memberName} (${memberEmail}) from the team?`)) {
      console.log("Removing member:", memberName, memberEmail)
      // Here you would typically make an API call to remove the member
    }
  }

  const getMembersByRole = (roleName) => {
    return teamMembers.filter(member => 
      member.role.toLowerCase() === roleName.toLowerCase()
    )
  }
  const teamMembers = [
    {
      name: "John Smith",
      email: "john@wilsonlaw.com",
      role: "Admin",
      department: "IT",
      status: "Active",
      lastLogin: "2 hours ago",
    },
    {
      name: "Sarah Jones",
      email: "sarah@wilsonlaw.com",
      role: "Contract Manager",
      department: "Legal",
      status: "Active",
      lastLogin: "1 day ago",
    },
    {
      name: "Mike Johnson",
      email: "mike@wilsonlaw.com",
      role: "Reviewer",
      department: "IT",
      status: "Active",
      lastLogin: "3 days ago",
    },
    {
      name: "Lisa Chen",
      email: "lisa@wilsonlaw.com",
      role: "Viewer",
      department: "Marketing",
      status: "Pending",
      lastLogin: "Never",
    },
  ]

  const roles = [
    {
      name: "Admin",
      members: 2,
      permissions: [
        { name: "Full system access", granted: true },
        { name: "Manage users and roles", granted: true },
        { name: "View all contracts", granted: true },
        { name: "Edit all contracts", granted: true },
        { name: "Upload new contracts", granted: true },
        { name: "Edit metadata", granted: true },
      ],
    },
    {
      name: "Reviewer",
      members: 1,
      permissions: [
        { name: "Review assigned contracts", granted: true },
        { name: "Add comments", granted: true },
        { name: "Approve/reject contracts", granted: true },
        { name: "View contracts in their department", granted: true },
        { name: "Upload new contracts", granted: false },
        { name: "Edit metadata", granted: false },
      ],
    },
    {
      name: "Viewer",
      members: 1,
      permissions: [
        { name: "View assigned contracts", granted: true },
        { name: "Download contracts", granted: true },
        { name: "Receive notifications", granted: true },
        { name: "Edit or comment", granted: false },
        { name: "Upload contracts", granted: false },
      ],
    },
  ]

  const pendingInvitations = [
    {
      email: "lisa@wilsonlaw.com",
      role: "Viewer",
      invitedDate: "3 days ago",
    },
    {
      email: "tom@wilsonlaw.com",
      role: "Reviewer",
      invitedDate: "1 day ago",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Active":
        return <Badge className="bg-black text-white">Active</Badge>
      case "Pending":
        return (
          <Badge variant="outline" className="border-gray-400 text-gray-600">
            Pending
          </Badge>
        )
      case "Inactive":
        return (
          <Badge variant="outline" className="border-gray-300 text-gray-400">
            Inactive
          </Badge>
        )
      default:
        return <Badge variant="secondary">{status}</Badge>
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

      <div className="p-6">
        {/* Page Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-black">Team Overview</h2>
            <p className="mt-2 text-sm text-gray-600">View team members and roles - Professional Plan (4 of 5 seats used)</p>
          </div>
          <Dialog open={isInviteDialogOpen} onOpenChange={setIsInviteDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-black text-white hover:bg-gray-800">
                <UserPlus className="mr-2 h-4 w-4" />
                Invite User
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-white border border-gray-200 shadow-xl">
              <div className="bg-white rounded-lg">
                <DialogHeader className="bg-white">
                  <DialogTitle className="text-xl font-bold text-black">Invite User</DialogTitle>
                  <DialogDescription className="text-gray-600 mt-2">
                    Send an invitation to a new team member.
                  </DialogDescription>
                </DialogHeader>
                <div className="py-4 space-y-4 bg-white">
                  <div>
                    <Label htmlFor="name" className="text-black font-medium">Full Name</Label>
                    <Input 
                      id="name"
                      type="text"
                      placeholder="Enter full name"
                      value={inviteForm.name}
                      onChange={(e) => setInviteForm({...inviteForm, name: e.target.value})}
                      className="mt-1 bg-white border-gray-300"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-black font-medium">Email Address</Label>
                    <Input 
                      id="email"
                      type="email"
                      placeholder="Enter email address"
                      value={inviteForm.email}
                      onChange={(e) => setInviteForm({...inviteForm, email: e.target.value})}
                      className="mt-1 bg-white border-gray-300"
                    />
                  </div>
                
                  <div>
                    <Label htmlFor="role" className="text-black font-medium">Role</Label>
                    <Select onValueChange={(value) => setInviteForm({...inviteForm, role: value})}>
                      <SelectTrigger className="mt-1 bg-white border-gray-300">
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="reviewer">Reviewer</SelectItem>
                        <SelectItem value="viewer">Viewer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="department" className="text-black font-medium">Department</Label>
                    <Select onValueChange={(value) => setInviteForm({...inviteForm, department: value})}>
                      <SelectTrigger className="mt-1 bg-white border-gray-300">
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        <SelectItem value="legal">Legal</SelectItem>
                        <SelectItem value="it">IT</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                        <SelectItem value="operations">Operations</SelectItem>
                        <SelectItem value="hr">HR</SelectItem>
                        <SelectItem value="finance">Finance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter className="border-t border-gray-100 pt-4 bg-white">
                  <Button
                    variant="outline"
                    onClick={() => setIsInviteDialogOpen(false)}
                    className="border-gray-300 bg-white hover:bg-gray-50 text-gray-700"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleInviteUser}
                    disabled={!inviteForm.name || !inviteForm.email || !inviteForm.role || !inviteForm.department}
                    className="bg-black text-white hover:bg-gray-800"
                  >
                    Send Invitation
                  </Button>
                </DialogFooter>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Team Members Section */}
        <div className="mb-8">
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center text-black">
                <Users className="mr-2 h-5 w-5" />
                Team Members
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="pb-3 text-left text-sm font-medium text-gray-600">Name & Email</th>
                      <th className="pb-3 text-left text-sm font-medium text-gray-600">Role</th>
                      <th className="pb-3 text-left text-sm font-medium text-gray-600">Department</th>
                      <th className="pb-3 text-left text-sm font-medium text-gray-600">Status</th>
                      <th className="pb-3 text-left text-sm font-medium text-gray-600">Last Login</th>
                      <th className="pb-3 text-left text-sm font-medium text-gray-600">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {teamMembers.map((member, index) => (
                      <tr key={index} className="border-b border-gray-100">
                        <td className="py-4">
                          <div>
                            <div className="font-medium text-black">{member.name}</div>
                            <div className="text-sm text-gray-600">{member.email}</div>
                          </div>
                        </td>
                        <td className="py-4 text-sm text-black">{member.role}</td>
                        <td className="py-4 text-sm text-black">{member.department}</td>
                        <td className="py-4">{getStatusBadge(member.status)}</td>
                        <td className="py-4 text-sm text-gray-600">{member.lastLogin}</td>
                        <td className="py-4">
                          <button
                            onClick={() => handleRemoveMember(member.name, member.email)}
                            className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                            title={`Remove ${member.name} from team`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Role Overview Section */}
        <div className="mb-8">
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-black">Role Overview</h3>
          </div>

          <Card className="border-gray-200">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="p-4 text-left text-sm font-medium text-gray-600">Role Name</th>
                      <th className="p-4 text-left text-sm font-medium text-gray-600">Members</th>
                      <th className="p-4 text-left text-sm font-medium text-gray-600">Key Permissions</th>
                      <th className="p-4 text-left text-sm font-medium text-gray-600">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {roles.map((role, index) => (
                      <tr key={index} className="border-b border-gray-100">
                        <td className="p-4">
                          <div className="font-medium text-black">{role.name}</div>
                        </td>
                        <td className="p-4">
                          <Badge variant="secondary" className="bg-gray-100 text-black">
                            {role.members} members
                          </Badge>
                        </td>
                        <td className="p-4">
                          <div className="text-sm text-gray-600">
                            {role.permissions
                              .filter((p) => p.granted)
                              .slice(0, 2)
                              .map((p) => p.name)
                              .join(", ")}
                            {role.permissions.filter((p) => p.granted).length > 2 && "..."}
                          </div>
                        </td>
                        <td className="p-4">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleViewRole(role)}
                            className="border-gray-300 text-black hover:bg-gray-50 bg-transparent"
                          >
                            <Eye className="mr-1 h-3 w-3" />
                            View
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pending Invitations */}
        <div>
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center text-black">
                <Mail className="mr-2 h-5 w-5" />
                Pending Invitations ({pendingInvitations.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingInvitations.map((invitation, index) => (
                  <div key={index} className="flex items-center justify-between rounded-md bg-gray-50 p-4">
                    <div>
                      <div className="font-medium text-black">{invitation.email}</div>
                      <div className="text-sm text-gray-600">
                        {invitation.role} - Invited {invitation.invitedDate}
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-gray-300 text-black hover:bg-gray-100 bg-transparent"
                      >
                        Resend
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-gray-300 text-gray-600 hover:bg-gray-100 bg-transparent"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* View Role Dialog */}
        <Dialog open={isViewRoleDialogOpen} onOpenChange={setIsViewRoleDialogOpen}>
          <DialogContent className="sm:max-w-[600px] bg-white border border-gray-200 shadow-xl">
            <div className="bg-white rounded-lg">
              <DialogHeader className="bg-white">
                <DialogTitle className="text-xl font-bold text-black">
                  {selectedRole?.name} Role Details
                </DialogTitle>
                <DialogDescription className="text-gray-600 mt-2">
                  View all permissions and assigned members for this role.
                </DialogDescription>
              </DialogHeader>
              <div className="py-4 space-y-6 bg-white">
                {/* Permissions Section */}
                <div>
                  <h4 className="text-sm font-semibold text-black mb-3">Permissions</h4>
                  <div className="grid grid-cols-1 gap-2">
                    {selectedRole?.permissions.map((permission, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className={`h-2 w-2 rounded-full ${permission.granted ? 'bg-green-500' : 'bg-gray-300'}`} />
                        <span className={`text-sm ${permission.granted ? 'text-black' : 'text-gray-400'}`}>
                          {permission.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Assigned Members Section */}
                <div>
                  <h4 className="text-sm font-semibold text-black mb-3">
                    Assigned Members ({selectedRole ? getMembersByRole(selectedRole.name).length : 0})
                  </h4>
                  <div className="space-y-3">
                    {selectedRole && getMembersByRole(selectedRole.name).length > 0 ? (
                      getMembersByRole(selectedRole.name).map((member, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <div className="font-medium text-black">{member.name}</div>
                            <div className="text-sm text-gray-600">{member.email}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-black">{member.department}</div>
                            <div className="text-xs text-gray-500">Last login: {member.lastLogin}</div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-6 text-gray-500">
                        <Users className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                        <p className="text-sm">No members assigned to this role yet.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <DialogFooter className="border-t border-gray-100 pt-4 bg-white">
                <Button
                  variant="outline"
                  onClick={() => setIsViewRoleDialogOpen(false)}
                  className="border-gray-300 bg-white hover:bg-gray-50 text-gray-700"
                >
                  Close
                </Button>
              </DialogFooter>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}