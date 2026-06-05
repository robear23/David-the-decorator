import { Star } from "lucide-react";

export default function TrustSection() {
  return (
    <section className="py-16 bg-brand-900 text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted by homeowners across Glasgow</h2>
            <p className="text-brand-100 text-lg mb-8">
              We've built our reputation on reliability, cleanliness, and unmatched attention to detail.
            </p>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex text-accent-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={24} fill="currentColor" />
                ))}
              </div>
              <span className="text-xl font-bold">5.0 / 5 Average Rating</span>
            </div>
            
            <p className="text-sm text-brand-200">Based on 50+ local reviews</p>
          </div>

          <div className="md:w-1/2 grid grid-cols-2 gap-4 w-full">
            <div className="bg-white/10 backdrop-blur-sm border border-white/10 p-6 rounded-2xl">
              <h3 className="text-4xl font-bold text-accent-400 mb-2">15+</h3>
              <p className="text-brand-100 font-medium">Years Experience</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/10 p-6 rounded-2xl">
              <h3 className="text-4xl font-bold text-accent-400 mb-2">100%</h3>
              <p className="text-brand-100 font-medium">Satisfaction Guarantee</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
