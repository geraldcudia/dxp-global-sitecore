import { spawn } from "node:child_process";

const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";
const root = process.cwd();
const port = process.env.XMCLOUD_VERIFY_PORT || process.env.PORT || "3102";
const timeoutMs = Number.parseInt(process.env.XMCLOUD_VERIFY_TIMEOUT_MS || "120000", 10);
const skipBuild = process.argv.includes("--skip-build");
let server;

const run = (command, args, options = {}) =>
  new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd: root,
      env: process.env,
      stdio: "inherit",
      shell: process.platform === "win32",
      ...options,
    });

    child.on("error", reject);
    child.on("exit", (code, signal) => {
      if (signal) {
        reject(new Error(`${command} ${args.join(" ")} exited from signal ${signal}`));
        return;
      }

      if (code === 0) {
        resolve();
        return;
      }

      reject(new Error(`${command} ${args.join(" ")} exited with code ${code}`));
    });
  });

const stopServer = () => {
  if (!server || server.killed) {
    return;
  }

  try {
    if (process.platform === "win32") {
      server.kill("SIGTERM");
    } else {
      process.kill(-server.pid, "SIGTERM");
    }
  } catch {
    // The process may already have exited after the health check completed.
  }
};

const startServer = () => {
  server = spawn(npmCommand, ["run", "next:start"], {
    cwd: root,
    detached: process.platform !== "win32",
    env: {
      ...process.env,
      PORT: port,
    },
    stdio: "inherit",
    shell: process.platform === "win32",
  });

  server.on("error", (error) => {
    console.error(`[verify-xmcloud-start] Failed to start server: ${error.message}`);
  });

  return server;
};

const waitForHealth = async () => {
  const healthUrl = `http://127.0.0.1:${port}/healthz`;
  const deadline = Date.now() + timeoutMs;
  let exited = false;

  const onExit = (code, signal) => {
    exited = true;
    console.error(
      `[verify-xmcloud-start] next:start exited before health check passed (code=${code}, signal=${signal}).`,
    );
  };

  server.once("exit", onExit);

  try {
    while (Date.now() < deadline) {
      if (exited) {
        throw new Error("next:start exited before /healthz responded.");
      }

      try {
        const response = await fetch(healthUrl, { cache: "no-store" });
        if (response.ok) {
          console.log(`[verify-xmcloud-start] Health check passed: ${healthUrl}`);
          return;
        }
      } catch {
        // The server is still starting. Try localhost fallback too in case of interface quirks.
        try {
          const fallbackResponse = await fetch(`http://localhost:${port}/healthz`, { cache: "no-store" });
          if (fallbackResponse.ok) {
            console.log(`[verify-xmcloud-start] Health check passed: http://localhost:${port}/healthz`);
            return;
          }
        } catch {
          // Both failed, wait for next attempt.
        }
      }

      await new Promise((resolve) => setTimeout(resolve, 1000));
    }

    throw new Error(`Timed out waiting for ${healthUrl}`);
  } finally {
    server.off("exit", onExit);
  }
};

const main = async () => {
  if (!skipBuild) {
    console.log("[verify-xmcloud-start] Running production build...");
    await run(npmCommand, ["run", "build"]);
  }

  console.log(`[verify-xmcloud-start] Starting rendering host on port ${port}...`);
  startServer();
  await waitForHealth();
};

process.on("SIGINT", () => {
  stopServer();
  process.exit(130);
});

process.on("SIGTERM", () => {
  stopServer();
  process.exit(143);
});

try {
  await main();
} finally {
  stopServer();
}
