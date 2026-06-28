import React from "react";

interface ButtonCoreProps extends React.ComponentPropsWithoutRef<"button"> {
  variant?: "primary" | "outline" | "bg-transparent" | "border";
}

const ButtonCore = ({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonCoreProps) => {
  const customClassName =
    `button-core btn-${variant}` + (className ? ` ${className}` : "");
  return (
    <button className={customClassName} {...props}>
      {children}
    </button>
  );
};

export default ButtonCore;
