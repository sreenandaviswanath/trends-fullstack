import axios from "axios";

const instance = axios.create({
  baseURL: "https://trends-fullstack-git-main-futura20.vercel.app/api/v1",
  withCredentials: true,
});

export default instance;