import { motion } from 'motion/react';

const menuItems = [
  {
    category: "Coffee",
    items: [
      { name: "Espresso", price: "45.000đ", desc: "Rich and bold single shot" },
      { name: "Americano", price: "50.000đ", desc: "Espresso with hot water" },
      { name: "Latte", price: "60.000đ", desc: "Espresso with steamed milk and light foam" },
      { name: "Cappuccino", price: "60.000đ", desc: "Espresso with equal parts steamed milk and foam" },
      { name: "Caramel Macchiato", price: "65.000đ", desc: "Vanilla syrup, steamed milk, espresso, caramel drizzle" },
    ]
  },
  {
    category: "Tea",
    items: [
      { name: "Earl Grey", price: "55.000đ", desc: "Classic black tea with bergamot" },
      { name: "Jasmine Green Tea", price: "55.000đ", desc: "Light and fragrant green tea" },
      { name: "Peach Tea", price: "60.000đ", desc: "Refreshing black tea with peach slices" },
      { name: "Matcha Latte", price: "65.000đ", desc: "Premium Japanese matcha with steamed milk" },
    ]
  },
  {
    category: "Juice & Others",
    items: [
      { name: "Fresh Orange Juice", price: "55.000đ", desc: "100% freshly squeezed oranges" },
      { name: "Watermelon Juice", price: "55.000đ", desc: "Sweet and hydrating" },
      { name: "Tropical Smoothie", price: "65.000đ", desc: "Mango, pineapple, and banana blend" },
      { name: "Hot Chocolate", price: "60.000đ", desc: "Rich cocoa with steamed milk" },
    ]
  }
];

export default function Menu() {
  return (
    <section id="menu" className="py-24 bg-cafe-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif text-cafe-dark mb-4"
          >
            Our Menu
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "80px" }}
            viewport={{ once: true }}
            className="h-1 bg-cafe-accent mx-auto"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {menuItems.map((section, idx) => (
            <motion.div 
              key={section.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-cafe-light/30"
            >
              <h3 className="text-2xl font-serif text-cafe-dark mb-6 text-center border-b border-cafe-light/50 pb-4">
                {section.category}
              </h3>
              <div className="space-y-6">
                {section.items.map((item) => (
                  <div key={item.name} className="group">
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="text-lg font-medium text-cafe-text group-hover:text-cafe-accent transition-colors">
                        {item.name}
                      </h4>
                      <div className="flex-grow border-b border-dotted border-cafe-light mx-4 relative top-[-6px]"></div>
                      <span className="text-cafe-dark font-semibold">{item.price}</span>
                    </div>
                    <p className="text-sm text-gray-500 font-light">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
