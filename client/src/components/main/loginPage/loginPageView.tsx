import { useLoginUser } from "../../../hooks/useLoginUser";
import 'bootstrap/dist/css/bootstrap.min.css';
import './loginPageView.css';

/**
 * A props type for the login page
 */
interface LoginPageViewProps {
    handleSuccessfulLogin: () => void
    handleSignupView: () => void
  }

/**
 * A component that renders the login form components
 * @param props An object containing functions to execute the login or reroute to the sign up page
 * @returns void
 */
const LoginPageView: React.FC<LoginPageViewProps> = (props: LoginPageViewProps) => {
    const { username, handleSetUsername, password, handleSetPassword, usernameErr, passwordErr, handleLogin } = useLoginUser();
    const  { handleSuccessfulLogin, handleSignupView } = props;
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="text-center mb-4">Login</h2>
              <form
                onSubmit={(e) => {
                    e.preventDefault();
                    handleLogin(handleSuccessfulLogin);
                }}
              >
                <div className="mb-3">
                  <label htmlFor="username" className="form-label">
                    Username
                  </label>
                  <input
                    type="text"
                    id="username"
                    className={`form-control ${
                      usernameErr ? "is-invalid" : ""
                    }`}
                    value={username}
                    onChange={(e) => handleSetUsername(e)}
                    placeholder="Enter your username"
                  />
                  {usernameErr && (
                    <div className="invalid-feedback">{usernameErr}</div>
                  )}
                </div>
                <div className="mb-3">
                  <label htmlFor="password" className="form-label">
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    className={`form-control ${
                      passwordErr ? "is-invalid" : ""
                    }`}
                    value={password}
                    onChange={(e) => handleSetPassword(e)}
                    placeholder="Enter your password"
                  />
                  {passwordErr && (
                    <div className="invalid-feedback">{passwordErr}</div>
                  )}
                </div>
                <div className="d-grid">
                  <button type="submit" id="login" className="btn btn-primary">
                    Login
                  </button>
                </div>
              </form>
              <div className="mt-3 text-center">
                <p>
                  Dont have an account?{" "}
                  <button onClick={handleSignupView} className="text-decoration-none">
                    Sign up here
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPageView;
