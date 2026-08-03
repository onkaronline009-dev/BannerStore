export default function Profile() {
  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "50px auto",
        background: "#fff",
        padding: "30px",
        borderRadius: "15px",
      }}
    >
      <h1>My Profile</h1>

      <h3>Name : User</h3>

      <h3>Email : user@gmail.com</h3>

      <h3>Membership : Premium</h3>

      <button
        style={{
          marginTop: "20px",
          padding: "12px 25px",
          background: "red",
          color: "#cc2020",
          border: "non",
          borderRadius: "5px",
        }}
      >
        Logout
      </button>
    </div>
  );
}