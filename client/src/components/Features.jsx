import React from 'react';
import { ShieldCheck, Clock, CreditCard } from 'lucide-react';

const features = [
  { icon: ShieldCheck, title: 'Secure Booking' },
  { icon: Clock, title: 'Fast Process' },
  { icon: CreditCard, title: 'Flexible Payment' },
];

const Features = () => {
  return (
    <section className="bg-slate-100 py-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">
        {features.map((f, i) => (
          <div key={i}>
            <f.icon className="mx-auto text-sky-600 mb-3" size={28} />
            <h3 className="font-bold">{f.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;