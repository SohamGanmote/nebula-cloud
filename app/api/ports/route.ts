import fs from "fs";
import { DEPLOYMENT_FILE } from "@/utils/consts";

export async function GET() {
	try {
		const PORTS = [3001, 3002, 3003, 3004, 3005];

		// Read deployments
		let deployments: { port: number; name: string; framework: string }[] = [];
		if (fs.existsSync(DEPLOYMENT_FILE)) {
			const raw = fs.readFileSync(DEPLOYMENT_FILE, "utf-8");
			deployments = JSON.parse(raw);
		}

		// Map ports with info
		const result = PORTS.map((port) => {
			const app = deployments.find((d) => d.port === port);
			return {
				port,
				occupied: !!app,
				appName: app?.name || null,
				framework: app?.framework || null,
			};
		});

		return new Response(JSON.stringify({ status: true, data: result }), {
			status: 200,
		});
	} catch (err) {
		console.error(err);
		return new Response(
			JSON.stringify({
				status: false,
				message: "Failed to read deployment.json",
			}),
			{ status: 500 }
		);
	}
}
