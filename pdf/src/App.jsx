import React from 'react';
import  autoTable from 'jspdf-autotable';
import jsPDF from 'jspdf';
import './App.css';

const App = () => {

  const data = [
  {
    "id": "5Ic_kUd-_6NxnCOyUaIv4",
    "fullname": "Lynn Volkman",
    "email": "Toney11@hotmail.com",
    "mobile": "+16225053605",
    "gender": "Transgender person",
    "address": "2560 Shanahan Path Suite 424",
    "city": "Rapid City",
    "state": "Vermont",
    "country": "United States of America",
    "pincode": 16626,
    "createdAt": "2026-04-02T00:46:17.001Z"
  },
  {
    "id": "FcUGQ40ejqMPEQ_sHfMZF",
    "fullname": "Garrett Abshire",
    "email": "Mckenzie45@gmail.com",
    "mobile": "+12917629272",
    "gender": "Transsexual",
    "address": "4507 W Bridge Street Apt. 577",
    "city": "Susannastead",
    "state": "Virginia",
    "country": "Belarus",
    "pincode": 234451,
    "createdAt": "2026-01-13T13:03:49.966Z"
  },
  {
    "id": "7JysRMMtZHT3WGm9Eoo3y",
    "fullname": "Shelia Turner",
    "email": "Lowell47@hotmail.com",
    "mobile": "+16745468321",
    "gender": "Two-spirit person",
    "address": "1699 Mraz Garden Apt. 432",
    "city": "Antelope",
    "state": "Kansas",
    "country": "Saint Barthelemy",
    "pincode": 637735,
    "createdAt": "2025-05-05T01:51:18.647Z"
  },
  {
    "id": "PuirFBWBg2to0wYWV5aza",
    "fullname": "Kara Boyer",
    "email": "Max_Thiel23@gmail.com",
    "mobile": "+15875603570",
    "gender": "Trans female",
    "address": "197 East Avenue Apt. 732",
    "city": "Lynchburg",
    "state": "Connecticut",
    "country": "Serbia",
    "pincode": 917997,
    "createdAt": "2026-01-21T18:14:05.615Z"
  },
  {
    "id": "u8gA9YZf4Mumium-kKPHw",
    "fullname": "Dr. Stacey Kutch",
    "email": "Raleigh.Streich@hotmail.com",
    "mobile": "+12436135349",
    "gender": "Cisgender female",
    "address": "24702 Rippin Ford Apt. 633",
    "city": "East Flossie",
    "state": "Hawaii",
    "country": "Svalbard & Jan Mayen Islands",
    "pincode": 68714,
    "createdAt": "2026-03-24T22:47:09.817Z"
  },
  {
    "id": "viGw_x3F_1aD-k5masUV0",
    "fullname": "Bob Leannon III",
    "email": "Bryce.Cormier99@hotmail.com",
    "mobile": "+15714419741",
    "gender": "Transgender female",
    "address": "59798 Manor Gardens Suite 924",
    "city": "Otiliaside",
    "state": "Massachusetts",
    "country": "Iran",
    "pincode": 590639,
    "createdAt": "2026-05-27T01:16:39.132Z"
  },
  {
    "id": "TCetad0tffjHq-fgez3I0",
    "fullname": "Francisco Gislason",
    "email": "Lea11@yahoo.com",
    "mobile": "+15105514554",
    "gender": "T* woman",
    "address": "9031 Althea Manors Apt. 151",
    "city": "West Iketown",
    "state": "Nevada",
    "country": "Iraq",
    "pincode": 84645,
    "createdAt": "2025-09-26T14:13:53.303Z"
  },
  {
    "id": "xi_H5g_R6tb3qMng756-3",
    "fullname": "John Hahn",
    "email": "Harmon.Rowe@yahoo.com",
    "mobile": "+18365580817",
    "gender": "Cis female",
    "address": "6045 Missouri Stream Apt. 433",
    "city": "Denton",
    "state": "Alabama",
    "country": "Germany",
    "pincode": 97737,
    "createdAt": "2025-10-19T14:10:02.902Z"
  }
]


  const HandleExport = () => {

    const doc = new jsPDF();
    autoTable(doc, {
      columns: columns,
      body: data,
      theme: 'grid',
      style:{
        fontSize: 8,
        headStyles: { fillColor: [22, 160, 133] },
      } 
    });
    doc.save('table.pdf');
  }

  const columns = [
    { header: 'Full Name', dataKey: 'fullname' },
    { header: 'Email', dataKey: 'email' },
    { header: 'Mobile', dataKey: 'mobile' },
    { header: 'Gender', dataKey: 'gender' },  
    { header: 'Address', dataKey: 'address' },
    { header: 'City', dataKey: 'city' },
    { header: 'State', dataKey: 'state' },
    { header: 'Country', dataKey: 'country' },
    { header: 'Pincode', dataKey: 'pincode' },
  ];

  return (
    <div className="app-container">
      <header className="header">
        <h1 className="title">User Data Management</h1>
        <p className="subtitle">Export and manage user information to PDF</p>
      </header>
      
      <div className="controls-section">
        <button className="export-btn" onClick={HandleExport}>
          <span className="btn-icon">📄</span>
          Export to PDF
        </button>
      </div>
      
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Full Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Gender</th>
              <th>Address</th>
              <th>City</th>
              <th>State</th>
              <th>Country</th>
              <th>Pincode</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={item.id} className={index % 2 === 0 ? 'row-even' : 'row-odd'}>
                <td className="name-cell">{item.fullname}</td>
                <td className="email-cell">{item.email}</td>
                <td className="mobile-cell">{item.mobile}</td>
                <td className="gender-cell">{item.gender}</td>
                <td className="address-cell">{item.address}</td>
                <td className="city-cell">{item.city}</td>
                <td className="state-cell">{item.state}</td>
                <td className="country-cell">{item.country}</td>
                <td className="pincode-cell">{item.pincode}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <footer className="footer">
        <p>Total Records: <span className="record-count">{data.length}</span></p>
      </footer>
    </div>
  )
}

export default App