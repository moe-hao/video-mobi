import { Avatar, Button, Dropdown, Label, type Key } from "@heroui/react";
import { Bars, Gear } from "@gravity-ui/icons";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useLocation } from "react-router";
import Menu from "./menu";
import { useAuth, useAuthLogout } from "@app/manage-web/hooks/user";
import { routers } from "@app/manage-web/routers";

interface NavigationProps {
  children: ReactNode;
  onChangePassword: () => void;
}

export default function Navigation({ children, onChangePassword }: NavigationProps) {
  const user = useAuth();
  const { handleLogout } = useAuthLogout();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const current = useMemo(() => {
    for (const item of routers) {
      if (item.path === location.pathname && item.isMenu) {
        return { moduleName: item.name, pageName: item.name };
      }
      if (item.children) {
        const activeChild = item.children.find((child) => child.path === location.pathname);
        if (activeChild) {
          return { moduleName: item.name, pageName: activeChild.name };
        }
      }
    }
    return { moduleName: '', pageName: '' };
  }, [location.pathname]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const handleSettingsAction = async (key: Key) => {
    if (key === 'change-password') {
      onChangePassword();
    } else if (key === 'logout') {
      await handleLogout();
    }
  };

  return (
    <div className="flex h-dvh bg-gray-100">
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-60 max-w-[80vw] border-r border-gray-200 bg-gray-50 text-gray-700 flex flex-col transition-transform duration-200 lg:static lg:z-auto lg:translate-x-0 lg:max-w-none ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex h-14 shrink-0 items-center justify-center px-2 text-base font-semibold text-gray-900 whitespace-nowrap">
          🌟 Red BlinBlin 后台管理
        </div>
        <div className="flex-1 overflow-y-auto px-2 py-2">
          <Menu accordion={true} />
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-2 border-b border-gray-200 bg-white px-3 sm:px-6">
          <Button
            isIconOnly
            variant="ghost"
            size="sm"
            aria-label="打开菜单"
            className="lg:hidden"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Bars />
          </Button>
          <div className="flex min-w-0 items-center gap-1.5 text-sm">
            {current.pageName && current.pageName !== current.moduleName && (
              <>
                <span className="shrink-0 text-gray-500">{current.moduleName}</span>
                <span className="shrink-0 text-gray-300">/</span>
              </>
            )}
            <span className="truncate font-semibold text-gray-800">{current.pageName}</span>
          </div>
          <div className="flex-1" />
          <div className="flex items-center gap-2">
            <Avatar>
              <Avatar.Fallback>{user?.username?.toUpperCase()?.charAt(0)}</Avatar.Fallback>
            </Avatar>
            <div className="hidden sm:block text-sm text-gray-700">
              <div className="font-medium">{user?.username}</div>
            </div>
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
        </header>
        <main className="flex-1 min-w-0 overflow-auto p-3 sm:p-6 bg-white">
          <div className="page-content">{children}</div>
        </main>
      </div>
    </div>
  );
}
