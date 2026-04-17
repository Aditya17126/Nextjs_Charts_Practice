import * as React from "react";
import { Input as BaseInput } from "@base-ui/react/input";

import { withClassName } from "@/lib/utils";

import styles from "./input.module.css";

export function Input({
  className,
  ...props
}: React.ComponentProps<typeof BaseInput>) {
  return <BaseInput className={withClassName(styles.input, className)} {...props} />;
}
