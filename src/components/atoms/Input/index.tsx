import {FC} from "react";
import {clsx} from "clsx";

const Input: FC<React.InputHTMLAttributes<HTMLInputElement>> = ({ className, ...props }) => (
    <input className={clsx("form-input", className)} {...props} />
);

export default Input;