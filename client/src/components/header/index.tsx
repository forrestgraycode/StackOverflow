import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { useState, ChangeEvent, KeyboardEvent } from "react";
import { QuestionsPageQueryFuntionType } from "../../types/functionTypes";
import { useAuth } from "../../tool/AuthContext";

interface HeaderProps {
  search: string;
  setQuestionPage: QuestionsPageQueryFuntionType;
  handleLoginUser: () => void;
}

const Header = ({ search, setQuestionPage, handleLoginUser }: HeaderProps) => {
  const [val, setVal] = useState<string>(search);
  const { user, handleLogoutUser } = useAuth();

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setVal(e.target.value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      setQuestionPage(e.currentTarget.value, "Search Results");
    }
  };

  return (
    <header id="header" className="bg-light py-3 shadow-sm">
      <div className="container">
        <div className="row align-items-center">
          {/* Logo/Brand */}
          <div className="col-3">
            <div className="text-start fw-bold fs-4">Fake Stack Overflow</div>
          </div>

          {/* Search Bar */}
          <div className="col-6">
            <input
              id="searchBar"
              className="form-control"
              placeholder="Search ..."
              type="text"
              value={val}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
            />
          </div>

          {/* Login/Logout Button */}
          <div className="col-3 text-end">
            {user ? (
              <button
                type="button"
                className="button logoutButton"
                onClick={handleLogoutUser}
              >
                Logout
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary text-white"
                onClick={handleLoginUser}
              >
                Login
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
