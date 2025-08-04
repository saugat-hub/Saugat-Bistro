import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const backendUrl = 'http://localhost:5005';

const AdminTable = ({ token }) => {
  const [tables, setTables] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tableForm, setTableForm] = useState({ number: '', capacity: '' });

  useEffect(() => {
    fetchTables();
    fetchReservations();
  }, []);

  const fetchTables = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/tables`);
      setTables(response.data.tables || []);
    } catch (error) {
      console.error('Error fetching tables:', error);
      toast.error('Failed to load tables');
    }
  };

  const fetchReservations = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/reservations`);
      setReservations(response.data.reservations || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching reservations:', error);
      toast.error('Failed to load reservations');
      setLoading(false);
    }
  };

  const handleTableFormChange = (e) => {
    const { name, value } = e.target;
    setTableForm({
      ...tableForm,
      [name]: value
    });
  };

  const handleAddTable = async (e) => {
    e.preventDefault();
    
    if (!tableForm.number || !tableForm.capacity) {
      toast.error('Table number and capacity are required');
      return;
    }

    try {
      const response = await axios.post(
        `${backendUrl}/api/tables`,
        tableForm,
        {
          headers: {
            'Content-Type': 'application/json',
            'token': token
          }
        }
      );

      if (response.data.message) {
        toast.success('Table added successfully');
        setTableForm({ number: '', capacity: '' });
        fetchTables();
      }
    } catch (error) {
      console.error('Error adding table:', error);
      toast.error(error.response?.data?.message || 'Error adding table');
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const formatTime = (timeString) => {
    return timeString.substring(0, 5); // Format HH:MM
  };

  if (loading) {
    return (
      <div className="p-6 max-w-6xl mx-auto mt-20 text-center">
        <p className="text-lg">Loading...</p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto mt-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Tables Section */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Tables</h2>
          
          {/* Add Table Form */}
          <form onSubmit={handleAddTable} className="mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Table Number
                </label>
                <input
                  type="number"
                  name="number"
                  value={tableForm.number}
                  onChange={handleTableFormChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                  min="1"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Capacity
                </label>
                <input
                  type="number"
                  name="capacity"
                  value={tableForm.capacity}
                  onChange={handleTableFormChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                  min="1"
                />
              </div>
            </div>
            <button
              type="submit"
              className="mt-4 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-md shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-75"
            >
              Add Table
            </button>
          </form>
          
          {/* Tables List */}
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-200 rounded-lg overflow-hidden">
              <thead className="bg-gray-100">
                <tr>
                  <th className="py-3 px-4 text-left">Table Number</th>
                  <th className="py-3 px-4 text-left">Capacity</th>
                  <th className="py-3 px-4 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {tables.length > 0 ? (
                  tables.map((table) => (
                    <tr key={table.id} className="border-t border-gray-200 hover:bg-gray-50">
                      <td className="py-3 px-4">{table.number}</td>
                      <td className="py-3 px-4">{table.capacity}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          table.status === 'available'
                            ? 'bg-green-100 text-green-800'
                            : table.status === 'reserved'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {table.status || 'available'}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="py-4 px-4 text-center text-gray-500">
                      No tables found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
        
        {/* Reservations Section */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Reservations</h2>
          
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-200 rounded-lg overflow-hidden">
              <thead className="bg-gray-100">
                <tr>
                  <th className="py-3 px-4 text-left">User</th>
                  <th className="py-3 px-4 text-left">Table</th>
                  <th className="py-3 px-4 text-left">Date</th>
                  <th className="py-3 px-4 text-left">Time</th>
                </tr>
              </thead>
              <tbody>
                {reservations.length > 0 ? (
                  reservations.map((reservation) => (
                    <tr key={reservation.id} className="border-t border-gray-200 hover:bg-gray-50">
                      <td className="py-3 px-4">{reservation.user_id}</td>
                      <td className="py-3 px-4">{reservation.table_id}</td>
                      <td className="py-3 px-4">{formatDate(reservation.date)}</td>
                      <td className="py-3 px-4">{formatTime(reservation.time)}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="py-4 px-4 text-center text-gray-500">
                      No reservations found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminTable;
