import React, { useState } from 'react';

const Login = () => {
    const [loginData, setLoginData] = useState({
      username: '',
      password: ''
    });

    const handleChange = (e) => {
      const { name, value } = e.target;
      setLoginData(prev => ({
        ...prev,
        [name]: value
      }));
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      console.log('Login Data:', loginData);

      // Example validation
      if (!loginData.username || !loginData.password) {
        alert("Please fill all fields!");
        return;
      }

      // Send loginData to backend API
      // axios.post('/api/login', loginData)
      //   .then(response => { ... })
      //   .catch(error => { ... });
    };

  return (
    <div>
      {/* <!-- Login --> */}

        <div className="modal fade" id="loginModal" tabIndex="-1" aria-labelledby="loginModalLabel" aria-hidden="true">
          <div className="modal-dialog  py-5">
            <div className="modal-content p-md-3">
              {/* <!-- Modal Header --> */}
               
              <div className="modal-header">
                <h5 className="modal-title fw-800" id="loginModalLabel">Login</h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              {/* <!-- Modal Body --> */}
              <div className="modal-body">
                <form className="login-form" onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="username" className="form-label">Username</label>
                    <input 
                      type="text" 
                      className="form-control p-3" 
                      id="username" 
                      name="username"
                      placeholder="Enter username" 
                      value={loginData.username}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input 
                      type="password" 
                      className="form-control p-3" 
                      id="password" 
                      name="password"
                      placeholder="Enter password" 
                      value={loginData.password}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="text-center">
                    <button type="submit" className="login-btns">Login</button>
                    <p className="pt-3">
                      <a href="#" className="py-5 text-primary">Forget password?</a>
                    </p>
                  </div>
                </form>

              </div>
            </div>
          </div>
        </div>

    </div>
  )
}

export default Login
