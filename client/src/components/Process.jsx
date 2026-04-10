import React from 'react';

const steps = [
  { title: 'Choose Package', desc: 'Browse available packages easily' },
  { title: 'Contact Us', desc: 'Speak with our travel experts' },
  { title: 'Book & Travel', desc: 'Secure your booking and enjoy' },
];

const Process = () => {
  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-black mb-10">How It Works</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="p-6 rounded-xl border">
              <h3 className="font-bold text-lg mb-2">{step.title}</h3>
              <p className="text-sm text-slate-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;