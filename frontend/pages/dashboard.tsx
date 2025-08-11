import { useEffect, useState } from 'react';

export default function Dashboard() {
  const [bookings, setBookings] = useState([]);
  useEffect(() => {
    fetch('/api/bookings').then(res => res.json()).then(setBookings);
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Bookings</h1>
      <table className="table-auto w-full">
        <thead>
          <tr>
            <th>Guest</th><th>Pickup</th><th>Drop</th><th>Status</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map(b => (
            <tr key={b.id}>
              <td>{b.guest_name}</td>
              <td>{b.pickup_location}</td>
              <td>{b.drop_location}</td>
              <td>{b.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}