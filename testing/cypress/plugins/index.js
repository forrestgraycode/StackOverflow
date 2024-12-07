import { spawn } from "child_process";

let serverProcess;

export default (on) => {
  on("task", {
    startServer() {
      if (serverProcess) {
        console.log("Server is already running");
        return null;
      }

      // Start the server
      serverProcess = spawn("npm", ["start", "--prefix", "../server"], {
        stdio: "inherit",
        shell: true,
      });

      return null;
    },
    stopServer() {
      if (serverProcess) {
        serverProcess.kill("SIGINT");
        serverProcess = null;
        console.log("Server stopped");
      }
      return null;
    },
  });
};
