"use client";
import React from "react";
import { Modal } from "antd";
import { useSearchParams, useRouter } from "next/navigation";
import { CloseOutlined } from "@ant-design/icons";
import LoginForm from "../auth/LoginForm";
import RegisterForm from "../auth/RegisterForm";

const Auth = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const isLogin = searchParams.get("login") !== null;
  const isRegister = searchParams.get("register") !== null;

  const handleClose = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("login");
    params.delete("register");
    const newQuery = params.toString();
    router.push(newQuery ? `?${newQuery}` : window.location.pathname);
  };

  return (
    <Modal
      open={isLogin || isRegister}
      footer={null}
      title={null}
      centered
      closable={false}
      width={450}
      className="auth-modal"
    >
      <div className="relative">
        <button
          onClick={handleClose}
          className="absolute -top-2 -right-2 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
        >
          <CloseOutlined className="text-gray-600" />
        </button>
        {isRegister && <RegisterForm />}
        {isLogin && <LoginForm />}
      </div>
    </Modal>
  );
};

export default Auth;
