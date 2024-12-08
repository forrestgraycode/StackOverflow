import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { useState, ChangeEvent, KeyboardEvent } from "react";
import { QuestionsPageQueryFuntionType } from "../../types/functionTypes";
import { useAuth } from "../../tool/AuthContext";

interface HeaderProps {
  search: string;
  setQuestionPage: QuestionsPageQueryFuntionType;
  handleLoginUser: () => void;
  handleUserProfile: () => void;
}

const Header = ({
  search,
  setQuestionPage,
  handleLoginUser,
  handleUserProfile,
}: HeaderProps) => {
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
    <div id="header" className="bg-light py-3 shadow-sm">
      <div className="container-fluid headerContent">
        <div className="d-flex justify-content-between align-items-center">
          <div className="text-start fw-bold fs-4">Fake Stack Overflow</div>

          <div className="flex-grow-1 mx-3 searchBar">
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

          <div className="text-end">
            {user ? (
              <div className="d-flex gap-1">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleUserProfile}
                >
                  Profile
                </button>
                <button
                  type="button"
                  className="button logoutButton"
                  onClick={() => handleLogoutUser(setQuestionPage)}
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="btn btn-primary text-white loginButton"
                onClick={handleLoginUser}
              >
                Login
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
