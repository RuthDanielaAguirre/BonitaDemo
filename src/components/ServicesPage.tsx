import { Button } from './ui/button';
import { Check, Smile, Zap, Sun, Moon } from 'lucide-react';

interface ServicesPageProps {
  onNavigate: (page: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const services = [
    {
      icon: <Smile className="w-10 h-10 text-[#C3416E]" />,
      title: 'Face Toning & Lifting',
      description: 'Targeted exercises to tone facial muscles and achieve a natural lift.',
      features: [
        'Jaw definition enhancement',
        'Cheek lifting techniques',
        'Forehead smoothing',
        'Natural face contouring',
      ],
      duration: '60 minutes',
      price: '$120',
    },
    {
      icon: <Zap className="w-10 h-10 text-[#C3416E]" />,
      title: 'Express Refresh',
      description: 'Quick facial training session perfect for busy schedules.',
      features: [
        'Quick muscle activation',
        'Tension release exercises',
        'Circulation boost',
        'Energizing techniques',
      ],
      duration: '30 minutes',
      price: '$65',
    },
    {
      icon: <Sun className="w-10 h-10 text-[#C3416E]" />,
      title: 'Anti-Aging Program',
      description: 'Comprehensive program targeting signs of aging with proven results.',
      features: [
        'Fine line reduction',
        'Skin elasticity improvement',
        'Volume restoration',
        'Overall rejuvenation',
      ],
      duration: '90 minutes',
      price: '$180',
    },
    {
      icon: <Moon className="w-10 h-10 text-[#C3416E]" />,
      title: 'Relaxation & Glow',
      description: 'Gentle techniques for stress relief and radiant complexion.',
      features: [
        'Lymphatic drainage',
        'Stress relief exercises',
        'Facial massage techniques',
        'Glow-boosting methods',
      ],
      duration: '75 minutes',
      price: '$150',
    },
  ];

  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl text-[#302D2D] mb-4">Our Services</h1>
          <p className="text-[#302D2D]/70 max-w-2xl mx-auto">
            Choose from our range of professional facial training services designed to help you 
            achieve your beauty goals naturally
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="backdrop-blur-lg bg-white/20 border border-white/30 rounded-3xl p-8 hover:shadow-xl transition-all"
              style={{
                boxShadow: '0 8px 32px 0 rgba(195, 65, 110, 0.1)',
              }}
            >
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-[#302D2D] mb-2">{service.title}</h3>
              <p className="text-[#302D2D]/70 mb-6">{service.description}</p>
              
              <div className="space-y-3 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-[#C3416E] flex-shrink-0 mt-0.5" />
                    <span className="text-[#302D2D]/80 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-white/30">
                <div>
                  <p className="text-[#302D2D]/60 text-sm">Duration</p>
                  <p className="text-[#302D2D]">{service.duration}</p>
                </div>
                <div className="text-right">
                  <p className="text-[#302D2D]/60 text-sm">From</p>
                  <p className="text-[#C3416E]">{service.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Packages Section */}
        <div 
          className="backdrop-blur-lg bg-gradient-to-br from-[#C3416E]/20 to-[#C4D2C6]/20 border border-white/30 rounded-3xl p-8 md:p-12"
          style={{
            boxShadow: '0 8px 32px 0 rgba(195, 65, 110, 0.15)',
          }}
        >
          <div className="text-center mb-8">
            <h2 className="text-[#302D2D] mb-4">Package Deals</h2>
            <p className="text-[#302D2D]/70">Save more with our membership packages</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { sessions: '5 Sessions', discount: '10% Off', price: '$540' },
              { sessions: '10 Sessions', discount: '20% Off', price: '$960' },
              { sessions: '20 Sessions', discount: '30% Off', price: '$1,680' },
            ].map((pkg, index) => (
              <div
                key={index}
                className="backdrop-blur-lg bg-white/30 border border-white/40 rounded-2xl p-6 text-center"
              >
                <h4 className="text-[#302D2D] mb-2">{pkg.sessions}</h4>
                <div className="inline-block bg-[#C3416E] text-white px-3 py-1 rounded-full text-sm mb-4">
                  {pkg.discount}
                </div>
                <p className="text-[#C3416E] mb-4">{pkg.price}</p>
                <Button
                  onClick={() => onNavigate('booking')}
                  className="w-full bg-[#C3416E] hover:bg-[#C3416E]/90 text-white"
                >
                  Book Now
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
