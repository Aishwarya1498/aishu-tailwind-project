import React from 'react';
import UserCard from './UserCard';
function MainContent() {
  return (
    <main className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
      <UserCard name="Neenu" age={26} location="Bangalore" />
      <UserCard name="Vaavuttan" age={29} location="Dubai" />
    </main>
  );
}

export default MainContent;
