import https from "https";

const GODADDY_API_KEY = ""; //process.env.GODADDY_API_KEY
const GODADDY_API_SECRET = ""; // process.env.GODADDY_API_SECRET

const BASE_DOMAIN = "";

export const getServerIp = () => {
	return new Promise((resolve, reject) => {
		https
			.get("https://api.ipify.org?format=json", (res) => {
				let data = "";

				res.on("data", (chunk) => (data += chunk));
				res.on("end", () => {
					try {
						const json = JSON.parse(data);
						resolve(json.ip);
					} catch (err) {
						reject(err);
					}
				});
			})
			.on("error", reject);
	});
};

export const addSubdomain = async (subdomain) => {
	const SERVER_IP = await getServerIp();
	if (!SERVER_IP) throw new Error("Failed to detect server IP");

	const payload = JSON.stringify([
		{
			data: SERVER_IP,
			ttl: 600,
		},
	]);

	const options = {
		hostname: "api.godaddy.com",
		path: `/v1/domains/${BASE_DOMAIN}/records/A/${subdomain}`,
		method: "PUT",
		headers: {
			Authorization: `sso-key ${GODADDY_API_KEY}:${GODADDY_API_SECRET}`,
			"Content-Type": "application/json",
			"Content-Length": Buffer.byteLength(payload),
		},
	};

	return new Promise((resolve, reject) => {
		const req = https.request(options, (res) => {
			let data = "";
			res.on("data", (c) => (data += c));
			res.on("end", () => {
				if (res.statusCode >= 200 && res.statusCode < 300) {
					resolve({ success: true, ip: SERVER_IP });
				} else {
					reject(new Error(`GoDaddy error (${res.statusCode}): ${data}`));
				}
			});
		});

		req.on("error", reject);
		req.write(payload);
		req.end();
	});
};

export const removeSubdomain = (subdomain) => {
	return new Promise((resolve, reject) => {
		const options = {
			hostname: "api.godaddy.com",
			path: `/v1/domains/${BASE_DOMAIN}/records/A/${subdomain}`,
			method: "DELETE",
			headers: {
				Authorization: `sso-key ${GODADDY_API_KEY}:${GODADDY_API_SECRET}`,
			},
		};

		const req = https.request(options, (res) => {
			let data = "";

			res.on("data", (chunk) => (data += chunk));
			res.on("end", () => {
				if (res.statusCode >= 200 && res.statusCode < 300) {
					resolve(true); // deleted successfully
				} else if (res.statusCode === 404) {
					resolve(false); // record does not exist
				} else {
					reject(new Error(`GoDaddy error (${res.statusCode}): ${data}`));
				}
			});
		});

		req.on("error", reject);
		req.end();
	});
};
