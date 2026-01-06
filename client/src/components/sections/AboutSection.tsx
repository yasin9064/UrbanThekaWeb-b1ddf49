export function AboutSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              About Urban Theka Cafe
            </h2>
            <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
              <p>
                Welcome to Urban Theka Cafe, Kishanganj's favorite hangout spot for students, professionals, and families alike. We believe that great food shouldn't break the bank, which is why we've crafted an affordable menu that doesn't compromise on quality or taste.
              </p>
              <p>
                Our cafe is more than just a place to eat—it's a community hub where friendships are forged, ideas are shared, and memories are made. From our signature chai to our delicious biryani, every dish is prepared with care and passion.
              </p>
              <p>
                With prices ranging from just ₹1 to ₹200, we're committed to being accessible to everyone. Whether you're looking for a quick snack, a hearty meal, or just a place to hang out with friends, Urban Theka Cafe is your perfect destination.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="text-center p-4 bg-white rounded-lg shadow-md">
                <p className="text-3xl font-bold text-amber-600">50+</p>
                <p className="text-sm text-gray-600">Menu Items</p>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-md">
                <p className="text-3xl font-bold text-amber-600">₹1-200</p>
                <p className="text-sm text-gray-600">Price Range</p>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-md">
                <p className="text-3xl font-bold text-amber-600">24/7</p>
                <p className="text-sm text-gray-600">Community</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600&h=600&fit=crop"
                alt="Cafe Interior"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-amber-200 rounded-full opacity-50 blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}