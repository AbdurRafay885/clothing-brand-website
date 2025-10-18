import React, { Component } from 'react'

export class Home extends Component {
  render() {
    return (
        <main className="hero">
        <div className="container1">

      <div className="content">
        <h1>YOUR FEET DESERVES THE BEST!</h1>
        <p>Experience comfort and style like never before with shoes designed to move with you. Whether it's for work or play, each step feels effortless and confident.</p>
      </div>

      <div className="image">
        <img src="Shoe Image.png" alt="Shoe" />
        <img className="shoe" src="Shoe1 image.png" alt="Shoe" />
      </div>

      <div className="shopping">
        <p>Available At!</p>
      </div>

      <div className="brand-icons">
        <img src="Daraz-Logo-removebg-preview.png" alt="Daraz" />
        <img src="Amazon-Logo-07-removebg-preview.png" alt="Amazon" />
      </div>

      <div className="buttons">
        <button className="btn center">Shop Now</button>
        <button className="btn category center">Category</button>
      </div>

      </div>

      </main>
    )
  }
}

export default Home
