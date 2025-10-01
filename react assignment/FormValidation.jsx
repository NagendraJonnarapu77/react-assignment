import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';

const FormValidation = () => {
    const [firstName, setFirstName] = useState("")
    const [lastName, setLastName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [errors, setErrors] = useState({})
    const [success, setSuccess] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = {};
        setSuccess(false);



        // First Name Validation
        if (!firstName.trim()) {
            newErrors.firstName = "First name should have atleeast 3char!";
        } else if (firstName.trim().length < 3) {
            newErrors.firstName = "First name should have atleeast 3char";
        }

        // Last Name Validation
        if (!lastName.trim()) {
            newErrors.lastName = "Last name should have atleeast 1char!";
        } else if (lastName.trim().length < 1) {
            newErrors.lastName = "Last name should have atleeast 1char";
        }

        //  Email Validation
        if (!email.trim()) {
            newErrors.email = "Email is required!";
        } else if (!email.includes('@')) {
            newErrors.email = 'Enter a valid email address';
        }
        
        // Password Validation
        if (!password) {
            newErrors.password = 'Password is required!';
        } else if (password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            setSuccess(true);
            setEmail('');
            setPassword('');
        }
    }

    return (
        <div className="container mt-5">
            <form onSubmit={handleSubmit}>
                <h1 className="mb-4">LOGIN FORM</h1>

                {/* First Name */}
                <div className="form-floating mb-3 w-50">
                    <input
                        type="text"
                        value={firstName}
                        className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                        id="floatingFirstName"
                        placeholder="First Name"
                        onChange={(e) => setFirstName(e.target.value)}
                    />
                    <label htmlFor="floatingFirstName">First Name</label>
                    {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
                </div>

                {/* Last Name */}
                <div className="form-floating mb-3 w-50">
                    <input
                        type="text"
                        value={lastName}
                        className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                        id="floatingLastName"
                        placeholder="Last Name"
                        onChange={(e) => setLastName(e.target.value)}
                    />
                    <label htmlFor="floatingLastName">Last Name</label>
                    {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
                </div>
                
                {/* Email */}
                <div className="form-floating mb-3 w-50">
                    <input
                        type="email"
                        value={email}
                        className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                        id="floatingInput"
                        placeholder="name@example.com"
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <label htmlFor="floatingInput">Email address</label>
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>

                {/* Password */}
                <div className="form-floating w-50">
                    <input
                        type="password"
                        value={password}
                        className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                        id="floatingPassword"
                        placeholder="Password"
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <label htmlFor="floatingPassword">Password</label>
                    {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                </div>

                {/* Submit */}
                <button type="submit" className="btn btn-primary w-50 mt-4">
                    Submit
                </button>

                {/* Success Message */}
                {success && (
                    <div className="alert alert-success mt-3 w-50">
                        Login Successfully!
                    </div>
                )}
            </form>
        </div>
    )
}

export default FormValidation
