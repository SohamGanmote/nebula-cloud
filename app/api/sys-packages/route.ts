import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

type PackageCheck = {
	id: string;
	name: string;
	command: string;
};

const PACKAGES: PackageCheck[] = [
	{ id: "nginx", name: "nginx", command: "nginx" },
	{ id: "pm2", name: "pm2", command: "pm2" },
	{ id: "node", name: "node", command: "node" },
	{ id: "git", name: "git", command: "git" },
];

async function isInstalled(command: string): Promise<boolean> {
	try {
		await execAsync(`command -v ${command}`);
		return true;
	} catch {
		return false;
	}
}

export async function GET() {
	const results = await Promise.all(
		PACKAGES.map(async (pkg) => ({
			id: pkg.id,
			name: pkg.name,
			isInstalled: await isInstalled(pkg.command),
		})),
	);

	return Response.json(results);
}
