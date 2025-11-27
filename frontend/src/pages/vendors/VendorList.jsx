import { useEffect, useState } from 'react';
import { fetchVendors } from '../../api/vendors.js';

const VendorList = () => {
  const [vendors, setVendors] = useState([]);

  useEffect(() => {
    fetchVendors().then(setVendors);
  }, []);

  return (
    <section>
      <h2>Vendors</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Service</th>
            <th>Email</th>
            <th>Phone</th>
          </tr>
        </thead>
        <tbody>
          {vendors.map((vendor) => (
            <tr key={vendor.id}>
              <td>{vendor.name}</td>
              <td>{vendor.service_type}</td>
              <td>{vendor.contact_email}</td>
              <td>{vendor.contact_phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default VendorList;

