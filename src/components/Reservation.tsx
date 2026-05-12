import { motion } from 'motion/react';
import { Calendar, Clock, Users } from 'lucide-react';

export default function Reservation() {
  return (
    <section id="reservation" className="py-24 bg-cafe-light/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <div className="relative rounded-t-full overflow-hidden aspect-[4/5] shadow-xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1975&auto=format&fit=crop" 
                alt="Cafe table" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-cafe-dark mb-4">Book a Table</h2>
            <p className="text-gray-600 mb-8 font-light">
              Reserve your spot at Tiệm Cafe Tháng Bảy. Whether it's a quiet morning coffee or a weekend gathering, we've got a table for you.
            </p>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-cafe-text mb-2">Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl border border-cafe-light focus:outline-none focus:ring-2 focus:ring-cafe-accent bg-white"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-cafe-text mb-2">Phone</label>
                  <input 
                    type="tel" 
                    className="w-full px-4 py-3 rounded-xl border border-cafe-light focus:outline-none focus:ring-2 focus:ring-cafe-accent bg-white"
                    placeholder="Your phone number"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-cafe-text mb-2">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <input 
                      type="date" 
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-cafe-light focus:outline-none focus:ring-2 focus:ring-cafe-accent bg-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-cafe-text mb-2">Time</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <input 
                      type="time" 
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-cafe-light focus:outline-none focus:ring-2 focus:ring-cafe-accent bg-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-cafe-text mb-2">Guests</label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <select className="w-full pl-10 pr-4 py-3 rounded-xl border border-cafe-light focus:outline-none focus:ring-2 focus:ring-cafe-accent bg-white appearance-none">
                      {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                        <option key={num} value={num}>{num} Person{num > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-cafe-text mb-2">Special Requests</label>
                <textarea 
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-cafe-light focus:outline-none focus:ring-2 focus:ring-cafe-accent bg-white resize-none"
                  placeholder="Any special requests?"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-cafe-dark text-white rounded-xl font-medium hover:bg-cafe-accent transition-colors shadow-lg shadow-cafe-dark/20"
              >
                Confirm Reservation
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
