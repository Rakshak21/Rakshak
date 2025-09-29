import React from "react";

function UserCard({ name, email, age }) {
  return (
    <div style={styles.card}>
      <h2>{name}</h2>
      <p><strong>Email:</strong> {email}</p>
      <p><strong>Age:</strong> {age}</p>
    </div>
  );
}

function Kr() {
  const users = [
    { name: "Rakshak", email: "rakshak@example.com", age: 18 },
  
  ];

  return (
    <div style={styles.container}>
      <h1>Current User List</h1>
      {users.map((user, index) => (
        <UserCard 
          key={index} 
          name={user.name} 
          email={user.email} 
          age={user.age} 
        />
      ))}
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "20px",
    fontFamily: "Arial, sans-serif"
  },
  card: {
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "15px",
    margin: "10px auto",
    width: "250px",
    boxShadow: "2px 2px 12px rgba(0,0,0,0.1)"
  }
};

export default Kr;