import React from "react";
import { Input, Divider } from "antd";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import ButtonCore from "@/components/button";
import GoogleIcon from "@/icons/google";
import useAuthService from "@/api/useAuth.service";
import { useToast } from "@/hooks/use-toast";
import { useAppStore } from "@/stores";
import { TOAST_KEYS, TOAST_CODES } from "@/config/toast-messages";

interface LoginFormData {
  email: string;
  password: string;
}

interface LoginFormProps {
  onNavigateToRegister?: () => void;
}

const LoginForm = ({ onNavigateToRegister }: LoginFormProps) => {
  const { login, siginWithGoogle } = useAuthService();
  const { setLoading } = useAppStore();
  const toast = useToast();
  const router = useRouter();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    defaultValues: {
      email: "ngtoan554@gmail.com",
      password: "1",
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);
    try {
      const payload = {
        password: data.password,
        email: data.email.includes("@") ? data.email : undefined,
        user_name: !data.email.includes("@") ? data.email : undefined,
      };
      const response = await login(payload);
      console.log("🚀 ~ onSubmit ~ response:", response);
      if (response) {
        toast.showByCode(TOAST_KEYS.LOGIN, TOAST_CODES.SUCCESS);
        router.push("/");
      } else {
        toast.showByCode(TOAST_KEYS.LOGIN, TOAST_CODES.UNPROCESSABLE);
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.showByCode(TOAST_KEYS.LOGIN, TOAST_CODES.UNPROCESSABLE);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const user = await siginWithGoogle();
      if (!user) {
        toast.error("Đăng nhập không thành công");
        throw new Error("Đăng nhập không thành công");
      } else {
        toast.success("Đăng nhập thành công!");
        router.push("/");
      }
    } catch (error) {
      setLoading(false);
      console.error("Lỗi đăng nhập Google:", error);
    } finally {
      setLoading(false);
    }
  };

  const navigateToRegister = () => {
    if (onNavigateToRegister) {
      onNavigateToRegister();
    } else {
      router.push("?register");
    }
  };

  return (
    <div className="px-6 py-6 sm:px-8">
      <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 text-foreground">
        Chào mừng quay lại
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Email Field */}
        <div>
          <label className="block text-sm font-medium text-foreground-secondary mb-1.5">
            Email hoặc tên đăng nhập
          </label>
          <Controller
            name="email"
            control={control}
            rules={{
              required: "Email hoặc tên đăng nhập là bắt buộc",
            }}
            render={({ field }) => (
              <Input
                {...field}
                placeholder="Nhập email hoặc tên đăng nhập"
                size="large"
                status={errors.email ? "error" : ""}
                className="rounded-lg bg-input-bg text-foreground border-input-border"
              />
            )}
          />
          {errors.email && (
            <span className="text-red-500 text-xs mt-1 block">
              {errors.email.message}
            </span>
          )}
        </div>

        {/* Password Field */}
        <div>
          <label className="block text-sm font-medium text-foreground-secondary mb-1.5">
            Mật khẩu
          </label>
          <Controller
            name="password"
            control={control}
            rules={{
              required: "Mật khẩu là bắt buộc",
              minLength: {
                value: 1,
                message: "Mật khẩu phải có ít nhất 1 ký tự",
              },
            }}
            render={({ field }) => (
              <Input.Password
                {...field}
                placeholder="Nhập mật khẩu"
                size="large"
                status={errors.password ? "error" : ""}
                className="rounded-lg bg-input-bg text-foreground border-input-border"
              />
            )}
          />
          {errors.password && (
            <span className="text-red-500 text-xs mt-1 block">
              {errors.password.message}
            </span>
          )}
          <div className="text-right mt-2">
            <a
              href="#"
              className="text-sm text-foreground-muted hover:text-primary transition-colors"
            >
              Quên mật khẩu?
            </a>
          </div>
        </div>

        {/* Login Button */}
        <ButtonCore type="submit">Đăng nhập</ButtonCore>

        {/* Register Link */}
        <div className="text-center text-sm">
          <span className="text-foreground-secondary">Chưa có tài khoản? </span>
          <button
            type="button"
            onClick={navigateToRegister}
            className="text-primary font-medium hover:underline cursor-pointer"
          >
            Đăng ký
          </button>
        </div>
      </form>

      {/* Divider */}
      <Divider className="my-5">
        <span className="text-foreground-muted text-sm">Hoặc</span>
      </Divider>

      {/* Google Login Button */}
      <ButtonCore
        onClick={handleGoogleLogin}
        variant="border"
        className="flex items-center gap-2 justify-center border-border hover:bg-background-secondary"
      >
        <GoogleIcon />
        Tiếp tục với Google
      </ButtonCore>

      {/* Terms and Privacy */}
      <p className="text-xs text-center text-foreground-muted mt-5 leading-relaxed">
        Bằng cách đăng nhập, bạn đồng ý với{" "}
        <a href="#" className="text-foreground hover:text-primary underline">
          Điều khoản
        </a>{" "}
        và các{" "}
        <a href="#" className="text-foreground hover:text-primary underline">
          Chính sách bảo mật
        </a>{" "}
        của chúng tôi.
      </p>
    </div>
  );
};

export default LoginForm;
