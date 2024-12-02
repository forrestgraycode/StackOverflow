import { createRoot } from "react-dom/client";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";
import FakeStackOverflow from "./components/fakestackoverflow";
import { AuthProvider } from "./tool/AuthContext";

const container = document.getElementById("root");
if (container) {
  const root = createRoot(container);
  root.render(
    <>
      <AuthProvider>
        <FakeStackOverflow />
      </AuthProvider>
    </>
  );
}
