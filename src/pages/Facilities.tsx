import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Users, Wifi, Car, Utensils, Music, Camera, Flower2, Star, ArrowRight, Check } from 'lucide-react';
import heroBanquet from '@/assets/hero-banquet.jpg';
import luxuryRoom from '@/assets/luxury-room.jpg';
import weddingSetup from '@/assets/wedding-setup.jpg';
import fineDining from '@/assets/fine-dining.jpg';

const Facilities = () => {
  const venues = [
    {
      name: 'Hall 1 - Premium Banquet',
      capacity: '2000 sq ft Fully AC',
      description: 'Our premium air-conditioned hall with elegant décor, perfect for intimate weddings, ring ceremonies, and special celebrations.',
      image: heroBanquet,
      features: ['Fully Air Conditioned', 'Stage & Dance Floor', 'Premium Sound System', 'LED Lighting'],
    },
    {
      name: 'Hall 2 - Grand Banquet',
      capacity: '3200 sq ft Fully AC',
      description: 'Our spacious grand hall ideal for large weddings, receptions, and corporate conferences with all modern amenities.',
      image: weddingSetup,
      features: ['Fully Air Conditioned', 'Large Seating Capacity', 'AV Equipment', 'Flexible Seating'],
    },
    {
      name: 'Lawn - Open Air Venue',
      capacity: '20,000 sq ft Area',
      description: 'Expansive lawn area perfect for grand outdoor weddings, large gatherings, and celebrations under the stars.',
      image: fineDining,
      features: ['Open Air Venue', 'Spacious Area', 'Stage Setup', 'Night Events'],
    },
  ];

  const accommodations = [
    {
      name: 'AC Rooms',
      description: 'Comfortable air-conditioned rooms with modern amenities for a relaxing stay.',
      image: luxuryRoom,
    },
    {
      name: 'Non-AC Rooms',
      description: 'Budget-friendly rooms with all basic amenities for comfortable accommodation.',
      image: luxuryRoom,
    },
    {
      name: '18 Total Rooms',
      description: 'A variety of AC and Non-AC rooms available to accommodate all your guests.',
      image: luxuryRoom,
    },
  ];

  const amenities = [
    { icon: Wifi, name: 'Wi-Fi Available' },
    { icon: Car, name: 'Parking Space' },
    { icon: Utensils, name: 'Catering Services' },
    { icon: Music, name: 'Sound & DJ' },
    { icon: Camera, name: 'CCTV Security' },
    { icon: Flower2, name: 'Decorations' },
    { icon: Users, name: 'Event Coordination' },
    { icon: Star, name: 'Generator Facility' },
  ];

  return (
    <>
      <title>Facilities - Hilsa Heritage Hotel & Banquet Hall | Venues & Amenities</title>
      <meta name="description" content="Explore our world-class facilities at Hilsa Heritage. Multiple AC halls, 20,000 sq ft lawn, 18 rooms, and premium amenities for your perfect celebration in Hilsa, Bihar." />

      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroBanquet})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/80" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <p className="text-accent font-display text-lg tracking-[0.3em] uppercase mb-4 animate-fade-in opacity-0" style={{ animationDelay: '200ms' }}>
            World-Class
          </p>
          <h1 className="heading-display text-4xl md:text-5xl lg:text-6xl font-bold animate-fade-in-up opacity-0" style={{ animationDelay: '400ms' }}>
            Our Facilities
          </h1>
        </div>
      </section>

      {/* Venues Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="ornament">
              <span className="text-accent font-display tracking-[0.2em] uppercase text-sm">Event Venues</span>
            </div>
            <h2 className="heading-section text-foreground mt-4">
              Magnificent <span className="text-accent">Spaces</span>
            </h2>
            <p className="text-muted-foreground mt-4 text-lg">
              Choose from our collection of stunning venues, each designed to make your event extraordinary.
            </p>
          </div>

          <div className="space-y-16">
            {venues.map((venue, index) => (
              <div
                key={venue.name}
                className={`grid lg:grid-cols-2 gap-12 items-center animate-fade-in-up opacity-0 ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="relative rounded-lg overflow-hidden shadow-elegant">
                    <img
                      src={venue.image}
                      alt={venue.name}
                      className="w-full h-[400px] object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-4 py-2 rounded-full font-display text-sm">
                      <Users className="inline h-4 w-4 mr-2" />
                      {venue.capacity}
                    </div>
                  </div>
                </div>
                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <h3 className="heading-section text-foreground">{venue.name}</h3>
                  <p className="text-elegant text-muted-foreground">{venue.description}</p>
                  <ul className="grid grid-cols-2 gap-4">
                    {venue.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-foreground">
                        <Check className="h-5 w-5 text-accent" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact">
                    <Button variant="gold" className="mt-4">
                      Enquire Now
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section className="py-20 md:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="ornament">
              <span className="text-accent font-display tracking-[0.2em] uppercase text-sm">Premium</span>
            </div>
            <h2 className="heading-section mt-4">
              Amenities & <span className="text-accent">Services</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {amenities.map((amenity, index) => (
              <div
                key={amenity.name}
                className="text-center animate-fade-in-up opacity-0"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-primary-foreground/10 rounded-full flex items-center justify-center">
                  <amenity.icon className="h-8 w-8 text-accent" />
                </div>
                <p className="font-display text-lg">{amenity.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accommodations Section */}
      <section className="py-20 md:py-32 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="ornament">
              <span className="text-accent font-display tracking-[0.2em] uppercase text-sm">Stay With Us</span>
            </div>
            <h2 className="heading-section text-foreground mt-4">
              Luxury <span className="text-accent">Accommodations</span>
            </h2>
            <p className="text-muted-foreground mt-4 text-lg">
              Extend your celebration with a stay in our elegantly appointed rooms and suites.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {accommodations.map((room, index) => (
              <div
                key={room.name}
                className="group bg-background rounded-lg overflow-hidden shadow-card hover:shadow-elegant transition-all duration-300 animate-fade-in-up opacity-0"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    {room.name}
                  </h3>
                  <p className="text-muted-foreground">{room.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="heading-section text-foreground mb-6">
              Ready to Book Your <span className="text-accent">Event</span>?
            </h2>
            <p className="text-muted-foreground text-lg mb-10">
              Our event specialists are here to help you plan the perfect celebration. Contact us for a personalized tour and consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button variant="luxury" size="xl">
                  Schedule a Visit
                </Button>
              </Link>
              <Link to="/gallery">
                <Button variant="outline" size="xl">
                  View Gallery
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Facilities;
