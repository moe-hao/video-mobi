import { useLocation } from "react-router";
import { useState } from "react";
import { useMobileTableLabels } from "./hooks/use-mobile-table-labels";
import Navigation from "./components/navigation";
import ViewRouter from "./routers";
import ChangePasswordModal from "./components/change-password-modal";
import { useAuthCheck } from "./hooks/user";
import { ToastProvider } from "./contexts/toast-context";

export default function App() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/user/login';
  const [isOpenChangePassword, setIsOpenChangePassword] = useState(false);

  useAuthCheck();
  useMobileTableLabels();

  if (isLoginPage) {
    return <ToastProvider><ViewRouter /></ToastProvider>;
  }

  return (
    <ToastProvider>
      <Navigation onChangePassword={() => setIsOpenChangePassword(true)}>
        <ViewRouter />
      </Navigation>
      <ChangePasswordModal isOpen={isOpenChangePassword} onOpenChange={setIsOpenChangePassword} />
    </ToastProvider>
  );
}
