import React, { useState } from 'react';
import { Star, MapPin, Phone, Clock, Mail, ChefHat, Utensils, Award } from 'lucide-react';
import Navigation from './Navigation';
import { menuItems, reviews, restaurantInfo } from '../mock';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useToast } from '../hooks/use-toast';
import { Toaster } from './ui/sonner';
import { toast } from 'sonner';

const Home = () => {
  const [reservationForm, setReservationForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    message: ''
  });

  const handleReservationChange = (e) => {
    setReservationForm({
      ...reservationForm,
      [e.target.name]: e.target.value
    });
  };

  const handleReservationSubmit = (e) => {
    e.preventDefault();
    toast.success('Reservation request submitted! We\'ll contact you shortly to confirm.');
    setReservationForm({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      guests: '2',
      message: ''
    });
  };

  const groupedMenuItems = menuItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="min-h-screen">
      <Navigation />
      <Toaster position="top-center" />

      {/* Hero Section */}
      <section id="home" className="relative pt-20 bg-gradient-to-br from-[#ECEC75] to-[#e6e67c] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full">
                <Award size={20} className="text-gray-900" />
                <span className="text-sm font-medium text-gray-900">
                  {restaurantInfo.rating} ⭐ ({restaurantInfo.reviewCount} reviews)
                </span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight" 
                  style={{ fontFamily: "'Crimson Text', serif" }}>
                {restaurantInfo.tagline}
              </h1>
              
              <p className="text-xl text-gray-700 leading-relaxed">
                Experience elevated New American cuisine in an elegant, sophisticated atmosphere. 
                Located within the Sheraton Fairplex, we serve farm-fresh dishes crafted with passion.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={() => document.getElementById('reservations').scrollIntoView({ behavior: 'smooth' })}
                  className="btn-primary text-lg px-8 py-6"
                >
                  Reserve a Table
                </Button>
                <Button 
                  onClick={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })}
                  variant="outline"
                  className="btn-secondary text-lg px-8 py-6"
                >
                  View Menu
                </Button>
              </div>
            </div>
            
            <div className="relative hidden lg:block">
              <div className="aspect-square bg-white/40 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
                <div className="w-full h-full bg-gray-900 rounded-2xl flex items-center justify-center">
                  <ChefHat size={120} className="text-[#ECEC75]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900" 
                style={{ fontFamily: "'Crimson Text', serif" }}>
              About McKinley's Grille
            </h2>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              {restaurantInfo.description}
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 pt-8">
              <Card className="bg-[#e6e67c]/30 border-none shadow-md hover:shadow-lg transition-shadow duration-300">
                <CardContent className="pt-6 text-center space-y-4">
                  <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mx-auto">
                    <ChefHat size={32} className="text-[#ECEC75]" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{restaurantInfo.cuisine}</h3>
                  <p className="text-gray-700">Fresh, locally-sourced ingredients</p>
                </CardContent>
              </Card>
              
              <Card className="bg-[#e6e67c]/30 border-none shadow-md hover:shadow-lg transition-shadow duration-300">
                <CardContent className="pt-6 text-center space-y-4">
                  <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mx-auto">
                    <Utensils size={32} className="text-[#ECEC75]" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">Fine Dining</h3>
                  <p className="text-gray-700">Sophisticated, elegant atmosphere</p>
                </CardContent>
              </Card>
              
              <Card className="bg-[#e6e67c]/30 border-none shadow-md hover:shadow-lg transition-shadow duration-300">
                <CardContent className="pt-6 text-center space-y-4">
                  <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mx-auto">
                    <Award size={32} className="text-[#ECEC75]" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">Top Rated</h3>
                  <p className="text-gray-700">{restaurantInfo.rating}⭐ from {restaurantInfo.reviewCount} reviews</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 bg-gradient-to-br from-[#ECEC75] to-[#e6e67c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900" 
                style={{ fontFamily: "'Crimson Text', serif" }}>
              Our Menu
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Savor our carefully curated selection of farm-fresh dishes
            </p>
          </div>

          {Object.entries(groupedMenuItems).map(([category, items]) => (
            <div key={category} className="mb-16">
              <h3 className="text-3xl font-bold text-gray-900 mb-8" 
                  style={{ fontFamily: "'Crimson Text', serif" }}>
                {category}
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                {items.map((item) => (
                  <Card key={item.id} className="bg-white/90 backdrop-blur-sm border-none shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-xl font-semibold text-gray-900">{item.name}</h4>
                        <span className="text-xl font-bold text-gray-900">{item.price}</span>
                      </div>
                      <p className="text-gray-700">{item.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900" 
                style={{ fontFamily: "'Crimson Text', serif" }}>
              What Our Guests Say
            </h2>
            <p className="text-lg text-gray-700">
              Real experiences from our valued diners
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.map((review) => (
              <Card key={review.id} className="bg-[#e6e67c]/20 border-none shadow-md hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="#f59e0b" className="text-yellow-500" />
                    ))}
                  </div>
                  <p className="text-gray-700 italic">"{review.comment}"</p>
                  <div>
                    <p className="font-semibold text-gray-900">{review.name}</p>
                    <p className="text-sm text-gray-600">{review.date}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Reservations Section */}
      <section id="reservations" className="py-24 bg-gradient-to-br from-[#ECEC75] to-[#e6e67c]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900" 
                style={{ fontFamily: "'Crimson Text', serif" }}>
              Reserve Your Table
            </h2>
            <p className="text-lg text-gray-700">
              Book your fine dining experience today
            </p>
          </div>

          <Card className="bg-white/95 backdrop-blur-sm border-none shadow-xl">
            <CardContent className="p-8">
              <form onSubmit={handleReservationSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-900">Full Name *</label>
                    <Input
                      type="text"
                      name="name"
                      value={reservationForm.name}
                      onChange={handleReservationChange}
                      required
                      className="border-gray-300"
                      placeholder="John Doe"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-900">Email *</label>
                    <Input
                      type="email"
                      name="email"
                      value={reservationForm.email}
                      onChange={handleReservationChange}
                      required
                      className="border-gray-300"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-900">Phone *</label>
                    <Input
                      type="tel"
                      name="phone"
                      value={reservationForm.phone}
                      onChange={handleReservationChange}
                      required
                      className="border-gray-300"
                      placeholder="(909) 123-4567"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-900">Number of Guests *</label>
                    <Input
                      type="number"
                      name="guests"
                      value={reservationForm.guests}
                      onChange={handleReservationChange}
                      required
                      min="1"
                      max="20"
                      className="border-gray-300"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-900">Date *</label>
                    <Input
                      type="date"
                      name="date"
                      value={reservationForm.date}
                      onChange={handleReservationChange}
                      required
                      className="border-gray-300"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-900">Time *</label>
                    <Input
                      type="time"
                      name="time"
                      value={reservationForm.time}
                      onChange={handleReservationChange}
                      required
                      className="border-gray-300"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-900">Special Requests</label>
                  <Textarea
                    name="message"
                    value={reservationForm.message}
                    onChange={handleReservationChange}
                    className="border-gray-300 min-h-[100px]"
                    placeholder="Any dietary restrictions or special occasions?"
                  />
                </div>

                <Button type="submit" className="btn-primary w-full text-lg py-6">
                  Submit Reservation Request
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900" 
                style={{ fontFamily: "'Crimson Text', serif" }}>
              Visit Us
            </h2>
            <p className="text-lg text-gray-700">
              We're located inside {restaurantInfo.hotel}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <Card className="bg-[#e6e67c]/20 border-none shadow-md">
                <CardContent className="p-6 space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin size={24} className="text-[#ECEC75]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Address</h3>
                      <p className="text-gray-700">{restaurantInfo.address}</p>
                      <p className="text-gray-600 text-sm mt-1">Inside {restaurantInfo.hotel}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone size={24} className="text-[#ECEC75]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Phone</h3>
                      <p className="text-gray-700">{restaurantInfo.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock size={24} className="text-[#ECEC75]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Hours</h3>
                      <div className="text-gray-700 space-y-1">
                        <p>Monday - Thursday: 6:00 AM - 10:00 PM</p>
                        <p>Friday - Saturday: 6:00 AM - 11:00 PM</p>
                        <p>Sunday: 7:00 AM - 10:00 PM</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="h-96 lg:h-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.5842841858837!2d-117.75399!3d34.055556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c32e1e7c7f7b7b%3A0x1c7b7c7b7c7b7c7b!2s601%20W%20McKinley%20Ave%2C%20Pomona%2C%20CA%2091768!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="shadow-md"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Crimson Text', serif" }}>
                {restaurantInfo.name}
              </h3>
              <p className="text-gray-400">
                Fine dining at {restaurantInfo.hotel}
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <button onClick={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })} 
                        className="block text-gray-400 hover:text-[#ECEC75] transition-colors duration-200">
                  Menu
                </button>
                <button onClick={() => document.getElementById('reservations').scrollIntoView({ behavior: 'smooth' })} 
                        className="block text-gray-400 hover:text-[#ECEC75] transition-colors duration-200">
                  Reservations
                </button>
                <button onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })} 
                        className="block text-gray-400 hover:text-[#ECEC75] transition-colors duration-200">
                  Contact
                </button>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-gray-400">
                <p>{restaurantInfo.phone}</p>
                <p className="text-sm">{restaurantInfo.address}</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 McKinley's Grille. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;