"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, ArrowRight, ArrowLeft, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  isLoggedIn: boolean;
  onLoginClick: () => void;
}

const services = [
  { id: "BASIC_RESET", name: "Basic Reset", price: 79, icon: "⚡" },
  { id: "DEEP_CLEAN", name: "Deep Clean", price: 149, icon: "✨" },
  { id: "FULL_GLOW_UP", name: "The Full Glow Up", price: 249, icon: "👑" },
  { id: "COMMERCIAL", name: "Commercial/Office", price: 199, icon: "🏢" },
];

const timeSlots = [
  "9:00 AM - 11:00 AM",
  "11:00 AM - 1:00 PM",
  "1:00 PM - 3:00 PM",
  "3:00 PM - 5:00 PM",
];

type Step = 1 | 2 | 3 | 4 | 5;

export function BookingModal({ isOpen, onClose, isLoggedIn, onLoginClick }: BookingModalProps) {
  const [step, setStep] = useState<Step>(1);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [roomCount, setRoomCount] = useState(1);
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [address, setAddress] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const { toast } = useToast();

  const calculatePrice = () => {
    const baseService = services.find((s) => s.id === selectedService);
    if (!baseService) return 0;
    return baseService.price * Math.max(1, roomCount);
  };

  const handleNext = () => {
    if (step < 5) setStep((step + 1) as Step);
  };

  const handleBack = () => {
    if (step > 1) setStep((step - 1) as Step);
  };

  const handleSubmit = async () => {
    if (!isLoggedIn) {
      onLoginClick();
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsComplete(true);
    
    toast({
      title: "Booking Confirmed! 🎉",
      description: "Check your email for confirmation details.",
    });
  };

  const resetModal = () => {
    setStep(1);
    setSelectedService(null);
    setSelectedDate(undefined);
    setSelectedTime(null);
    setRoomCount(1);
    setSpecialInstructions("");
    setAddress("");
    setIsComplete(false);
    onClose();
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return selectedService !== null;
      case 2:
        return selectedDate !== undefined && selectedTime !== null;
      case 3:
        return roomCount > 0;
      case 4:
        return address.length > 0;
      default:
        return true;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={resetModal}
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="relative bg-gradient-to-r from-sky-400 to-teal-400 px-6 py-4">
          <button
            onClick={resetModal}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
          <h3 className="text-xl font-bold text-white">
            {isComplete ? "You're All Set! 🎉" : "Book Your Clean"}
          </h3>
          {!isComplete && (
            <p className="text-white/80 text-sm">Step {step} of 5</p>
          )}
        </div>

        {/* Progress bar */}
        {!isComplete && (
          <div className="h-1 bg-slate-200 dark:bg-slate-700">
            <motion.div
              className="h-full bg-gradient-to-r from-sky-400 to-teal-400"
              initial={{ width: 0 }}
              animate={{ width: `${(step / 5) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        )}

        {/* Content */}
        <div className="p-6 max-h-[60vh] overflow-y-auto">
          <AnimatePresence mode="wait">
            {isComplete ? (
              <motion.div
                key="complete"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-center py-8"
              >
                <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-sky-400 to-teal-400 flex items-center justify-center mb-6">
                  <Check className="w-10 h-10 text-white" />
                </div>
                <h4 className="text-2xl font-bold mb-2">Booking Confirmed!</h4>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  We've sent the details to your email. Get ready to come home to a sparkling clean space! ✨
                </p>
                <Button onClick={resetModal} className="bg-gradient-to-r from-sky-400 to-teal-400">
                  Done
                </Button>
              </motion.div>
            ) : (
              <>
                {/* Step 1: Service Selection */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h4 className="text-lg font-semibold mb-4">Pick Your Vibe</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {services.map((service) => (
                        <Card
                          key={service.id}
                          className={`cursor-pointer transition-all ${
                            selectedService === service.id
                              ? "ring-2 ring-sky-400 bg-sky-50 dark:bg-sky-900/20"
                              : "hover:border-sky-300"
                          }`}
                          onClick={() => setSelectedService(service.id)}
                        >
                          <CardContent className="p-4 flex items-center gap-3">
                            <span className="text-2xl">{service.icon}</span>
                            <div>
                              <p className="font-medium">{service.name}</p>
                              <p className="text-sm text-slate-500">From ${service.price}</p>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Date & Time */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h4 className="text-lg font-semibold mb-4">Lock In The Time</h4>
                    <div className="space-y-6">
                      <div>
                        <Label className="mb-2 block">Select Date</Label>
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={setSelectedDate}
                          disabled={(date) => date < new Date() || date > new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)}
                          className="rounded-lg border"
                        />
                      </div>
                      <div>
                        <Label className="mb-2 block">Select Time Slot</Label>
                        <div className="grid grid-cols-2 gap-2">
                          {timeSlots.map((slot) => (
                            <Button
                              key={slot}
                              variant={selectedTime === slot ? "default" : "outline"}
                              onClick={() => setSelectedTime(slot)}
                              className={selectedTime === slot ? "bg-gradient-to-r from-sky-400 to-teal-400" : ""}
                            >
                              {slot}
                            </Button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Room Count */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h4 className="text-lg font-semibold mb-4">Tell Us About Your Space</h4>
                    <div className="space-y-6">
                      <div>
                        <Label>Number of Rooms</Label>
                        <div className="flex items-center gap-4 mt-2">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => setRoomCount(Math.max(1, roomCount - 1))}
                            disabled={roomCount <= 1}
                          >
                            -
                          </Button>
                          <span className="text-2xl font-bold w-12 text-center">{roomCount}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => setRoomCount(roomCount + 1)}
                          >
                            +
                          </Button>
                        </div>
                      </div>
                      <div>
                        <Label>Special Instructions (Optional)</Label>
                        <Textarea
                          placeholder="Any specific areas to focus on? Pets? Special requests?"
                          value={specialInstructions}
                          onChange={(e) => setSpecialInstructions(e.target.value)}
                          className="mt-2"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Address */}
                {step === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h4 className="text-lg font-semibold mb-4">Where Should We Clean?</h4>
                    <div className="space-y-4">
                      <div>
                        <Label>Street Address</Label>
                        <Input
                          placeholder="123 Main St, Apt 4B"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          className="mt-2"
                        />
                      </div>
                      <p className="text-sm text-slate-500">
                        💡 You can add access instructions in the next step
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Step 5: Review */}
                {step === 5 && (
                  <motion.div
                    key="step5"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h4 className="text-lg font-semibold mb-4">Review Your Booking</h4>
                    <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 space-y-3">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Service:</span>
                        <span className="font-medium">{services.find((s) => s.id === selectedService)?.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Date:</span>
                        <span className="font-medium">{selectedDate?.toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Time:</span>
                        <span className="font-medium">{selectedTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Rooms:</span>
                        <span className="font-medium">{roomCount}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Address:</span>
                        <span className="font-medium text-right max-w-[200px] truncate">{address}</span>
                      </div>
                      <hr className="border-slate-200 dark:border-slate-700" />
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total:</span>
                        <span className="gradient-text">${calculatePrice()}</span>
                      </div>
                    </div>
                    
                    {!isLoggedIn && (
                      <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
                        <p className="text-sm text-amber-700 dark:text-amber-400">
                          🔐 You'll need to sign in to complete your booking
                        </p>
                      </div>
                    )}
                  </motion.div>
                )}
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        {!isComplete && (
          <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800 flex justify-between">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={step === 1}
            >
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back
            </Button>
            {step < 5 ? (
              <Button
                onClick={handleNext}
                disabled={!canProceed()}
                className="bg-gradient-to-r from-sky-400 to-teal-400"
              >
                Next
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="bg-gradient-to-r from-sky-400 to-teal-400"
              >
                {isSubmitting ? (
                  <>
                    <Sparkles className="mr-2 w-4 h-4 animate-spin" />
                    Booking...
                  </>
                ) : (
                  <>
                    Confirm Booking
                    <Sparkles className="ml-2 w-4 h-4" />
                  </>
                )}
              </Button>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
