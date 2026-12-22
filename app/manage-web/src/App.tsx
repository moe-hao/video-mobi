import { Avatar, Button, Dropdown, Label, type Key } from "@heroui/react";
import { Gear } from '@gravity-ui/icons';
import { useLocation } from "react-router";
import { useState } from "react";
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
      <div className="flex h-screen gray-100">
          <aside className="w-60 border-r border-gray-200 px-2 py-2 flex flex-col">
            <div className="text-lg font-bold text-center h-14 flex items-center justify-center">
              🌟 Red BlinBlin 后台管理
            </div>
            <div>
              <Menu accordion={true} />
            </div>
            <div className="flex-1"></div>
            <div className="flex items-center gap-3 p-2">
              <Avatar>
                <Avatar.Fallback> {user?.username?.toUpperCase()?.charAt(0)}</Avatar.Fallback>
              </Avatar>
              <div className="text-sm">
                <div className="font-medium">{user?.username}</div>
                {/* <div className="text-gray-500 text-xs">{user?.email}</div> */}
              </div>
              <div className="text-sm text-gray-500 ml-auto">
                <Dropdown>
                  <Button isIconOnly variant="ghost" size="sm" aria-label="设置">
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
        <main className="flex-1 h-screen p-6 overflow-auto bg-white">
          <ViewRouter />
        </main>
      </div>
      <ChangePasswordModal isOpen={isOpenChangePassword} onOpenChange={setIsOpenChangePassword} />
    </ToastProvider>
  );
}

