import React from "react";


const UserCard = ({ user }) => {
return (
<div className="user-card">
<h3>{user.name}</h3>
<p>{user.email}</p>
<p>{user.phone}</p>
</div>
);
};


export default UserCard;