import fs from "fs";
import { execSync } from "child_process";
import { DEPLOYMENT_FILE } from "@/utils/consts";

export async function GET() {
  try {
    if (!fs.existsSync(DEPLOYMENT_FILE)) {
      return new Response(
        JSON.stringify({ status: false, message: "No deployments found" }),
        { status: 404 }
      );
    }

    const deployments = JSON.parse(fs.readFileSync(DEPLOYMENT_FILE, "utf-8"));

    const logs = await Promise.all(
      deployments.map(async (dep) => {
        const { name, domain, framework } = dep;

        try {
          if (framework === "node" || framework === "next") {
            // PM2 logs last 100 lines
            const pm2Logs = execSync(`pm2 logs ${domain} --lines 100 --nostream`, { encoding: "utf-8" });
            return { name, framework, logs: pm2Logs };
          }

          if (framework === "react") {
            // Nginx error logs (last 100 lines)
            const errorLogPath = "/var/log/nginx/error.log";
            const accessLogPath = "/var/log/nginx/access.log";

            let nginxLogs = "";

            if (fs.existsSync(errorLogPath)) {
              nginxLogs += "=== ERROR LOGS ===\n";
              nginxLogs += execSync(`tail -n 100 ${errorLogPath}`, { encoding: "utf-8" }) + "\n";
            }

            if (fs.existsSync(accessLogPath)) {
              nginxLogs += "=== ACCESS LOGS ===\n";
              nginxLogs += execSync(`tail -n 100 ${accessLogPath}`, { encoding: "utf-8" }) + "\n";
            }

            return { name, framework, logs: nginxLogs || "No logs available" };
          }

          return { name, framework, logs: "Unsupported framework" };
        } catch (err) {
          return { name, framework, logs: `Failed to fetch logs: ${err.message}` };
        }
      })
    );

    return new Response(
      JSON.stringify({ status: true, logs }),
      { status: 200 }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ status: false, message: err.message }),
      { status: 500 }
    );
  }
}
