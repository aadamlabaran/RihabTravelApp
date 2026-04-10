import React, { useState } from 'react';

const rows = ['A', 'B', 'C', 'D', 'E'];
const numbers = [1, 2, 3, 4, 5, 6];

const SeatSelector = ({ selectedSeat, setSelectedSeat }) => {
  const [takenSeats] = useState(['A2', 'B4', 'C1']);

  const autoGenerateSeat = () => {
    const availableSeats = [];

    rows.forEach((row) => {
      numbers.forEach((num) => {
        const seat = `${row}${num}`;
        if (!takenSeats.includes(seat)) {
          availableSeats.push(seat);
        }
      });
    });

    if (availableSeats.length > 0) {
      const randomSeat =
        availableSeats[Math.floor(Math.random() * availableSeats.length)];
      setSelectedSeat(randomSeat);
    }
  };

  return (
    <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-lg font-black text-slate-950">Choose Your Seat</h3>
        <button
          type="button"
          onClick={autoGenerateSeat}
          className="rounded-xl bg-sky-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-sky-500"
        >
          Auto Generate
        </button>
      </div>

      <div className="grid grid-cols-6 gap-3">
        {rows.map((row) =>
          numbers.map((num) => {
            const seat = `${row}${num}`;
            const isTaken = takenSeats.includes(seat);
            const isSelected = selectedSeat === seat;

            return (
              <button
                key={seat}
                type="button"
                disabled={isTaken}
                onClick={() => setSelectedSeat(seat)}
                className={`rounded-xl px-3 py-3 text-sm font-bold transition ${
                  isTaken
                    ? 'cursor-not-allowed bg-slate-200 text-slate-400'
                    : isSelected
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-sky-100'
                }`}
              >
                {seat}
              </button>
            );
          })
        )}
      </div>

      {selectedSeat && (
        <p className="mt-4 text-sm font-semibold text-slate-600">
          Selected Seat: <span className="text-sky-600">{selectedSeat}</span>
        </p>
      )}
    </div>
  );
};

export default SeatSelector;