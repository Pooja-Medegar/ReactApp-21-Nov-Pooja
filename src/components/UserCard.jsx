import React from "react";
import "./UserCard.css";

const UserCard = ({ user }) => {
  return (
    <div className="user-card">
      <img src={user.picture.large} alt="user" />

      <h3>
        {user.name.first} {user.name.last}
      </h3>

      <button className="learn-more-btn">Learn More</button>
    </div>
  );
};

export default UserCard;
