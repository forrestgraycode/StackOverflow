import "./orderButtonView.css";
import { MessageFunctionType } from "../../../../../types/functionTypes";
import { useState } from "react";

/**
 * Props type for the OrderButton component
 */
interface OrderButtonProps {
  message: string;
  setQuestionOrder: MessageFunctionType;
}

/**
 * Component to render the order buttons of newest, active, and unanswered
 * @param props - message, setQuestionOrder 
 * @returns 
 */
const OrderButton = ({ message, setQuestionOrder }: OrderButtonProps) => {
  const [isSelected, setIsSelected] = useState(false);
  return (
    <button
      className={`btn ${isSelected ? "btn-secondary" : "btn-outline-primary"}`}
      style={{
        transition: "background-color 0.2s ease",
      }}
      onClick={() => setQuestionOrder(message)}
    >
      {message}
    </button>
  );
};

export default OrderButton;
