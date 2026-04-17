import * as React from "react";
import { Button as BaseButton } from "@base-ui/react/button";

import { withClassName } from "@/lib/utils";

import styles from "./button.module.css";

const variantClasses = {
  default: styles.default,
  secondary: styles.secondary,
  outline: styles.outline,
  ghost: styles.ghost,
} as const;

const sizeClasses = {
  default: styles.defaultSize,
  sm: styles.sm,
  lg: styles.lg,
  icon: styles.icon,
} as const;

export type ButtonProps = React.ComponentProps<typeof BaseButton> & {
  variant?: keyof typeof variantClasses;
  size?: keyof typeof sizeClasses;
};

export function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonProps) {
  return (
    <BaseButton
      className={withClassName(
        `${styles.button} ${variantClasses[variant]} ${sizeClasses[size]}`,
        className,
      )}
      {...props}
    />
  );
}
