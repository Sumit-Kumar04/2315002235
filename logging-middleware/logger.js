import axios from "axios";
import { getToken } from "./auth.js";

export async function Log(
  stack,
  level,
  packageName,
  message
) {
  const token = await getToken();

  const response = await axios.post(
    "http://4.224.186.213/evaluation-service/logs",
    {
      stack,
      level,
      package: packageName,
      message,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  console.log(response.data);
}