import { Avatar, Button, Dropdown, Label, type Key } from "@heroui/react";
import { Bars, Gear } from '@gravity-ui/icons';
import { useLocation } from "react-router";
import { useEffect, useState } from "react";
import { useMobileTableLabels } from "./hooks/use-mobile-table-labels";
import Menu from "./components/menu";
import ViewRouter from "./routers";
import ChangePasswordModal from "./components/change-password-modal";
import { useAuthCheck, useAuthLogout } from "./hooks/user";
import { ToastProvider } from "./contexts/toast-context";

export default function App() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/user/login';
  const { user } = useAuthCheck();
  const { handleLogout } = useAuthLogout();
  const [isOpenChangePassword, setIsOpenChangePassword] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useMobileTableLabels();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  if (isLoginPage) {
    return <ToastProvider><ViewRouter /></ToastProvider>;
  }

  const handleLogoutButton = async () => {
    await handleLogout();
  }

  const handleSettingsAction = async (key: Key) => {
    if (key === 'change-password') {
      setIsOpenChangePassword(true);
    } else if (key === 'logout') {
      await handleLogoutButton();
    }
  };

  return (
    <ToastProvider>
      <div className="flex h-dvh bg-gray-100">
        {isMobileMenuOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-60 max-w-[80vw] border-r border-gray-200 bg-gray-50 text-gray-700 px-2 py-2 flex flex-col transition-transform duration-200 lg:static lg:z-auto lg:translate-x-0 lg:max-w-none ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
        >
          <div className="text-lg font-bold text-center h-14 flex items-center justify-center text-gray-900">
            🌟 Red BlinBlin 后台管理
          </div>
          <div className="flex-1 overflow-y-auto">
            <Menu accordion={true} />
          </div>
          <div className="flex items-center gap-3 p-2">
            <Avatar>
              <Avatar.Fallback> {user?.username?.toUpperCase()?.charAt(0)}</Avatar.Fallback>
            </Avatar>
            <div className="text-sm text-gray-700">
              <div className="font-medium">{user?.username}</div>
              {/* <div className="text-gray-500 text-xs">{user?.email}</div> */}
            </div>
            <div className="text-sm text-gray-600 ml-auto">
              <Dropdown>
                <Button isIconOnly variant="ghost" size="sm" aria-label="设置" className="text-gray-600 hover:bg-gray-200">
                  <Gear />
                </Button>
                <Dropdown.Popover>
                  <Dropdown.Menu onAction={handleSettingsAction}>
                    <Dropdown.Item id="change-password">
                      <Label>修改密码</Label>
                    </Dropdown.Item>
                    <Dropdown.Item id="logout" variant="danger">
                      <Label>退出登录</Label>
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown.Popover>
              </Dropdown>
            </div>
          </div>
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex items-center gap-2 border-b border-gray-200 bg-white px-2 h-12 shrink-0 lg:hidden">
            <Button isIconOnly variant="ghost" size="sm" aria-label="打开菜单" onClick={() => setIsMobileMenuOpen(true)}>
              <Bars />
            </Button>
            <div className="font-semibold text-gray-700 truncate">Red BlinBlin 后台管理</div>
          </header>
          <main className="flex-1 min-w-0 overflow-auto p-3 sm:p-6 bg-white">
            <div className="page-content">
              <ViewRouter />
            </div>
          </main>
        </div>
      </div>
      <ChangePasswordModal isOpen={isOpenChangePassword} onOpenChange={setIsOpenChangePassword} />
    </ToastProvider>
  );
}

