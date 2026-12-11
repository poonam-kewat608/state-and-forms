import { useState } from "react";
import "./App.css";

const initialData = {
name: "",
email: "",
dob: "",
phone: "",
course: "",
password: "",
confirmPassword: "",
};

function App() {
const [formData, setFormData] = useState(initialData);
const [submitted, setSubmitted] = useState(false);

const [showPassword, setShowPassword] = useState(false);

const today = new Date().toLocaleDateString("en-CA");

const errors = {
name:
formData.name.trim().length < 3
? "Name must contain at least 3 characters"
: "",

email:
  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ? "Enter a valid email address"
    : "",

dob:
  !formData.dob || formData.dob > today
    ? "Please enter a valid date of birth"
    : "",

phone:
  !/^[6-9]\d{9}$/.test(formData.phone)
    ? "Enter a valid 10-digit mobile number"
    : "",

course:
  !formData.course ? "Please select a course" : "",

password:
  !/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(formData.password)
    ? "Use at least 8 characters with letters and numbers"
    : "",

confirmPassword:
  formData.confirmPassword !== formData.password
    ? "Passwords do not match"
    : "",

};

const isValid =
formData.name.trim().length >= 3 &&
/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) &&
formData.dob !== "" &&
formData.dob <= today &&
/^[6-9]\d{9}$/.test(formData.phone) &&
formData.course !== "" &&
/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(formData.password) &&
formData.confirmPassword === formData.password;

const handleChange = (e) => {
const { name, value } = e.target;

setFormData((prev) => ({
  ...prev,
  [name]: value,
}));

setSubmitted(false);

};

const passwordStrength = () => {
const password = formData.password;

if (!password) return "";

if (
  password.length >= 8 &&
  /[A-Za-z]/.test(password) &&
  /\d/.test(password) &&
  /[^A-Za-z0-9]/.test(password)
) {
  return "Strong";
}

if (password.length >= 8 && /[A-Za-z]/.test(password) && /\d/.test(password)) {
  return "Good";
}

return "Weak";

};

const handleSubmit = (e) => {
e.preventDefault();

if (isValid) {
  setSubmitted(true);
}

};

const handleReset = () => {
setFormData(initialData);
setSubmitted(false);
setShowPassword(false);
};

return (
<div className="page">
<div className="form-container">

    <div className="form-icon">🎓</div>

    <h1>Student Registration</h1>

    <p className="subtitle">
      Create your student account
    </p>

    {submitted ? (
      <div className="success-box">
        <div className="success-icon">✓</div>

        <h2>Registration Successful!</h2>

        <p>Welcome, {formData.name}!</p>
        <p>Your course: {formData.course}</p>

        <button onClick={handleReset}>
          Register Another Student
        </button>
      </div>
    ) : (
      <form onSubmit={handleSubmit} noValidate>

        <label>Full Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={handleChange}
        />
        {formData.name && errors.name && (
          <p className="error">⚠ {errors.name}</p>
        )}

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          placeholder="example@gmail.com"
          value={formData.email}
          onChange={handleChange}
        />
        {formData.email && errors.email && (
          <p className="error">⚠ {errors.email}</p>
        )}

        <label>Date of Birth</label>
        <input
          type="date"
          name="dob"
          max={today}
          value={formData.dob}
          onChange={handleChange}
        />
        {formData.dob && errors.dob && (
          <p className="error">⚠ {errors.dob}</p>
        )}

        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          placeholder="Enter 10-digit mobile number"
          maxLength="10"
          value={formData.phone}
          onChange={handleChange}
        />
        {formData.phone && errors.phone && (
          <p className="error">⚠ {errors.phone}</p>
        )}

        <label>Select Course</label>
        <select
          name="course"
          value={formData.course}
          onChange={handleChange}
        >
          <option value="">Choose your course</option>
          <option value="B.Tech CSE">B.Tech CSE</option>
          <option value="B.Tech IT">B.Tech IT</option>
          <option value="BCA">BCA</option>
          <option value="MCA">MCA</option>
          <option value="BBA">BBA</option>
        </select>
        {formData.course && errors.course && (
          <p className="error">⚠ {errors.course}</p>
        )}

        <label>Password</label>

        <div className="password-box">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Create a password"
            value={formData.password}
            onChange={handleChange}
          />

          <button
            type="button"
            className="toggle-password"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        {formData.password && (
          <p className="strength">
            Password Strength: {passwordStrength()}
          </p>
        )}

        {formData.password && errors.password && (
          <p className="error">⚠ {errors.password}</p>
        )}

        <label>Confirm Password</label>
        <input
          type={showPassword ? "text" : "password"}
          name="confirmPassword"
          placeholder="Confirm your password"
          value={formData.confirmPassword}
          onChange={handleChange}
        />

        {formData.confirmPassword && errors.confirmPassword && (
          <p className="error">⚠ {errors.confirmPassword}</p>
        )}

        <button
          type="submit"
          className="submit-btn"
          disabled={!isValid}
        >
          Register Now →
        </button>

        <button
          type="button"
          className="reset-btn"
          onClick={handleReset}
        >
          Reset Form
        </button>

        <p className="footer-text">
          Student Registration Portal | 2026
        </p>

      </form>
    )}
  </div>
</div>

);
}

export default App;