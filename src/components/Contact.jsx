import React, { Component } from 'react'

export class Contact extends Component {
  render() {
    return (
        <>
      <div className="container-form">
        <h2>We’d love to hear from you! Whether you have a question, feedback, or need assistance, feel free to reach out to us</h2>

        <form action="/" id="contact">

            <input type="text" name="name" id="name" placeholder="Enter your name"/>
            <input type="text" name="age" id="age" placeholder="Enter your age"/>

            <div className="gender-container">
                <label>Gender:</label>
                <input type="radio" name="gender"/>Male
                <input type="radio" name="gender"/>Female
            </div>

            <input type="email" name="email" id="email" placeholder="Enter your Email Address"/>
            <textarea name="address" id="address" cols="30" rows="7" placeholder="Enter your address"></textarea>
            <textarea name="more" id="more" cols="30" rows="7" placeholder="Your Concern / Feedback"></textarea>

            <div className="btn_container">
            <button className="btn-1" type="reset" name="Reset Now">Reset</button>
            <button className="btn-1">Submit</button>
            </div>

            </form>
            </div>

       <div>
            <footer>
             <p>Copyright &copy; 2024 Cougar Clothing. All rights reserved.</p>
            </footer>
      </div>

      </>
    )
  }
}

export default Contact
