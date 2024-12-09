import { useSignupUser } from "../../hooks/useSignupUser";
import "bootstrap/dist/css/bootstrap.min.css";

/**
 * A props type for the signup page
 */
interface SignupPageViewProps {
  handleSuccessfulSignup: () => void;
}

/**
 * A form view component for signing up a new user
 * @param props A props object containing a function to reroute the user after a successful signup
 * @returns void
 */
const SignupPageView: React.FC<SignupPageViewProps> = (props: SignupPageViewProps) => {
  const {
    username,
    setUsername,
    email,
    setEmail,
    passwordOne,
    setPasswordOne,
    passwordTwo,
    setPasswordTwo,
    usernameErr,
    emailErr,
    passwordOneErr,
    passwordTwoErr,
    handleSignup,
  } = useSignupUser();

  const { handleSuccessfulSignup } = props;

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="text-center mb-4">Sign Up</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSignup(handleSuccessfulSignup);
                }}
              >
                <div className="mb-3">
                  <label htmlFor="username" className="form-label">
                    Username
                  </label>
                  <input
                    type="text"
                    id="username"
                    className={`form-control ${usernameErr ? "is-invalid" : ""}`}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your username"
                  />
                  {usernameErr && <div className="invalid-feedback">{usernameErr}</div>}
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className={`form-control ${emailErr ? "is-invalid" : ""}`}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                  />
                  {emailErr && <div className="invalid-feedback">{emailErr}</div>}
                </div>

                <div className="mb-3">
                  <label htmlFor="passwordOne" className="form-label">
                    Password
                  </label>
                  <input
                    type="password"
                    id="passwordOne"
                    className={`form-control ${passwordOneErr ? "is-invalid" : ""}`}
                    value={passwordOne}
                    onChange={(e) => setPasswordOne(e.target.value)}
                    placeholder="Enter your password"
                  />
                  {passwordOneErr && <div className="invalid-feedback">{passwordOneErr}</div>}
                </div>

                <div className="mb-3">
                  <label htmlFor="passwordTwo" className="form-label">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    id="passwordTwo"
                    className={`form-control ${passwordTwoErr ? "is-invalid" : ""}`}
                    value={passwordTwo}
                    onChange={(e) => setPasswordTwo(e.target.value)}
                    placeholder="Confirm your password"
                  />
                  {passwordTwoErr && <div className="invalid-feedback">{passwordTwoErr}</div>}
                </div>

                <div className="d-grid mb-4">
                  <button type="submit" id="signup" className="btn btn-primary">
                    Sign Up
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPageView;
