import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { Sparkles, Target, Users } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-12 px-4">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 items-center mb-20">
          <div className="space-y-6">
            <div 
              className="inline-block backdrop-blur-lg bg-[#C3416E]/10 border border-white/30 rounded-full px-4 py-2"
              style={{
                boxShadow: '0 4px 16px 0 rgba(195, 65, 110, 0.1)',
              }}
            >
              <span className="text-[#C3416E]">✨ Transform Your Face Naturally</span>
            </div>
            <h1 className="text-4xl md:text-6xl text-[#302D2D]">
              Discover the Art of <span className="text-[#C3416E]">Bonita</span>
            </h1>
            <p className="text-[#302D2D]/80">
              Unlock your natural beauty with scientifically-backed facial exercises. 
              Tone, lift, and rejuvenate your face without invasive procedures.
            </p>
            <div className="flex gap-4">
              <Button
                onClick={() => onNavigate('booking')}
                className="bg-[#C3416E] hover:bg-[#C3416E]/90 text-white"
              >
                Book a Session
              </Button>
              <Button
                onClick={() => onNavigate('services')}
                variant="outline"
                className="border-[#C4D2C6] text-[#302D2D] hover:bg-[#C4D2C6]/20"
              >
                Our Services
              </Button>
            </div>
          </div>

          <div 
            className="relative backdrop-blur-lg bg-white/20 border border-white/30 rounded-3xl p-4 overflow-hidden"
            style={{
              boxShadow: '0 8px 32px 0 rgba(195, 65, 110, 0.15)',
            }}
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1722350766824-f8520e9676ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWNpYWwlMjBtYXNzYWdlJTIwc3BhfGVufDF8fHx8MTc2MTUzNzA5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Facial training session"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {[
            {
              icon: <Sparkles className="w-8 h-8 text-[#C3416E]" />,
              title: 'Natural Results',
              description: 'Achieve youthful, toned facial features through targeted exercises and techniques.',
            },
            {
              icon: <Target className="w-8 h-8 text-[#C3416E]" />,
              title: 'Personalized Plans',
              description: 'Custom training programs tailored to your unique facial structure and goals.',
            },
            {
              icon: <Users className="w-8 h-8 text-[#C3416E]" />,
              title: 'Expert Guidance',
              description: 'Learn from certified facial training specialists with years of experience.',
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="backdrop-blur-lg bg-white/20 border border-white/30 rounded-2xl p-6"
              style={{
                boxShadow: '0 8px 32px 0 rgba(195, 65, 110, 0.1)',
              }}
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-[#302D2D] mb-2">{feature.title}</h3>
              <p className="text-[#302D2D]/70">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div 
          className="backdrop-blur-lg bg-gradient-to-br from-[#C3416E]/20 to-[#C4D2C6]/20 border border-white/30 rounded-3xl p-8 md:p-12 text-center"
          style={{
            boxShadow: '0 8px 32px 0 rgba(195, 65, 110, 0.15)',
          }}
        >
          <h2 className="text-[#302D2D] mb-4">Ready to Start Your Journey?</h2>
          <p className="text-[#302D2D]/80 mb-6 max-w-2xl mx-auto">
            Join thousands of satisfied clients who have transformed their appearance naturally. 
            Book your first session today and experience the difference.
          </p>
          <Button
            onClick={() => onNavigate('booking')}
            className="bg-[#C3416E] hover:bg-[#C3416E]/90 text-white"
          >
            Get Started Now
          </Button>
        </div>
      </div>
    </div>
  );
}
