import {FC} from "react";
import {clsx} from "clsx";

const Textarea: FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = ({ className, ...props }) => (
    <textarea className={clsx("form-input resize-none", className)} {...props} />
);

export default Textarea;