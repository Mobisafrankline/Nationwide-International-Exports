import { RouterProvider } from "react-router";
import { router } from "./routes";
import { AuthProvider } from "./components/AuthContext";
import { CurrencyProvider } from "./components/CurrencyContext";

export default function App() {
  return (
    <CurrencyProvider>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </CurrencyProvider>
  );
}