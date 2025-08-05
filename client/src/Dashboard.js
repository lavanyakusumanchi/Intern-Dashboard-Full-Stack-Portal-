import React from 'react';

function Dashboard({ intern }) {
  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <h2>Welcome, {intern.name}</h2>
      <p>Referral Code: <strong>{intern.referralCode}</strong></p>
      <p>Total Donations Raised: ₹{intern.donations}</p>

      <h3 style={{ marginTop: '30px' }}>Rewards / Unlockables</h3>
      <ul style={{ listStyle: 'none' }}>
        <li>🎁 Free Swag Kit</li>
        <li>🏅 Certificate of Participation</li>
        <li>🚀 Top 10 Leaderboard Feature</li>
      </ul>
    </div>
  );
}

export default Dashboard;
