// /app/api/deployments/route.js
import fs from "fs";
import { DEPLOYMENT_FILE } from "@/utils/consts";

export async function GET(req) {
  try {
    if (!fs.existsSync(DEPLOYMENT_FILE)) {
      return new Response(
        JSON.stringify({ status: false, message: "deployment.json not found" }),
        { status: 404 }
      );
    }

    const data = fs.readFileSync(DEPLOYMENT_FILE, "utf-8");
    const json = JSON.parse(data);

    return new Response(JSON.stringify({ status: true, data: json }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(
      JSON.stringify({ status: false, message: "Failed to read deployment.json" }),
      { status: 500 }
    );
  }
}
