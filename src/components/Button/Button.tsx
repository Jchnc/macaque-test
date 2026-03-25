import React from "react";

const variants = {
  primary: "bg-mc-primary text-white hover:opacity-90",
  secondary: "bg-mc-neutral-700 text-white hover:bg-mc-neutral-600",
  outline:
    "border border-mc-neutral-400 text-mc-neutral-200 hover:bg-mc-neutral-700",
  ghost: "text-mc-neutral-200 hover:bg-mc-neutral-700",
} as const;

const sizes = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
} as const;

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`
        inline-flex items-center justify-center
        font-medium rounded-[2.78px]
        cursor-pointer
        transition-colors duration-200
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-mc-primary
        disabled:opacity-50 disabled:pointer-events-none
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
