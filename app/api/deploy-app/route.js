import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import { v4 as uuidv4 } from "uuid";
import { BASE_DIR, DEPLOYMENT_FILE } from "@/utils/consts";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, githubUrl, framework, domainName, port, env, vite } = body;

    // ===============================
    // VALIDATION
    // ===============================
    if (!name || !githubUrl || !framework || !domainName) {
      return Response.json(
        { status: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    if ((framework === "node" || framework === "next") && !port) {
      return Response.json(
        { status: false, message: "Port is required" },
        { status: 400 }
      );
    }

    if (framework === "react" && vite === undefined) {
      return Response.json(
        { status: false, message: "Build tool is required for React" },
        { status: 400 }
      );
    }

    const siteName = `${domainName}.${process.env.NEXT_PUBLIC_DOMAIN}`;
    const projectDir = path.join(BASE_DIR, domainName);

    // ===============================
    // STEP 1: CLONE PROJECT
    // ===============================
    if (!fs.existsSync(BASE_DIR)) fs.mkdirSync(BASE_DIR, { recursive: true });

    if (fs.existsSync(projectDir)) {
      return Response.json(
        { status: false, message: "Project already exists" },
        { status: 400 }
      );
    }

    execSync(`git clone ${githubUrl} ${projectDir}`, { stdio: "inherit" });

    // ===============================
    // STEP 2: WRITE ENV FILE
    // ===============================
    if (env && typeof env === "object") {
      const envContent = Object.entries(env)
        .map(([k, v]) => `${k}=${v}`)
        .join("\n");

      fs.writeFileSync(path.join(projectDir, ".env"), envContent);
    }

    // ===============================
    // STEP 3: BUILD / RUN APP
    // ===============================
    if (framework === "node") {
      execSync(`cd ${projectDir} && npm install`, { stdio: "inherit" });

      const pkg = JSON.parse(
        fs.readFileSync(path.join(projectDir, "package.json"), "utf-8")
      );
      const entry = pkg.main || "index.js";

      execSync(
        `cd ${projectDir} && PORT=${port} pm2 start ${entry} --name ${siteName}`,
        { stdio: "inherit" }
      );

      execSync("pm2 save");
    }

    if (framework === "next") {
      execSync(`cd ${projectDir} && npm install`, { stdio: "inherit" });

      execSync(
        `cd ${projectDir} && PORT=${port} pm2 start npm --name ${siteName} -- run dev`,
        { stdio: "inherit" }
      );

      execSync("pm2 save");
    }

    if (framework === "react") {
      execSync(`cd ${projectDir} && npm install && npm run build`, {
        stdio: "inherit",
      });

      const staticDir = `/var/www/${siteName}`;
      execSync(`sudo mkdir -p ${staticDir}`);
      execSync(`sudo rm -rf ${staticDir}/*`);

      if (vite) {
        execSync(`sudo cp -r ${projectDir}/dist/* ${staticDir}`);
      } else {
        execSync(`sudo cp -r ${projectDir}/build/* ${staticDir}`);
      }
    }

    // ===============================
    // STEP 4: NGINX CONFIG
    // ===============================
    const nginxAvailable = `/etc/nginx/sites-available/${siteName}`;
    const nginxEnabled = `/etc/nginx/sites-enabled/${siteName}`;
    const tmpConfig = `/tmp/${siteName}.conf`;

    let nginxConfig = "";

    if (framework === "node" || framework === "next") {
      nginxConfig = `
server {
    listen 8080;
    server_name ${siteName};

    client_max_body_size 50M;

    location / {
        proxy_pass http://localhost:${port};
        proxy_http_version 1.1;

        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
`;
    }

    if (framework === "react") {
      nginxConfig = `
server {
    listen 8080;
    server_name ${siteName};

    root /var/www/${siteName};
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
`;
    }

    fs.writeFileSync(tmpConfig, nginxConfig);
    execSync(`sudo mv ${tmpConfig} ${nginxAvailable}`);
    execSync(`sudo ln -sf ${nginxAvailable} ${nginxEnabled}`);
    execSync(`sudo nginx -t`, { stdio: "inherit" });
    execSync(`sudo systemctl reload nginx`, { stdio: "inherit" });

    // ===============================
    // STEP 5: SAVE DEPLOYMENT INFO
    // ===============================
    if (!fs.existsSync(DEPLOYMENT_FILE)) {
      fs.writeFileSync(DEPLOYMENT_FILE, JSON.stringify([], null, 2));
    }

    const deployments = JSON.parse(fs.readFileSync(DEPLOYMENT_FILE, "utf-8"));

    deployments.push({
      id: uuidv4(),
      name,
      github: githubUrl,
      framework,
      domain: siteName,
      port: port ?? null,
      buildTool: framework === "react" ? (vite ? "vite" : "cra") : null,
      updated: new Date().toISOString(),
    });

    fs.writeFileSync(DEPLOYMENT_FILE, JSON.stringify(deployments, null, 2));

    return Response.json({
      status: true,
      message: "App deployed successfully",
      domain: siteName,
    });
  } catch (err) {
    console.error(err);
    return Response.json(
      {
        status: false,
        message: "Deployment failed",
        error: err.message,
      },
      { status: 500 }
    );
  }
}
