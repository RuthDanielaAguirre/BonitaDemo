import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { UserPlus, Mail, Lock, User, Phone } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface SignUpPageProps {
  onNavigate: (page: string) => void;
}

export function SignUpPage({ onNavigate }: SignUpPageProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
    newsletter: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (!formData.agreeTerms) {
      toast.error('Please agree to the terms and conditions');
      return;
    }

    toast.success('Account created successfully! Welcome to Facial Training.');
    onNavigate('home');
  };

  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-12 px-4 flex items-center justify-center">
      <div className="max-w-2xl w-full">
        <div 
          className="backdrop-blur-lg bg-white/20 border border-white/30 rounded-3xl p-8 md:p-10"
          style={{
            boxShadow: '0 8px 32px 0 rgba(195, 65, 110, 0.15)',
          }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#C3416E] to-[#C4D2C6] flex items-center justify-center mx-auto mb-4">
              <UserPlus className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-[#302D2D] mb-2">Create Your Account</h2>
            <p className="text-[#302D2D]/70">Join us and start your facial training journey</p>
          </div>

          {/* Sign Up Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="firstName" className="text-[#302D2D]">First Name</Label>
                <div className="relative mt-2">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#302D2D]/50" />
                  <Input
                    id="firstName"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="pl-10 backdrop-blur-lg bg-white/30 border-white/40"
                    placeholder="John"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="lastName" className="text-[#302D2D]">Last Name</Label>
                <div className="relative mt-2">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#302D2D]/50" />
                  <Input
                    id="lastName"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="pl-10 backdrop-blur-lg bg-white/30 border-white/40"
                    placeholder="Doe"
                  />
                </div>
              </div>
            </div>

            <div>
              <Label htmlFor="email" className="text-[#302D2D]">Email Address</Label>
              <div className="relative mt-2">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#302D2D]/50" />
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="pl-10 backdrop-blur-lg bg-white/30 border-white/40"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="phone" className="text-[#302D2D]">Phone Number</Label>
              <div className="relative mt-2">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#302D2D]/50" />
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="pl-10 backdrop-blur-lg bg-white/30 border-white/40"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="password" className="text-[#302D2D]">Password</Label>
                <div className="relative mt-2">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#302D2D]/50" />
                  <Input
                    id="password"
                    type="password"
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="pl-10 backdrop-blur-lg bg-white/30 border-white/40"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="confirmPassword" className="text-[#302D2D]">Confirm Password</Label>
                <div className="relative mt-2">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#302D2D]/50" />
                  <Input
                    id="confirmPassword"
                    type="password"
                    required
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="pl-10 backdrop-blur-lg bg-white/30 border-white/40"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <Checkbox
                  id="terms"
                  checked={formData.agreeTerms}
                  onCheckedChange={(checked) => 
                    setFormData({ ...formData, agreeTerms: checked as boolean })
                  }
                />
                <label
                  htmlFor="terms"
                  className="text-sm text-[#302D2D]/70 cursor-pointer"
                >
                  I agree to the{' '}
                  <button type="button" className="text-[#C3416E] hover:underline">
                    Terms of Service
                  </button>{' '}
                  and{' '}
                  <button type="button" className="text-[#C3416E] hover:underline">
                    Privacy Policy
                  </button>
                </label>
              </div>

              <div className="flex items-start space-x-2">
                <Checkbox
                  id="newsletter"
                  checked={formData.newsletter}
                  onCheckedChange={(checked) => 
                    setFormData({ ...formData, newsletter: checked as boolean })
                  }
                />
                <label
                  htmlFor="newsletter"
                  className="text-sm text-[#302D2D]/70 cursor-pointer"
                >
                  Send me updates, tips, and special offers
                </label>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-[#C3416E] hover:bg-[#C3416E]/90 text-white"
            >
              Create Account
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/30"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 backdrop-blur-lg bg-white/20 text-[#302D2D]/70">
                Already have an account?
              </span>
            </div>
          </div>

          {/* Login Link */}
          <Button
            type="button"
            variant="outline"
            className="w-full border-[#C4D2C6] text-[#302D2D] hover:bg-[#C4D2C6]/20"
            onClick={() => onNavigate('login')}
          >
            Log In Instead
          </Button>
        </div>
      </div>
    </div>
  );
}
