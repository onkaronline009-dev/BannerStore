export default function Orders() {
  return (
    <div
      style={{
        padding: "40px",
      }}
    >
      <h1>My Orders</h1>

      <table
        style={{
          width: "100%",
          marginTop: "30px",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            <th>Banner</th>
            <th>Category</th>
            <th>Price</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>CSC Banner</td>
            <td>CSC</td>
            <td>₹20</td>
            <td>Paid</td>
          </tr>

          <tr>
            <td>Aadhar Banner</td>
            <td>Aadhar</td>
            <td>₹25</td>
            <td>Paid</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}