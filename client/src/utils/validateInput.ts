import { User } from "../types/entityTypes";

/**
 * A helper function that validates a form input string
 * @param value the input form value
 * @param errSetter the setter function for the err value if the value is invalid
 * @param setValid the setter function for the valid state of the form function
 * @param errText the error text to set if the value is invalid
 * @returns 
 */
export const validateInput = (
  value: string | User | null,
  errSetter: React.Dispatch<React.SetStateAction<string>>,
  errText: string
) => {
    console.log("value: ", value);
    if (!value) { 
        console.log("we get here"); 
        errSetter(errText);
        return false;
    }
};
