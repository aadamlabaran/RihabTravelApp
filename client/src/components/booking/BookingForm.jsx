import React from 'react';

const BookingForm = ({ formData, handleChange, handleSubmit, selectedSeat }) => {
  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm"
    >
      <h3 className="mb-5 text-lg font-black text-slate-950">Booking Details</h3>

      <div className="grid gap-4 md:grid-cols-2">
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-sky-500"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-sky-500"
          required
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-sky-500"
          required
        />
        <input
          type="date"
          name="travelDate"
          value={formData.travelDate}
          onChange={handleChange}
          className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-sky-500"
          required
        />
      </div>

      <textarea
        name="specialRequests"
        placeholder="Special Requests"
        value={formData.specialRequests}
        onChange={handleChange}
        rows="4"
        className="mt-4 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-sky-500"
      />

      <div className="mt-4 rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">
        Selected Seat: <span className="text-sky-600">{selectedSeat || 'None selected yet'}</span>
      </div>

      <button
        type="submit"
        className="mt-5 w-full rounded-2xl bg-slate-950 px-5 py-4 text-sm font-bold text-white transition hover:bg-sky-600"
      >
        Confirm Booking
      </button>
    </form>
  );
};

export default BookingForm;