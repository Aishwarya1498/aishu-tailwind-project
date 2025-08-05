import React from 'react';
function UserCard(props) {
  return (
    <div className="border p-4 rounded shadow-md bg-white m-2">
      <h2 className="text-lg font-semibold">{props.name}</h2>
      <p className="text-gray-600">Age: {props.age}</p>
      <p className="text-gray-600">Location: {props.location}</p>
    </div>
  );
}

export default UserCard;
