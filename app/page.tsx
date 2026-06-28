"use client";
import React, { useState } from "react";
import { useAuthStore, useAppStore } from "@/stores";
import { useTheme } from "@/contexts/ThemeContext";
import useAuthService from "@/api/useAuth.service";
import { useToast } from "@/hooks/use-toast";
import LoginForm from "@/components/auth/LoginForm";
import RegisterForm from "@/components/auth/RegisterForm";
import ButtonCore from "@/components/button";
import {
  UserOutlined,
  MailOutlined,
  LogoutOutlined,
  ProjectOutlined,
  BellOutlined,
  DashboardOutlined,
  LockOutlined,
  CheckCircleOutlined
} from "@ant-design/icons";
import { Avatar, Tag } from "antd";

export default function Home() {
  const { user } = useAuthStore();
  const { theme } = useTheme();
  const { setLoading } = useAppStore();
  const { logout } = useAuthService();
  const toast = useToast();
  const [isRegister, setIsRegister] = useState(false);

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

  // Render dashboard when user is logged in
  if (user) {
    return (
      <div
        className="flex-1 bg-background-secondary overflow-y-auto px-4 py-8 sm:px-6 md:px-8 transition-colors duration-300"
        data-theme={theme}
      >
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-primary to-primary-hover text-white rounded-2xl p-6 md:p-8 shadow-md">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
              Chào mừng quay trở lại, {user.full_name || user.user_name || "Thành viên"}!
            </h1>
            <p className="text-white/80 mt-2 text-sm sm:text-base max-w-xl">
              Hệ thống đã sẵn sàng. Hãy khám phá và quản lý các công cụ, dự án cũng như cài đặt tài khoản của bạn ngay tại đây.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* User Profile Card */}
            <div className="bg-card-bg border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <Avatar
                    size={64}
                    icon={<UserOutlined />}
                    className="bg-primary-hover text-white"
                  />
                  <div>
                    <h2 className="text-xl font-bold text-foreground">
                      {user.full_name || user.user_name}
                    </h2>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-500 mt-1">
                      <CheckCircleOutlined /> Đang hoạt động
                    </span>
                  </div>
                </div>

                <div className="space-y-3.5 text-sm">
                  <div className="flex items-center justify-between border-b border-border pb-2.5">
                    <span className="text-foreground-secondary flex items-center gap-2">
                      <MailOutlined /> Email
                    </span>
                    <span className="font-medium text-foreground truncate max-w-[180px]">
                      {user.email_address || "Chưa cập nhật"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b border-border pb-2.5">
                    <span className="text-foreground-secondary flex items-center gap-2">
                      <DashboardOutlined /> ID
                    </span>
                    <Tag color="blue">{user.id}</Tag>
                  </div>
                  <div className="flex items-center justify-between pb-2">
                    <span className="text-foreground-secondary flex items-center gap-2">
                      <LockOutlined /> Trạng thái bảo mật
                    </span>
                    <span className="text-emerald-500 font-medium">Bảo mật tốt</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-border">
                <ButtonCore
                  onClick={handleLogout}
                  variant="outline"
                  className="flex items-center justify-center gap-2 w-full h-11 text-red-500! hover:text-red-600! hover:bg-red-50 dark:hover:bg-red-950/20"
                >
                  <LogoutOutlined />
                  Đăng xuất tài khoản
                </ButtonCore>
              </div>
            </div>

            {/* Quick Actions & Project Stats */}
            <div className="md:col-span-2 space-y-6">
              {/* Stat Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-card-bg border border-border p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs text-foreground-secondary font-medium uppercase tracking-wider">Lượt truy cập</p>
                      <h3 className="text-2xl font-bold text-foreground mt-1">1,248</h3>
                    </div>
                    <span className="p-2.5 bg-primary/10 text-primary rounded-xl">
                      <ProjectOutlined />
                    </span>
                  </div>
                  <span className="text-xs text-emerald-500 font-medium mt-3 block">+12% so với tháng trước</span>
                </div>

                <div className="bg-card-bg border border-border p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs text-foreground-secondary font-medium uppercase tracking-wider">Thông báo mới</p>
                      <h3 className="text-2xl font-bold text-foreground mt-1">4</h3>
                    </div>
                    <span className="p-2.5 bg-amber-500/10 text-amber-500 rounded-xl">
                      <BellOutlined />
                    </span>
                  </div>
                  <span className="text-xs text-foreground-secondary mt-3 block">Chưa đọc hoặc cần giải quyết</span>
                </div>

                <div className="bg-card-bg border border-border p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs text-foreground-secondary font-medium uppercase tracking-wider">Mức độ hoàn thành</p>
                      <h3 className="text-2xl font-bold text-foreground mt-1">94%</h3>
                    </div>
                    <span className="p-2.5 bg-emerald-500/10 text-emerald-500 rounded-xl">
                      <CheckCircleOutlined />
                    </span>
                  </div>
                  <span className="text-xs text-emerald-500 font-medium mt-3 block">Đạt hiệu suất xuất sắc</span>
                </div>
              </div>

              {/* Quick Actions Panel */}
              <div className="bg-card-bg border border-border p-6 rounded-2xl shadow-sm">
                <h3 className="text-lg font-bold text-foreground mb-4">Lối tắt thao tác nhanh</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a
                    href="#"
                    className="flex items-center gap-3 p-4 border border-border rounded-xl hover:bg-background-secondary transition-colors"
                  >
                    <div className="p-2 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                      <ProjectOutlined />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">Quản lý dự án</h4>
                      <p className="text-xs text-foreground-secondary">Xem và biên soạn dự án hiện tại</p>
                    </div>
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-3 p-4 border border-border rounded-xl hover:bg-background-secondary transition-colors"
                  >
                    <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-lg flex items-center justify-center">
                      <UserOutlined />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">Cập nhật hồ sơ</h4>
                      <p className="text-xs text-foreground-secondary">Thay đổi thông tin cá nhân của bạn</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div
      className="flex-1 bg-background-secondary overflow-y-auto flex items-center justify-center py-8 px-4 sm:px-6 md:py-16 md:px-8 transition-colors duration-300"
      data-theme={theme}
    >
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-16 items-center">
      
        <div className="md:col-span-6 lg:col-span-7 text-center md:text-left flex flex-col justify-center select-none">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-primary font-sans">
            app-base
          </h1>
          <p className="text-xl sm:text-2xl lg:text-3xl mt-4 font-normal text-foreground-secondary leading-normal max-w-lg md:max-w-none mx-auto md:mx-0">
            ptoannf
          </p>
        </div>

        {/* Right Form Card Column */}
        <div className="md:col-span-6 lg:col-span-5 flex flex-col items-center justify-center">
          <div className="w-full max-w-[420px] bg-card-bg rounded-2xl border border-border shadow-lg overflow-hidden transition-all duration-300">
            {isRegister ? (
              <RegisterForm onNavigateToLogin={() => setIsRegister(false)} />
            ) : (
              <LoginForm onNavigateToRegister={() => setIsRegister(true)} />
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
