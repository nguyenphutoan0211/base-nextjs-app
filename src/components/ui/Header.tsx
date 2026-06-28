import { useAppStore, useAuthStore } from "@/stores";
import ButtonCore from "../button";
import { Switch } from "antd";
import { useRouter } from "next/navigation";
import { MoonOutlined, SunOutlined, MenuOutlined } from "@ant-design/icons";
import { useTheme } from "@/contexts/ThemeContext";
import useAuthService from "@/api/useAuth.service";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Button, Drawer } from "antd";

const Header = () => {
  const { user } = useAuthStore();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  const { setLoading } = useAppStore();
  const { logout } = useAuthService();
  const toast = useToast();

  const [open, setOpen] = useState(false);

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  const handleLogout = async () => {
    setLoading(true);

    try {
      logout();
      toast.success("Đăng xuất thành công!");
    } catch (error) {
      toast.error("Đăng xuất không thành công");
      console.error("Lỗi đăng xuất:", error);
    } finally {
      setLoading(false);
    }
  };

  const renderUserSection = () => {
    if (user) {
      return (
        <div className="flex items-center gap-4">
          <div>
            <ButtonCore
              className="px-5 h-10 flex items-center justify-center whitespace-nowrap"
              onClick={handleLogout}
            >
              Đăng xuất
            </ButtonCore>
          </div>
        </div>
      );
    }
    return (
      <div className="flex flex-col items-center gap-2 sm:gap-3">
        <ButtonCore
          className="w-full px-5 h-10 flex items-center justify-center whitespace-nowrap"
          onClick={() => router.push("?login")}
        >
          Đăng nhập
        </ButtonCore>

        <ButtonCore
          variant="outline"
          className="w-full px-4 h-10 flex items-center justify-center whitespace-nowrap"
          onClick={() => router.push("?register")}
        >
          Đăng ký
        </ButtonCore>
      </div>
    );
  };

  return (
    <div className={`flex flex-col white-colors`} data-theme={theme}>
      <header
        className={`sticky top-0 z-50 w-full h-18.5 shadow-sm transition-colors`}
        style={{
          backgroundColor: theme === "dark" ? "#020617" : "#F7F9FC",
          color: theme === "dark" ? "#fff" : "#000",
        }}
      >
        <div className="w-full h-full flex items-center justify-between pl-4 pr-6 lg:pr-10">
          <div className="flex items-center gap-3 text-black">
            <Switch
              checked={theme === "dark"}
              onChange={toggleTheme}
              checkedChildren={<MoonOutlined />}
              unCheckedChildren={<SunOutlined />}
            />
          </div>
          <Drawer
            closable={{ "aria-label": "Close Button" }}
            onClose={onClose}
            open={open}
          >
            {renderUserSection()}
          </Drawer>
          <Button
            onClick={showDrawer}
            className="!bg-primary !text-white"
          >
            <MenuOutlined />
          </Button>
        </div>
      </header>
    </div>
  );
};

export default Header;
