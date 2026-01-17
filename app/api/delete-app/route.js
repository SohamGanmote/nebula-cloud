import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import { BASE_DIR, DEPLOYMENT_FILE } from "@/utils/consts";

export async function DELETE(req) {
  try {
    const { id } = await req.json();

    if (!id) {
      return Response.json(
        { status: false, message: "Deployment id is required" },
        { status: 400 }
      );
    }

    if (!fs.existsSync(DEPLOYMENT_FILE)) {
      return Response.json(
        { status: false, message: "No deployments found" },
        { status: 404 }
      );
    }

    const deployments = JSON.parse(fs.readFileSync(DEPLOYMENT_FILE, "utf-8"));
    const deployment = deployments.find((d) => d.id === id);

    if (!deployment) {
      return Response.json(
        { status: false, message: "Deployment not found" },
        { status: 404 }
      );
    }

    const { domain, framework } = deployment;
    const domainName = domain.replace(`.${process.env.NEXT_PUBLIC_DOMAIN}`, "");
    const projectDir = path.join(BASE_DIR, domainName);

    const nginxAvailable = `/etc/nginx/sites-available/${domain}`;
    const nginxEnabled = `/etc/nginx/sites-enabled/${domain}`;
    const staticDir = `/var/www/${domain}`;

    /* ===============================
       STEP 1: STOP PM2 (Node / Next)
    =============================== */
    if (framework === "node" || framework === "next") {
      try {
        execSync(`pm2 delete ${domain}`, { stdio: "inherit" });
        execSync(`pm2 save`, { stdio: "inherit" });
      } catch {
        console.warn("PM2 process not found, skipping...");
      }
    }

    /* ===============================
       STEP 2: REMOVE STATIC FILES (React)
    =============================== */
    if (framework === "react" && fs.existsSync(staticDir)) {
      execSync(`sudo rm -rf ${staticDir}`, { stdio: "inherit" });
    }

    /* ===============================
       STEP 3: REMOVE PROJECT FILES
    =============================== */
    if (fs.existsSync(projectDir)) {
      fs.rmSync(projectDir, { recursive: true, force: true });
    }

    /* ===============================
       STEP 4: REMOVE NGINX CONFIG
    =============================== */
    if (fs.existsSync(nginxEnabled)) {
      execSync(`sudo rm -f ${nginxEnabled}`, { stdio: "inherit" });
    }

    if (fs.existsSync(nginxAvailable)) {
      execSync(`sudo rm -f ${nginxAvailable}`, { stdio: "inherit" });
    }

    execSync(`sudo nginx -t`, { stdio: "inherit" });
    execSync(`sudo systemctl reload nginx`, { stdio: "inherit" });

    /* ===============================
       STEP 5: UPDATE JSON
    =============================== */
    const updatedDeployments = deployments.filter((d) => d.id !== id);
    fs.writeFileSync(
      DEPLOYMENT_FILE,
      JSON.stringify(updatedDeployments, null, 2)
    );

    /* ===============================
       STEP 6: REMOVE DOMAIN (GoDaddy)
    =============================== */

    return Response.json({
      status: true,
      message: "Deployment deleted successfully",
    });
  } catch (err) {
    console.error(err);
    return Response.json(
      {
        status: false,
        message: "Failed to delete deployment",
        error: err.message,
      },
      { status: 500 }
    );
  }
}
