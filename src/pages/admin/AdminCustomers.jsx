import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';

export default function AdminCustomers() {
  const { api } = useAuth();
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    api.get('/admin/users?role=customer').then(({ data }) => data.success && setCustomers(data.users)).catch(console.error);
  }, [api]);

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-dark-text mb-2">Customers</h1>
      <p className="font-body text-sm text-medium-text mb-6">All registered customers ({customers.length})</p>

      <div className="bg-white rounded-card shadow-card overflow-hidden">
        {customers.length === 0 ? (
          <p className="font-body text-sm text-medium-text text-center py-12">No customers yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full font-body text-sm">
              <thead><tr className="text-left text-medium-text bg-gray-50 border-b">
                <th className="p-4 font-medium">Name</th>
                <th className="p-4 font-medium">Email</th>
                <th className="p-4 font-medium">Phone</th>
                <th className="p-4 font-medium">Joined</th>
              </tr></thead>
              <tbody>
                {customers.map((c) => (
                  <tr key={c._id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="p-4 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-deep-pink to-gold flex items-center justify-center text-white text-xs font-bold flex-shrink-0">{c.name[0]}</div>
                      {c.name}
                    </td>
                    <td className="p-4 text-medium-text">{c.email}</td>
                    <td className="p-4">{c.phone || '—'}</td>
                    <td className="p-4 text-medium-text">{new Date(c.createdAt).toLocaleDateString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
