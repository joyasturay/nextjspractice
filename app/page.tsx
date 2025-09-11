
import axios from "axios";
import client from "@/db"

async function getUserDetails() {
  const response = await client.user.findMany()
  console.log(response)
	return response;
}
export default async function Home() {
  const userData = await getUserDetails();
  return (
   <div className="flex flex-col justify-center h-screen">
        <div className="flex justify-center">
            <div className="border p-8 rounded">
              <div>
                Name: {userData?.[0]?.username || "anonymous"}
              </div>
              <div>
                Password: {userData?.[0]?.password || "anonymous"}
              </div>
              <div>
                ID: {userData?.[0]?.id || "anonymous"}
              </div>
            </div>
        </div>
    </div>
  );
}
