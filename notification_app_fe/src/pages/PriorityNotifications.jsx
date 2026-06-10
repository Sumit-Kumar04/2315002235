import { useEffect, useState } from "react";
import axios from "axios";

function PriorityNotifications() {
  const [notifications, setNotifications] =
    useState([]);

  const [type, setType] = useState("All");

  useEffect(() => {
    fetchNotifications();
  }, []);

  async function fetchNotifications() {
    try {
      const response = await axios.get(
        "http://localhost:3000/api/notifications"
      );

      let data = response.data;

      const weights = {
        Placement: 3,
        Result: 2,
        Event: 1,
      };

      data.sort((a, b) => {
        const priority =
          weights[b.Type] -
          weights[a.Type];

        if (priority !== 0)
          return priority;

        return (
          new Date(b.Timestamp) -
          new Date(a.Timestamp)
        );
      });

      setNotifications(data);
    } catch (error) {
      console.log(error);
    }
  }

  const filtered =
    type === "All"
      ? notifications
      : notifications.filter(
          (n) => n.Type === type
        );

  return (
    <div className="container">
      <h1>Priority Notifications</h1>

      <select
        value={type}
        onChange={(e) =>
          setType(e.target.value)
        }
      >
        <option>All</option>
        <option>Placement</option>
        <option>Result</option>
        <option>Event</option>
      </select>

      {filtered
        .slice(0, 10)
        .map((notification) => (
          <div
            key={notification.ID}
            className="card"
          >
            <h3>
              {notification.Type}
            </h3>

            <p>
              {notification.Message}
            </p>

            <small>
              {
                notification.Timestamp
              }
            </small>
          </div>
        ))}
    </div>
  );
}

export default PriorityNotifications;