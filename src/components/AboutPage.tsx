import { ImageWithFallback } from './figma/ImageWithFallback';
import { Award, Heart, Star, TrendingUp } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl text-[#302D2D] mb-4">About Us</h1>
          <p className="text-[#302D2D]/70 max-w-2xl mx-auto">
            Pioneering natural facial rejuvenation through science-backed training methods
          </p>
        </div>

        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-12 mb-20 items-center">
          <div 
            className="backdrop-blur-lg bg-white/20 border border-white/30 rounded-3xl p-4 overflow-hidden"
            style={{
              boxShadow: '0 8px 32px 0 rgba(195, 65, 110, 0.15)',
            }}
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1664213936639-0048e29a226d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWNlJTIweW9nYSUyMGV4ZXJjaXNlfGVufDF8fHx8MTc2MTU4NTQ1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Facial yoga exercise"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>

          <div className="space-y-6">
            <h2 className="text-[#302D2D]">Our Story</h2>
            <p className="text-[#302D2D]/80">
              Founded in 2015, Facial Training was born from a simple belief: everyone deserves 
              to look and feel their best, naturally. Our founder, inspired by ancient facial 
              exercise techniques and modern anatomy, developed a unique approach to facial wellness.
            </p>
            <p className="text-[#302D2D]/80">
              Today, we're proud to have helped thousands of clients achieve their facial goals 
              through our personalized training programs, expert guidance, and proven techniques.
            </p>
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {[
            {
              icon: <Heart className="w-8 h-8 text-[#C3416E]" />,
              title: 'Passion',
              description: 'Dedicated to helping you achieve natural beauty',
            },
            {
              icon: <Award className="w-8 h-8 text-[#C3416E]" />,
              title: 'Excellence',
              description: 'Certified professionals with proven expertise',
            },
            {
              icon: <Star className="w-8 h-8 text-[#C3416E]" />,
              title: 'Innovation',
              description: 'Cutting-edge techniques backed by research',
            },
            {
              icon: <TrendingUp className="w-8 h-8 text-[#C3416E]" />,
              title: 'Results',
              description: 'Measurable improvements in weeks',
            },
          ].map((value, index) => (
            <div
              key={index}
              className="backdrop-blur-lg bg-white/20 border border-white/30 rounded-2xl p-6 text-center"
              style={{
                boxShadow: '0 8px 32px 0 rgba(195, 65, 110, 0.1)',
              }}
            >
              <div className="flex justify-center mb-4">{value.icon}</div>
              <h3 className="text-[#302D2D] mb-2">{value.title}</h3>
              <p className="text-[#302D2D]/70 text-sm">{value.description}</p>
            </div>
          ))}
        </div>

        {/* Team Section */}
        <div 
          className="backdrop-blur-lg bg-white/20 border border-white/30 rounded-3xl p-8 md:p-12"
          style={{
            boxShadow: '0 8px 32px 0 rgba(195, 65, 110, 0.15)',
          }}
        >
          <h2 className="text-[#302D2D] text-center mb-8">Our Expert Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Dr. Sarah Mitchell',
                role: 'Founder & Head Trainer',
                specialty: 'Facial Anatomy Specialist',
              },
              {
                name: 'Emma Rodriguez',
                role: 'Senior Facial Coach',
                specialty: 'Anti-Aging Expert',
              },
              {
                name: 'Michael Chen',
                role: 'Wellness Consultant',
                specialty: 'Holistic Beauty Specialist',
              },
            ].map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#C3416E] to-[#C4D2C6] mx-auto mb-4"></div>
                <h4 className="text-[#302D2D] mb-1">{member.name}</h4>
                <p className="text-[#C3416E] text-sm mb-1">{member.role}</p>
                <p className="text-[#302D2D]/60 text-sm">{member.specialty}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
