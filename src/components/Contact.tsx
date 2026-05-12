import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-cafe-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif text-cafe-dark mb-4"
          >
            Visit Us
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "80px" }}
            viewport={{ once: true }}
            className="h-1 bg-cafe-accent mx-auto"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-cafe-light/30">
              <h3 className="text-2xl font-serif text-cafe-dark mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-cafe-light/30 rounded-full text-cafe-dark">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-medium text-cafe-text">Address</h4>
                    <p className="text-gray-500 mt-1">123 Nguyen Van Linh Street<br/>District 7, Ho Chi Minh City</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-cafe-light/30 rounded-full text-cafe-dark">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-medium text-cafe-text">Phone</h4>
                    <p className="text-gray-500 mt-1">+84 123 456 789</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-cafe-light/30 rounded-full text-cafe-dark">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-medium text-cafe-text">Email</h4>
                    <p className="text-gray-500 mt-1">hello@tiemcafethangbay.com</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-cafe-light/50">
                <h4 className="font-medium text-cafe-text mb-4">Follow Us</h4>
                <div className="flex gap-4">
                  <a href="#" className="p-3 bg-cafe-light/30 rounded-full text-cafe-dark hover:bg-cafe-accent hover:text-white transition-colors">
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a href="#" className="p-3 bg-cafe-light/30 rounded-full text-cafe-dark hover:bg-cafe-accent hover:text-white transition-colors">
                    <Facebook className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="h-full min-h-[400px] rounded-3xl overflow-hidden border border-cafe-light/30 shadow-sm"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.669658423711!2d106.70248631533424!3d10.75992006243958!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f71101908fb%3A0x8670150d99b92138!2sNguyen%20Van%20Linh%2C%20District%207%2C%20Ho%20Chi%20Minh%20City!5e0!3m2!1sen!2s!4v1625000000000!5m2!1sen!2s" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy"
              title="Google Maps"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
