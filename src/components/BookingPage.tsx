import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Calendar } from './ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { CalendarIcon, Clock } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function BookingPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    time: '',
    notes: '',
  });

  const services = [
    'Face Toning & Lifting - $120',
    'Express Refresh - $65',
    'Anti-Aging Program - $180',
    'Relaxation & Glow - $150',
  ];

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Booking request submitted! We\'ll confirm your appointment via email.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      time: '',
      notes: '',
    });
    setSelectedDate(new Date());
  };

  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl text-[#302D2D] mb-4">Book Your Session</h1>
          <p className="text-[#302D2D]/70 max-w-2xl mx-auto">
            Schedule your facial training session with our expert team
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Calendar Section */}
          <div 
            className="backdrop-blur-lg bg-white/20 border border-white/30 rounded-3xl p-8"
            style={{
              boxShadow: '0 8px 32px 0 rgba(195, 65, 110, 0.1)',
            }}
          >
            <div className="flex items-center gap-2 mb-6">
              <CalendarIcon className="w-5 h-5 text-[#C3416E]" />
              <h3 className="text-[#302D2D]">Select a Date</h3>
            </div>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="rounded-2xl"
              disabled={(date) => date < new Date()}
            />

            <div className="mt-8">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-[#C3416E]" />
                <h3 className="text-[#302D2D]">Available Times</h3>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => setFormData({ ...formData, time })}
                    className={`p-2 rounded-lg text-sm transition-all ${
                      formData.time === time
                        ? 'bg-[#C3416E] text-white'
                        : 'backdrop-blur-lg bg-white/30 border border-white/40 text-[#302D2D] hover:bg-white/50'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div 
            className="backdrop-blur-lg bg-white/20 border border-white/30 rounded-3xl p-8"
            style={{
              boxShadow: '0 8px 32px 0 rgba(195, 65, 110, 0.1)',
            }}
          >
            <h3 className="text-[#302D2D] mb-6">Your Information</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-[#302D2D]">Full Name *</Label>
                <Input
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-2 backdrop-blur-lg bg-white/30 border-white/40"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-[#302D2D]">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="mt-2 backdrop-blur-lg bg-white/30 border-white/40"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-[#302D2D]">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="mt-2 backdrop-blur-lg bg-white/30 border-white/40"
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <div>
                <Label htmlFor="service" className="text-[#302D2D]">Select Service *</Label>
                <Select
                  value={formData.service}
                  onValueChange={(value) => setFormData({ ...formData, service: value })}
                >
                  <SelectTrigger className="mt-2 backdrop-blur-lg bg-white/30 border-white/40">
                    <SelectValue placeholder="Choose a service" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((service) => (
                      <SelectItem key={service} value={service}>
                        {service}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="notes" className="text-[#302D2D]">Additional Notes</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="mt-2 backdrop-blur-lg bg-white/30 border-white/40"
                  placeholder="Any special requests or concerns..."
                  rows={4}
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-[#C3416E] hover:bg-[#C3416E]/90 text-white"
              >
                Confirm Booking
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
