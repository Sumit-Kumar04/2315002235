import axios from "axios";

export async function getToken() {
    
  try {
    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/auth",
      {
      email: "sumit.kumar2_cs23@gla.ac.in",
  name: "Sumit Kumar",
  rollNo: "2315002235",
  accessCode: "RPsgYt",
  clientID: "1b46742c-6520-48ef-95f3-557ad0ff0c87",
  clientSecret: "cDKGxjpNeERZetNu"
      }
    );

    return response.data.access_token;

  } catch (error) {
    console.log("ERROR:");
    console.log(error.response?.data);
    console.log(error.message);
  }
}