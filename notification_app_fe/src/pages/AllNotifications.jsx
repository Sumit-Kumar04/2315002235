import { useEffect, useState } from "react";
import axios from "axios";

function AllNotifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchNotifications();
  }, []);

  async function fetchNotifications() {
    try {
      const response = await axios.get(
        "http://localhost:3000/api/notifications"
      );

      setNotifications(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="container">
      <h1>All Notifications</h1>

      {notifications.map((notification) => (
        <div
          key={notification.ID}
          className="card"
        >
          <h3>{notification.Type}</h3>

          <p>{notification.Message}</p>

          <small>
            {notification.Timestamp}
          </small>
        </div>
      ))}
    </div>
  );
}

export default AllNotifications;