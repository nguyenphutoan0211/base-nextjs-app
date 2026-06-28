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

interface RegisterFormData {
  user_name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface RegisterFormProps {
  onNavigateToLogin?: () => void;
}

const RegisterForm = ({ onNavigateToLogin }: RegisterFormProps) => {
  const { signup, siginWithGoogle, login } = useAuthService();
  const { setLoading } = useAppStore();
  const toast = useToast();
  const router = useRouter();
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>({
    defaultValues: {
      user_name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const password = watch("password");

  const onSubmit = async (data: RegisterFormData) => {
    setLoading(true);
    try {
      const response = await signup({
        full_name: data.user_name,
        user_name: data.user_name,
        email: data.email,
        password: data.password,
      });

      if (response.statusCode === 200) {
        await login({ email: data.email, password: data.password });
        toast.showByCode(TOAST_KEYS.LOGIN, TOAST_CODES.SUCCESS);
        router.push("/");
      } else {
        toast.showByCode(TOAST_KEYS.LOGIN, TOAST_CODES.SUCCESS);
      }
    } catch (error) {
      console.error("Registration error:", error);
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
      console.error("Lỗi đăng ký Google:", error);
    } finally {
      setLoading(false);
    }
  };

  const navigateToLogin = () => {
    if (onNavigateToLogin) {
      onNavigateToLogin();
    } else {
      router.push("?login");
    }
  };

  return (
    <div className="px-6 py-6 sm:px-8">
      <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 text-foreground">
        Đăng ký tài khoản
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Username Field */}
        <div>
          <label className="block text-sm font-medium text-foreground-secondary mb-1.5">
            Tên đăng nhập
          </label>
          <Controller
            name="user_name"
            control={control}
            rules={{
              required: "Tên đăng nhập là bắt buộc",
              minLength: {
                value: 3,
                message: "Tên đăng nhập phải từ 3 ký tự trở lên",
              },
            }}
            render={({ field }) => (
              <Input
                {...field}
                placeholder="Nhập tên đăng nhập"
                size="large"
                status={errors.user_name ? "error" : ""}
                className="rounded-lg bg-input-bg text-foreground border-input-border"
              />
            )}
          />
          {errors.user_name && (
            <span className="text-red-500 text-xs mt-1 block">
              {errors.user_name.message}
            </span>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label className="block text-sm font-medium text-foreground-secondary mb-1.5">
            Email
          </label>
          <Controller
            name="email"
            control={control}
            rules={{
              required: "Email là bắt buộc",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Email không hợp lệ",
              },
            }}
            render={({ field }) => (
              <Input
                {...field}
                placeholder="Nhập email"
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
                value: 6,
                message: "Mật khẩu phải có ít nhất 6 ký tự",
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
        </div>

        {/* Confirm Password Field */}
        <div>
          <label className="block text-sm font-medium text-foreground-secondary mb-1.5">
            Nhập lại mật khẩu
          </label>
          <Controller
            name="confirmPassword"
            control={control}
            rules={{
              required: "Vui lòng nhập lại mật khẩu",
              validate: (value) => value === password || "Mật khẩu không khớp",
            }}
            render={({ field }) => (
              <Input.Password
                {...field}
                placeholder="Nhập lại mật khẩu"
                size="large"
                status={errors.confirmPassword ? "error" : ""}
                className="rounded-lg bg-input-bg text-foreground border-input-border"
              />
            )}
          />
          {errors.confirmPassword && (
            <span className="text-red-500 text-xs mt-1 block">
              {errors.confirmPassword.message}
            </span>
          )}
        </div>

        {/* Register Button */}
        <ButtonCore type="submit">Đăng ký</ButtonCore>

        {/* Login Link */}
        <div className="text-center text-sm">
          <span className="text-foreground-secondary">Đã có tài khoản? </span>
          <button
            type="button"
            onClick={navigateToLogin}
            className="text-primary font-medium hover:underline cursor-pointer"
          >
            Đăng nhập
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
        Bằng cách đăng ký, bạn đồng ý với{" "}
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

export default RegisterForm;
