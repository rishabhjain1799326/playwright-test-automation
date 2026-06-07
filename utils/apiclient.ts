import axios from "axios";

export class APIClient {
  static async getUsers() {
    const response = await axios.get("https://reqres.in/api/users");
    return response.data;
  }

  static async createUser(data: any) {
    const response = await axios.post("https://reqres.in/api/users", data);
    return response.data;
  }
}