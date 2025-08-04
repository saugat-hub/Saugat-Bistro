import React, { useState, useEffect } from "react";
import axios from "axios";
import LoadingSpinner from "./LoadingSpinner";
import ErrorMessage from "./ErrorMessage";
import SuccessMessage from "./SuccessMessage";

// API URL for backend connection
const API_URL = 'http://localhost:5005';

export default function ReservationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: 1,
    request: "",
    table_id: "",
  });

  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [availableTables, setAvailableTables] = useState([]);

  // Fetch tables from the backend
  useEffect(() => {
    const fetchTables = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/tables`);
        if (response.data && response.data.tables) {
          setTables(response.data.tables);
        }
      } catch (err) {
        console.error("Error fetching tables:", err);
      }
    };

    fetchTables();
  }, []);

  // Filter available tables based on capacity
  useEffect(() => {
    if (tables.length > 0 && formData.guests > 0) {
      const filtered = tables.filter(
        (table) => table.status === 'available' && table.capacity >= formData.guests
      );
      setAvailableTables(filtered);
      
      // Auto-select the first available table if any
      if (filtered.length > 0 && !formData.table_id) {
        setFormData(prev => ({
          ...prev,
          table_id: filtered[0].id
        }));
      }
    }
  }, [tables, formData.guests]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      // Create reservation data
      const reservationData = {
        user_id: 1, 
        table_id: parseInt(formData.table_id),
        date: formData.date,
        time: formData.time,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        guests: parseInt(formData.guests),
        special_request: formData.request
      };

      const response = await axios.post(`${API_URL}/api/reservations`, reservationData);
      
      if (response.data && response.data.message) {
        setSuccess(true);
        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          date: "",
          time: "",
          guests: 1,
          request: "",
          table_id: "",
        });
      }
    } catch (err) {
      console.error("Error submitting reservation:", err);
      setError(err.response?.data?.message || "Failed to submit reservation. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-12 bg-gray-50">
      <div className="max-w-lg mx-auto bg-white p-6 rounded-2xl shadow-lg space-y-4">
        <h2 className="text-2xl font-bold text-center">Reserve a Table</h2>
        
        {success && (
          <SuccessMessage
            message="Your reservation has been received."
            onDismiss={() => setSuccess(false)}
          />
        )}
        
        {error && (
          <ErrorMessage
            message={error}
            onDismiss={() => setError(null)}
          />
        )}
        
        <form onSubmit={handleSubmit} className="space-y-4">

      <div>
        <label className="block text-sm font-medium">Full Name</label>
        <input
          type="text"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          className="mt-1 w-full border p-2 rounded-md"
        />
      </div>

      <div className="flex gap-4">
        <div className="w-1/2">
          <label className="block text-sm font-medium">Date</label>
          <input
            type="date"
            name="date"
            required
            value={formData.date}
            onChange={handleChange}
            className="mt-1 w-full border p-2 rounded-md"
          />
        </div>
        <div className="w-1/2">
          <label className="block text-sm font-medium">Time</label>
          <input
            type="time"
            name="time"
            required
            value={formData.time}
            onChange={handleChange}
            className="mt-1 w-full border p-2 rounded-md"
          />
        </div>
      </div>

      <div className="flex gap-4">
        <div className="w-1/2">
          <label className="block text-sm font-medium">Email</label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="mt-1 w-full border p-2 rounded-md"
          />
        </div>
        <div className="w-1/2">
          <label className="block text-sm font-medium">Phone</label>
          <input
            type="tel"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            className="mt-1 w-full border p-2 rounded-md"
          />
        </div>
      </div>

      <div className="flex gap-4">
        <div className="w-1/2">
          <label className="block text-sm font-medium">Number of Guests</label>
          <input
            type="number"
            name="guests"
            min="1"
            required
            value={formData.guests}
            onChange={handleChange}
            className="mt-1 w-full border p-2 rounded-md"
          />
        </div>
        <div className="w-1/2">
          <label className="block text-sm font-medium">Select Table</label>
          <select
            name="table_id"
            value={formData.table_id}
            onChange={handleChange}
            required
            className="mt-1 w-full border p-2 rounded-md"
          >
            <option value="">Select a table</option>
            {availableTables.map((table) => (
              <option key={table.id} value={table.id}>
                Table {table.number} (Seats {table.capacity})
              </option>
            ))}
            {availableTables.length === 0 && (
              <option value="" disabled>No tables available for {formData.guests} guests</option>
            )}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium">Special Requests</label>
        <textarea
          name="request"
          value={formData.request}
          onChange={handleChange}
          placeholder="Any allergies or seating preference?"
          className="mt-1 w-full border p-2 rounded-md"
          rows={3}
        />
      </div>

          <button
            type="submit"
            disabled={loading || availableTables.length === 0}
            className={`w-full py-2 rounded-md transition ${
              loading || availableTables.length === 0
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-black text-white hover:bg-gray-800'
            }`}
          >
            {loading ? (
              <div className="flex items-center justify-center">
                <LoadingSpinner size="small" color="gray" />
                <span className="ml-2">Processing...</span>
              </div>
            ) : (
              'Book Reservation'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
