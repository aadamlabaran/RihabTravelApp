import React from 'react';
import { Plane, Globe, Building, Users } from 'lucide-react';

const categories = [
  { icon: Plane, title: 'Umrah Packages' },
  { icon: Globe, title: 'International Trips' },
  { icon: Building, title: 'Hotel Booking' },
  { icon: Users, title: 'Group Tours' },
];

const Categories = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-2 md:grid-cols-4 gap-6">
      {categories.map((cat, i) => (
        <div key={i} className="bg-white p-6 rounded-2xl shadow hover:shadow-lg text-center">
          <cat.icon className="mx-auto mb-3 text-sky-600" size={28} />
          <h3 className="font-bold">{cat.title}</h3>
        </div>
      ))}
    </section>
  );
};

export default Categories;