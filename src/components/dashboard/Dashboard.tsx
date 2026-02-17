"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Calendar, 
  Clock, 
  Home, 
  User, 
  Sparkles, 
  TrendingUp,
  CalendarDays,
  Settings,
  LogOut,
  ChevronRight,
  MoreVertical,
  RefreshCcw,
  XCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BookingModal } from "@/components/booking/BookingModal";
import { useToast } from "@/hooks/use-toast";

// Mock bookings data
const mockBookings = [
  {
    id: "1",
    serviceType: "DEEP_CLEAN",
    date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    timeSlot: "11:00 AM - 1:00 PM",
    roomCount: 3,
    status: "CONFIRMED",
    totalPrice: 149,
    address: "123 Main St, Apt 4B",
  },
  {
    id: "2",
    serviceType: "BASIC_RESET",
    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    timeSlot: "9:00 AM - 11:00 AM",
    roomCount: 2,
    status: "PENDING",
    totalPrice: 158,
    address: "123 Main St, Apt 4B",
  },
  {
    id: "3",
    serviceType: "FULL_GLOW_UP",
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    timeSlot: "1:00 PM - 3:00 PM",
    roomCount: 4,
    status: "COMPLETED",
    totalPrice: 249,
    address: "123 Main St, Apt 4B",
  },
  {
    id: "4",
    serviceType: "BASIC_RESET",
    date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
    timeSlot: "3:00 PM - 5:00 PM",
    roomCount: 2,
    status: "COMPLETED",
    totalPrice: 158,
    address: "456 Oak Ave",
  },
];

const serviceLabels: Record<string, string> = {
  BASIC_RESET: "Basic Reset",
  DEEP_CLEAN: "Deep Clean",
  FULL_GLOW_UP: "Full Glow Up",
  COMMERCIAL: "Commercial/Office",
};

const statusColors: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  CONFIRMED: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400",
  IN_PROGRESS: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400",
  COMPLETED: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  CANCELLED: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

interface DashboardProps {
  user: { name: string; email: string };
  onLogout: () => void;
}

export function Dashboard({ user, onLogout }: DashboardProps) {
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookings, setBookings] = useState(mockBookings);
  const { toast } = useToast();

  const handleReschedule = (bookingId: string) => {
    toast({
      title: "Reschedule",
      description: "Opening date picker... (Demo mode)",
    });
  };

  const handleCancel = (bookingId: string) => {
    setBookings(bookings.map(b => 
      b.id === bookingId ? { ...b, status: "CANCELLED" } : b
    ));
    toast({
      title: "Booking Cancelled",
      description: "Your booking has been cancelled. Refund will be processed in 3-5 business days.",
    });
  };

  const upcomingBookings = bookings.filter(b => 
    b.status === "CONFIRMED" || b.status === "PENDING"
  );
  const pastBookings = bookings.filter(b => 
    b.status === "COMPLETED" || b.status === "CANCELLED"
  );

  const totalSpent = bookings
    .filter(b => b.status === "COMPLETED")
    .reduce((sum, b) => sum + b.totalPrice, 0);

  const nextBooking = upcomingBookings[0];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-teal-400 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">Sparkle Squad</span>
          </div>
          <div className="flex items-center gap-4">
            <Avatar>
              <AvatarImage src="" />
              <AvatarFallback className="bg-gradient-to-br from-sky-400 to-teal-400 text-white">
                {user.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <Button variant="ghost" size="icon" onClick={onLogout}>
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
            <TabsTrigger value="overview" className="gap-2">
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Overview</span>
            </TabsTrigger>
            <TabsTrigger value="book" className="gap-2">
              <Calendar className="w-4 h-4" />
              <span className="hidden sm:inline">Book</span>
            </TabsTrigger>
            <TabsTrigger value="bookings" className="gap-2">
              <CalendarDays className="w-4 h-4" />
              <span className="hidden sm:inline">My Bookings</span>
            </TabsTrigger>
            <TabsTrigger value="profile" className="gap-2">
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">Profile</span>
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-2xl sm:text-3xl font-bold mb-2">
                Hey, {user.name}! 👋
              </h1>
              <p className="text-slate-500">
                Ready for a cleaner space? Let's see what's happening.
              </p>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card className="bg-gradient-to-br from-sky-50 to-teal-50 dark:from-slate-800 dark:to-slate-900 border-0">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <Calendar className="w-5 h-5 text-sky-500" />
                      <span className="text-sm text-slate-500">Upcoming Cleans</span>
                    </div>
                    <p className="text-3xl font-bold">{upcomingBookings.length}</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="bg-gradient-to-br from-violet-50 to-purple-50 dark:from-slate-800 dark:to-slate-900 border-0">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <Clock className="w-5 h-5 text-violet-500" />
                      <span className="text-sm text-slate-500">Total Cleans</span>
                    </div>
                    <p className="text-3xl font-bold">{pastBookings.filter(b => b.status === "COMPLETED").length}</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-slate-800 dark:to-slate-900 border-0">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <TrendingUp className="w-5 h-5 text-emerald-500" />
                      <span className="text-sm text-slate-500">Total Spent</span>
                    </div>
                    <p className="text-3xl font-bold">${totalSpent}</p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Next Booking */}
            {nextBooking && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card className="overflow-hidden border-0 shadow-lg">
                  <CardHeader className="bg-gradient-to-r from-sky-400 to-teal-400 text-white">
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5" />
                      Your Next Clean
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-2">
                        <p className="text-xl font-semibold">
                          {serviceLabels[nextBooking.serviceType]}
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {nextBooking.date.toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {nextBooking.timeSlot}
                          </span>
                          <span className="flex items-center gap-1">
                            <Home className="w-4 h-4" />
                            {nextBooking.roomCount} rooms
                          </span>
                        </div>
                      </div>
                      <Badge className={statusColors[nextBooking.status]}>
                        {nextBooking.status}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card className="border-dashed">
                <CardContent className="p-8 text-center">
                  <Sparkles className="w-12 h-12 mx-auto text-sky-400 mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Need Another Clean?</h3>
                  <p className="text-slate-500 mb-4">
                    Book your next session and keep your space spotless.
                  </p>
                  <Button
                    onClick={() => setShowBookingModal(true)}
                    className="bg-gradient-to-r from-sky-400 to-teal-400"
                  >
                    Book Now
                    <ChevronRight className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Book Tab */}
          <TabsContent value="book">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card>
                <CardContent className="p-8 text-center">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-sky-400 to-teal-400 flex items-center justify-center mb-6">
                    <Calendar className="w-10 h-10 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold mb-2">Book Your Next Clean</h2>
                  <p className="text-slate-500 mb-6 max-w-md mx-auto">
                    Choose your service, pick a time that works for you, and let us handle the rest.
                  </p>
                  <Button
                    size="lg"
                    onClick={() => setShowBookingModal(true)}
                    className="bg-gradient-to-r from-sky-400 to-teal-400"
                  >
                    Start Booking
                    <ChevronRight className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* My Bookings Tab */}
          <TabsContent value="bookings" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="text-2xl font-bold mb-6">Your Bookings</h2>
              
              {/* Upcoming */}
              {upcomingBookings.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-sky-500" />
                    Upcoming
                  </h3>
                  <div className="space-y-3">
                    {upcomingBookings.map((booking, index) => (
                      <motion.div
                        key={booking.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card>
                          <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <p className="font-semibold">{serviceLabels[booking.serviceType]}</p>
                                <Badge className={statusColors[booking.status]}>
                                  {booking.status}
                                </Badge>
                              </div>
                              <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                                <span>{booking.date.toLocaleDateString()}</span>
                                <span>{booking.timeSlot}</span>
                                <span>{booking.roomCount} rooms</span>
                                <span className="font-medium text-slate-700 dark:text-slate-300">
                                  ${booking.totalPrice}
                                </span>
                              </div>
                            </div>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => handleReschedule(booking.id)}>
                                  <RefreshCcw className="w-4 h-4 mr-2" />
                                  Reschedule
                                </DropdownMenuItem>
                                <DropdownMenuItem 
                                  onClick={() => handleCancel(booking.id)}
                                  className="text-red-500 focus:text-red-500"
                                >
                                  <XCircle className="w-4 h-4 mr-2" />
                                  Cancel Booking
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Past */}
              {pastBookings.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-slate-400" />
                    History
                  </h3>
                  <div className="space-y-3">
                    {pastBookings.map((booking, index) => (
                      <motion.div
                        key={booking.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card className="opacity-80">
                          <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <p className="font-semibold">{serviceLabels[booking.serviceType]}</p>
                                <Badge className={statusColors[booking.status]}>
                                  {booking.status}
                                </Badge>
                              </div>
                              <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                                <span>{booking.date.toLocaleDateString()}</span>
                                <span>{booking.timeSlot}</span>
                                <span>{booking.roomCount} rooms</span>
                                <span className="font-medium text-slate-700 dark:text-slate-300">
                                  ${booking.totalPrice}
                                </span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Your Profile
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center gap-4">
                    <Avatar className="w-20 h-20">
                      <AvatarImage src="" />
                      <AvatarFallback className="bg-gradient-to-br from-sky-400 to-teal-400 text-white text-2xl">
                        {user.name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="text-xl font-semibold">{user.name}</h3>
                      <p className="text-slate-500">{user.email}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                      <p className="text-sm text-slate-500 mb-1">Name</p>
                      <p className="font-medium">{user.name}</p>
                    </div>
                    <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                      <p className="text-sm text-slate-500 mb-1">Email</p>
                      <p className="font-medium">{user.email}</p>
                    </div>
                    <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                      <p className="text-sm text-slate-500 mb-1">Phone</p>
                      <p className="font-medium">Not set</p>
                    </div>
                    <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                      <p className="text-sm text-slate-500 mb-1">Default Address</p>
                      <p className="font-medium">Not set</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button variant="outline" className="flex-1 gap-2">
                      <Settings className="w-4 h-4" />
                      Edit Profile
                    </Button>
                    <Button variant="outline" className="gap-2 text-red-500 hover:text-red-600" onClick={onLogout}>
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Booking Modal */}
      <BookingModal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        isLoggedIn={true}
        onLoginClick={() => {}}
      />
    </div>
  );
}
