import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { Lock, Mail } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface LoginPageProps {
  onNavigate: (page: string) => void;
}

export function LoginPage({ onNavigate }: LoginPageProps) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Welcome back! You have successfully logged in.');
    onNavigate('home');
  };

  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-12 px-4 flex items-center justify-center">
      <div className="max-w-md w-full">
        <div 
          className="backdrop-blur-lg bg-white/20 border border-white/30 rounded-3xl p-8 md:p-10"
          style={{
            boxShadow: '0 8px 32px 0 rgba(195, 65, 110, 0.15)',
          }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#C3416E] to-[#C4D2C6] flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-[#302D2D] mb-2">Welcome Back</h2>
            <p className="text-[#302D2D]/70">Log in to your account to continue</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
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

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remember"
                  checked={formData.remember}
                  onCheckedChange={(checked) => 
                    setFormData({ ...formData, remember: checked as boolean })
                  }
                />
                <label
                  htmlFor="remember"
                  className="text-sm text-[#302D2D]/70 cursor-pointer"
                >
                  Remember me
                </label>
              </div>
              <button
                type="button"
                className="text-sm text-[#C3416E] hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <Button
              type="submit"
              className="w-full bg-[#C3416E] hover:bg-[#C3416E]/90 text-white"
            >
              Log In
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/30"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 backdrop-blur-lg bg-white/20 text-[#302D2D]/70">
                Don't have an account?
              </span>
            </div>
          </div>

          {/* Sign Up Link */}
          <Button
            type="button"
            variant="outline"
            className="w-full border-[#C4D2C6] text-[#302D2D] hover:bg-[#C4D2C6]/20"
            onClick={() => onNavigate('signup')}
          >
            Create Account
          </Button>
        </div>
      </div>
    </div>
  );
}
