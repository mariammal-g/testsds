"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "../../components/ui/button"
import { Card, CardContent } from "../../components/ui/card"
import { Avatar, AvatarFallback } from "../../components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select"
import { ChevronLeft, ChevronRight, X, Calendar, DollarSign } from "lucide-react"
import NextLink from "next/link"

export default function RenewalCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2024, 7, 15)) // August 15, 2024
  const [view, setView] = useState("month")
  const [filter, setFilter] = useState("all")
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [popoverPosition, setPopoverPosition] = useState({ x: 0, y: 0 })
  const [showPopover, setShowPopover] = useState(false)
  const popoverRef = useRef(null)

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const navigateMonth = (direction: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1))
  }

  const goToToday = () => {
    setCurrentDate(new Date(2024, 7, 15)) // August 15, 2024 (today in this example)
  }

  // Close popover when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target)) {
        setShowPopover(false)
      }
    }

    if (showPopover) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showPopover])

  // Handle event click
  const handleEventClick = (event, clickEvent, dayNumber) => {
    clickEvent.stopPropagation()
    const rect = clickEvent.target.getBoundingClientRect()
    
    // Create enhanced event object with basic details
    const enhancedEvent = {
      ...event,
      date: `${monthNames[currentDate.getMonth()]} ${dayNumber}, ${currentDate.getFullYear()}`
    }
    
    setSelectedEvent(enhancedEvent)
    setPopoverPosition({
      x: rect.left + rect.width / 2,
      y: rect.top - 10
    })
    setShowPopover(true)
  }


  // Sample calendar events
  const calendarEvents = {
    15: [
      { title: "MSA-TechCorp renewal due", type: "renewal", value: "$125,000", urgent: true },
      { title: "Review deadline: NDA-StartupXYZ", type: "review", urgent: false },
    ],
    20: [
      { title: "Software License-CloudCo renewal due", type: "renewal", value: "$48,000", urgent: true },
      { title: "Expiry date: Service Agreement ABC", type: "expiry", urgent: false },
    ],
    25: [{ title: "Renewal reminder: BigVendor MSA", type: "reminder", urgent: false }],
  }

  const upcomingEvents = [
    { date: "Aug 15", title: "MSA-TechCorp Renewal", value: "$125,000", type: "renewal" },
    { date: "Aug 20", title: "CloudCo License Renewal", value: "$48,000", type: "renewal" },
    { date: "Aug 25", title: "BigVendor Renewal Reminder", value: "", type: "reminder" },
    { date: "Sep 1", title: "Contract Expiry Date", value: "", type: "expiry" },
    { date: "Sep 10", title: "Legal review deadline", value: "", type: "review" },
  ]

  const getEventIcon = (type: string) => {
    switch (type) {
      case "renewal":
        return "🔴"
      case "expiry":
        return "🟠"
      case "reminder":
        return "🔵"
      case "review":
        return "🟡"
      default:
        return "🟣"
    }
  }

  const renderCalendarGrid = () => {
    const daysInMonth = getDaysInMonth(currentDate)
    const firstDay = getFirstDayOfMonth(currentDate)
    const days = []
    const today = 15 // August 15, 2024

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-24 border border-gray-100"></div>)
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const events = calendarEvents[day] || []
      const isToday = day === today

      days.push(
        <div
          key={day}
          className={`h-24 border border-gray-100 p-1 ${isToday ? "bg-gray-50 border-black" : "bg-white"}`}
        >
          <div className={`text-sm font-medium ${isToday ? "text-black" : "text-gray-900"}`}>{day}</div>
          <div className="mt-1 space-y-1">
            {events.slice(0, 2).map((event, index) => (
              <div
                key={index}
                onClick={(e) => handleEventClick(event, e, day)}
                className={`text-xs p-1 rounded truncate cursor-pointer hover:opacity-80 transition-opacity ${
                  event.type === "renewal"
                    ? "bg-red-100 text-red-800 hover:bg-red-200"
                    : event.type === "review"
                      ? "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
                      : event.type === "expiry"
                        ? "bg-orange-100 text-orange-800 hover:bg-orange-200"
                        : event.type === "reminder"
                          ? "bg-blue-100 text-blue-800 hover:bg-blue-200"
                          : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                }`}
              >
                {event.title}
              </div>
            ))}
            {events.length > 2 && <div className="text-xs text-gray-500">+{events.length - 2} more</div>}
          </div>
        </div>,
      )
    }

    return days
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
              <button className="border-b-2 border-black pb-4 pt-4 text-sm font-medium text-black">Calendar</button>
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
          {/* Calendar Header */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-black mb-4">Contract Renewals Calendar</h2>

            {/* Calendar Controls */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" onClick={() => navigateMonth(-1)} className="border-gray-300">
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <h3 className="text-lg font-semibold text-black min-w-[200px] text-center">
                    {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                  </h3>
                  <Button variant="outline" size="sm" onClick={() => navigateMonth(1)} className="border-gray-300">
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
                <Button variant="outline" size="sm" onClick={goToToday} className="border-gray-300 bg-transparent">
                  Today
                </Button>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Button
                    variant={view === "month" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setView("month")}
                    className={view === "month" ? "bg-black text-white" : "border-gray-300"}
                  >
                    Month
                  </Button>
                  <Button
                    variant={view === "week" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setView("week")}
                    className={view === "week" ? "bg-black text-white" : "border-gray-300"}
                  >
                    Week
                  </Button>
                </div>

                <Select value={filter} onValueChange={setFilter}>
                  <SelectTrigger className="w-[180px] border-gray-300">
                    <SelectValue placeholder="Filter contracts" />
                  </SelectTrigger>
                  <SelectContent className="bg-white">
                    <SelectItem value="all">All Contracts</SelectItem>
                    <SelectItem value="my">My Contracts</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Calendar Grid */}
          <Card className="border-gray-200">
            <CardContent className="p-0">
              {/* Calendar Header Days */}
              <div className="grid grid-cols-7 border-b border-gray-200">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                  <div
                    key={day}
                    className="p-3 text-center text-sm font-medium text-gray-600 border-r border-gray-100 last:border-r-0"
                  >
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Days Grid */}
              <div className="grid grid-cols-7">{renderCalendarGrid()}</div>
            </CardContent>
          </Card>
        </main>

        {/* Right Sidebar */}
        <aside className="w-80 border-l border-gray-200 bg-gray-50 p-6">
          {/* Upcoming Events */}
          <div className="mb-8">
            <h3 className="mb-4 text-sm font-semibold text-black">Next 30 Days</h3>
            <div className="space-y-3">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="rounded-md bg-white p-3 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-xs">{getEventIcon(event.type)}</span>
                        <span className="text-xs font-medium text-gray-600">{event.date}</span>
                      </div>
                      <p className="text-sm text-black font-medium">{event.title}</p>
                      {event.value && <p className="text-sm text-gray-600">{event.value}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Event Legend */}
          <div className="border border-gray-200 rounded-lg bg-white p-4">
            <h3 className="mb-4 text-sm font-semibold text-black">Event Legend</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <span>🔴</span>
                <span className="text-gray-700">Renewal Due</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>🟠</span>
                <span className="text-gray-700">Expiry Date</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>🔵</span>
                <span className="text-gray-700">Renewal Reminder</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>🟡</span>
                <span className="text-gray-700">Review Deadline</span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Google Calendar-style Event Popover */}
      {showPopover && selectedEvent && (
        <div
          ref={popoverRef}
          className="fixed z-50 bg-white border border-gray-200 rounded-lg shadow-lg p-4 min-w-[320px] max-w-[400px]"
          style={{
            left: `${popoverPosition.x - 160}px`,
            top: `${popoverPosition.y - 10}px`,
            transform: 'translateY(-100%)'
          }}
        >
          {/* Popover Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <div className={`w-3 h-3 rounded-full ${
                  selectedEvent.type === "renewal"
                    ? "bg-red-500"
                    : selectedEvent.type === "review"
                      ? "bg-yellow-500"
                      : selectedEvent.type === "expiry"
                        ? "bg-orange-500"
                        : selectedEvent.type === "reminder"
                          ? "bg-blue-500"
                          : "bg-gray-500"
                }`}></div>
                <span className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                  {selectedEvent.type}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-black mb-1 leading-tight">
                {selectedEvent.title}
              </h3>
            </div>
            <button
              onClick={() => setShowPopover(false)}
              className="text-gray-400 hover:text-gray-600 p-1"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Event Details */}
          <div className="space-y-3 text-sm">
            {/* Date */}
            <div className="flex items-center space-x-3">
              <Calendar className="h-4 w-4 text-gray-400" />
              <div className="text-black font-medium">{selectedEvent.date}</div>
            </div>

            {/* Value (if applicable) */}
            {selectedEvent.value && (
              <div className="flex items-center space-x-3">
                <DollarSign className="h-4 w-4 text-gray-400" />
                <div className="text-black font-medium">{selectedEvent.value}</div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-2 mt-4 pt-3 border-t border-gray-100">
            <Button
              variant="outline"
              size="sm"
              className="text-xs border-gray-300 hover:bg-gray-50"
              onClick={() => setShowPopover(false)}
            >
              Close
            </Button>
            <Button
              size="sm"
              className="text-xs bg-black text-white hover:bg-gray-800"
              onClick={() => {
                // Navigate to contract details or edit
                console.log('Navigate to contract:', selectedEvent.title)
                setShowPopover(false)
              }}
            >
              View Contract
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}