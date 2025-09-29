import instance from "../axios";

export async function getUserData() {
  const data = await instance.get("/auth/me");
  return data;
}
