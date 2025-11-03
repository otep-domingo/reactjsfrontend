import React from 'react';

const UserDetail = ({ user }) => {
  return (
    <div>
      <h2>User Detail</h2>
      <p>Name: {user.name}</p>
      <p>Date of Birth: {user.email}</p>
      <p>Address: {user.age}</p>
    </div>
  );
};

export default UserDetail;