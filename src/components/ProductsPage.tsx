import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { ShoppingCart, Star } from 'lucide-react';

export function ProductsPage() {
  const products = [
    {
      name: 'Facial Roller Set',
      price: '$45',
      rating: 4.8,
      reviews: 124,
      description: 'Premium jade and rose quartz rollers for enhanced circulation and lymphatic drainage.',
      image: 'https://images.unsplash.com/photo-1613803745799-ba6c10aace85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMHByb2R1Y3RzfGVufDF8fHx8MTc2MTUwMjU4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      name: 'Gua Sha Tool',
      price: '$32',
      rating: 4.9,
      reviews: 89,
      description: 'Traditional gua sha tool for facial sculpting and muscle relaxation.',
      image: 'https://images.unsplash.com/photo-1613803745799-ba6c10aace85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMHByb2R1Y3RzfGVufDF8fHx8MTc2MTUwMjU4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      name: 'Face Training Guide',
      price: '$29',
      rating: 5.0,
      reviews: 203,
      description: 'Comprehensive digital guide with video tutorials and exercise plans.',
      image: 'https://images.unsplash.com/photo-1613803745799-ba6c10aace85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMHByb2R1Y3RzfGVufDF8fHx8MTc2MTUwMjU4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      name: 'Resistance Bands',
      price: '$38',
      rating: 4.7,
      reviews: 156,
      description: 'Specialized facial resistance bands for advanced muscle training.',
      image: 'https://images.unsplash.com/photo-1613803745799-ba6c10aace85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMHByb2R1Y3RzfGVufDF8fHx8MTc2MTUwMjU4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      name: 'Serum Collection',
      price: '$68',
      rating: 4.9,
      reviews: 178,
      description: 'Curated set of serums to complement your facial training routine.',
      image: 'https://images.unsplash.com/photo-1613803745799-ba6c10aace85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMHByb2R1Y3RzfGVufDF8fHx8MTc2MTUwMjU4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      name: 'Complete Starter Kit',
      price: '$125',
      rating: 5.0,
      reviews: 267,
      description: 'Everything you need to begin your facial training journey.',
      image: 'https://images.unsplash.com/photo-1613803745799-ba6c10aace85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMHByb2R1Y3RzfGVufDF8fHx8MTc2MTUwMjU4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
  ];

  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl text-[#302D2D] mb-4">Our Products</h1>
          <p className="text-[#302D2D]/70 max-w-2xl mx-auto">
            Premium facial training tools and products to enhance your at-home practice
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="backdrop-blur-lg bg-white/20 border border-white/30 rounded-3xl overflow-hidden hover:shadow-xl transition-all"
              style={{
                boxShadow: '0 8px 32px 0 rgba(195, 65, 110, 0.1)',
              }}
            >
              <div className="relative h-64 overflow-hidden">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 backdrop-blur-lg bg-white/30 border border-white/40 rounded-full px-3 py-1 flex items-center gap-1">
                  <Star className="w-4 h-4 text-[#C3416E] fill-[#C3416E]" />
                  <span className="text-[#302D2D]">{product.rating}</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-[#302D2D] mb-2">{product.name}</h3>
                <p className="text-[#302D2D]/70 text-sm mb-4">{product.description}</p>
                
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating)
                            ? 'text-[#C3416E] fill-[#C3416E]'
                            : 'text-[#C4D2C6]'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[#302D2D]/60 text-sm">({product.reviews} reviews)</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#C3416E]">{product.price}</span>
                  <Button
                    className="bg-[#C3416E] hover:bg-[#C3416E]/90 text-white"
                    size="sm"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Banner */}
        <div 
          className="mt-16 backdrop-blur-lg bg-gradient-to-br from-[#C3416E]/20 to-[#C4D2C6]/20 border border-white/30 rounded-3xl p-8 md:p-12 text-center"
          style={{
            boxShadow: '0 8px 32px 0 rgba(195, 65, 110, 0.15)',
          }}
        >
          <h2 className="text-[#302D2D] mb-4">Free Shipping on Orders Over $75</h2>
          <p className="text-[#302D2D]/80 mb-6">
            Get your facial training products delivered to your door with complimentary shipping
          </p>
          <Button className="bg-[#C3416E] hover:bg-[#C3416E]/90 text-white">
            Shop Now
          </Button>
        </div>
      </div>
    </div>
  );
}
