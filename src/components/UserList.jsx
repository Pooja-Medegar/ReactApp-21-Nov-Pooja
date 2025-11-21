import React from 'react';
import UserCard from './UserCard';
import './UserList.css';

const UserList = ({ users }) => {
return (
  <div className="big-card">
    <div className="grid">
      {users.map((user, index) => (
        <UserCard key={index} user={user} />
      ))}
    </div>
  </div>
);
};

export default UserList;
