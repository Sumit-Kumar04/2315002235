import axios from "axios";
import { getToken } from "./auth.js";

async function testNotifications() {
  try {
    const token = await getToken();

    console.log("Token received");

    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log(response.data);
  } catch (error) {
    console.log("STATUS:");
    console.log(error.response?.status);

    console.log("DATA:");
    console.log(error.response?.data);
  }
}

testNotifications();