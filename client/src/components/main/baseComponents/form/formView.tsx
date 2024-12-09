import React, { ReactNode } from "react";
import "./formView.css";

/**
 * A props type for the form component
 */
interface FormProps {
  children: ReactNode;
}

/**
 * Component to render a form
 * @param children A variable length list of react nodes to render
 * @returns void
 */
const Form: React.FC<FormProps> = ({ children }) => {
  return <div className="form">{children}</div>;
};

export default Form;
