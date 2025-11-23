import React, { useState } from 'react';

const account_numbers = {
    CBE: "1234",
    BOA: "4567"
}



const Registration = () => {
    const [accountNumber,setaccountNumber] = useState("CBE")

    const [personaldata, setpersonaldata] = useState({
      program_type : '',
      first_name : '',
      last_name : '',
      email : '',
      phone_number : '',
      telegram : '',
      education_level : '',
      
    })
  
    const [acoountData, setaccountData] = useState({
      username : '',
      password : '',
      confirm_password : '',
    })
   

  const handlePersonalChange = (e) => {
      const { name, value } = e.target;
      setpersonaldata(prev => ({
        ...prev,
        [name]: value
      }));
  };

  const handleAccountChange = (e) => {
    const { name, value } = e.target;
    setaccountData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
      e.preventDefault(); // Prevent page reload

      // Log the data (or send to server)
      console.log("Personal Data:", personaldata);
      console.log("Account Data:", acoountData);
      

      // You can also perform validation here
      if (acoountData.password !== acoountData.confirm_password) {
        alert("Passwords do not match!");
        return;
      }

      // Send data to backend API here
      // Example: axios.post("/api/register", { personaldata, acoountData, accountNumber })
     
};


  const onsubmitHandler = () => {
    
  }


  return (
    <div>
      <section id="contact" className="contact section">

        <div className="container" data-aos="fade-up" data-aos-delay="100"></div>

        <div className="container">
          <div className="row justify-content-center" data-aos="fade-up" data-aos-delay="300">
            <div className="col-lg-10">
              <div className="contact-form-wrapper">
                <h2 className="text-center mb-4">Registration Form</h2>

                <form className="php-email-form" onSubmit={handleSubmit}>

                  {/* Course Type */}
                  <h4 className="mb-4">Course Type <span className='text-danger'>*</span></h4>
                  <div className="col-md-6">
                    <div className="form-group">
                      <div className="input-with-icon">
                        <select value={personaldata.program_type} onChange={handlePersonalChange} name="program_type" className="form-control form-select" required >
                          <option value="" disabled>Select Program of Interest</option>
                          <option value="Certificate">Intro To Web Development</option>
                          <option value="Undergraduate">FrontEnd Web Development</option>
                          <option value="Graduate">BackEnd Web Development</option>
                          <option value="Doctoral">FullStack Web Development</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Personal Info */}
                  <h4 className="mb-4">Personal Information <span className='text-danger'>*</span></h4>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <div className="form-group">
                        <div className="input-with-icon">
                          <i className="bi bi-person"></i>
                          <input type="text" className="form-control" value={personaldata.first_name} onChange={handlePersonalChange} name="first_name" placeholder="First Name" required />
                        </div>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="form-group">
                        <div className="input-with-icon">
                          <i className="bi bi-person"></i>
                          <input type="text" className="form-control" value={personaldata.last_name} onChange={handlePersonalChange} name="last_name" placeholder="Last Name" required />
                        </div>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="form-group">
                        <div className="input-with-icon">
                          <i className="bi bi-envelope"></i>
                          <input type="email" className="form-control" name="email" value={personaldata.email} onChange={handlePersonalChange} placeholder="Email Address" required />
                        </div>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="form-group">
                        <div className="input-with-icon">
                          <i className="bi bi-telephone-fill"></i>
                          <input type="text" className="form-control" value={personaldata.phone_number} onChange={handlePersonalChange} name="phone_number" placeholder="Phone Number" required />
                        </div>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="form-group">
                        <div className="input-with-icon">
                          <i className="bi bi-telegram"></i>
                          <input type="text" className="form-control" value={personaldata.telegram} onChange={handlePersonalChange} name="telegram" placeholder="Telegram" required />
                        </div>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="form-group">
                        <div className="input-with-icon">
                          <select value={personaldata.education_level} onChange={handlePersonalChange} name="education_level" className="form-control form-select" required defaultValue="">
                            <option value="" disabled>Education Level</option>
                            <option value="Highschool">High-school</option>
                            <option value="University">University/College</option>
                            <option value="Graduate">Graduated</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Account */}
                  <h4 className="mb-4">Create Account <span className='text-danger'>*</span></h4>
                  <div className="col-md-6">
                      <div className="form-group">
                        <div className="input-with-icon">
                          <i className="bi bi-person"></i>
                          <input type="text" className="form-control" value={personaldata.username} onChange={handleAccountChange} name="username" placeholder="user Name" required />
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <div className="input-with-icon">
                          <i className="bi bi-eye"></i>
                          <input type="password" className="form-control" value={personaldata.password} onChange={handleAccountChange} name="password" placeholder="password" required />
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <div className="input-with-icon">
                          <i className="bi bi-eye"></i>
                          <input type="password" className="form-control" value={personaldata.confirm_password} onChange={handleAccountChange} name="confirm_password" placeholder="confirm password" required />
                        </div>
                      </div>
                    </div>
                  
                  {/* Payment */}
                  <h4 className="mb-4">Payment <span className='text-danger'>*</span></h4>
                  <button className='apply-btn'>Pay Now</button>
                  {/* <div className="payment row">
                    <div className="col-md-7">
                     
                     <div className="col-md-6">
                      <div className="form-group">
                        <div className="input-with-icon">
                          <select name="education" className="form-control form-select" required defaultValue="">
                            <option value="" disabled>Payment Method</option>
                            <option value="bank">bank</option>
                            <option value="telebirr">telebirr</option>
                          </select>
                        </div>
                      </div>
                    </div>

                      <div className="p-4 border border-2 payment-box">
                        <div className="form-group">
                          <label htmlFor="bank-type">Select Bank Type</label>
                          <select name="bank" className="form-control form-select" required defaultValue="" onChange={(e) => setaccountNumber(e.target.value)}>
                            <option value="" disabled>Select Bank</option>
                            <option value="CBE">Commercial Bank of Ethiopia (CBE)</option>
                            <option value="BOA">Bank of Abyssinia (BOA)</option>
                            <option value="Dashen">Dashen Bank</option>
                            <option value="Tsedey">Tsedey Bank</option>
                            <option value="Abay">Abay Bank</option>
                            <option value="Awash">Awash Bank</option>
                          </select>
                        </div>

                        <div className="form-group">
                          <label htmlFor="bank-account">Bank Account Number</label>
                          <p className='account-number'>{account_numbers[accountNumber]}</p>
                        </div>

                        <div className="form-group">
                          <label htmlFor="phone-number">Phone Number</label>
                          <input type="tel" className="form-control" id="phone-number" placeholder="Enter your phone number" />
                        </div>

                        <div className="form-group">
                          <label htmlFor="receipt-number">Receipt Number</label>
                          <input type="text" className="form-control" id="receipt-number" placeholder="Enter your receipt number" />
                        </div>
                      </div>
                    </div>

                    <div className="col-md-4 howto-pay">
                      <h5>How To Pay</h5>
                      <p>If you are in trouble on how to pay, watch the video.</p>
                      <div className="position-relative align-self-start" data-aos="fade-up" data-aos-delay="100">
                        <img src="assets/img/education/campus-10.webp" className="img-fluid" alt="Campus" />
                        <a
                          href="https://www.youtube.com/watch?v=Y7f98aduVJ8"
                          className="glightbox pulsating-play-btn"
                          style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '60px', height: '60px', display: 'inline-block', zIndex: 10 }}
                        >
                          <img src="assets/img/icons/play.svg" alt="Play" />
                        </a>
                      </div>
                    </div>
                  </div> */}

                  {/* Privacy */}
                  <div className="form-check m-3">
                    <input className="form-check-input mt-3" type="checkbox" id="privacyCheck" required />
                    <label className="form-check-label" htmlFor="privacyCheck">
                      By registering, you agree to our <a href="privacy.html" target="_blank" rel="noreferrer">Privacy Policy!</a>
                    </label>
                  </div>

                  <div className="col-12 text-center">
                    <button type="submit" className="btn btn-primary btn-submit">Submit</button>
                  </div>

                </form>
              </div>
            </div>
          </div>
        </div>

      </section>
    </div>
  );
};

export default Registration;
