import React from "react";

interface ContainerProps {
  children: React.ReactNode;
  size?: "reading" | "narrow" | "default";
  className?: string;
}

const sizeClasses: Record<NonNullable<ContainerProps["size"]>, string> = {
  reading: "max-w-3xl",
  narrow: "max-w-5xl",
  default: "max-w-7xl",
};

export default function Container({
  children,
  size = "default",
  className = "",
}: ContainerProps) {
  return (
    <div
      className={`${sizeClasses[size]} mx-auto px-4 sm:px-6 lg:px-8 ${className}`.trim()}
    >
      {children}
    </div>
  );
}
