import axios from "axios";
import { getToken } from "../../logging-middleware/auth.js";

async function test() {
  const token = await getToken();

  const res = await axios.get(
    "http://4.224.186.213/evaluation-service/notifications",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  console.log(res.data);
}

test();