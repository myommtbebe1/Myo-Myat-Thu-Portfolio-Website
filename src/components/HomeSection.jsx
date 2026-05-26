import React from 'react';

export default function HomeSection() {
  return (
    <section id="home">
      <div className="container">
        <div className="row home-hero-row px-3 px-md-5">
          <div className="col-md-6 text-center home-photo-col home-photo-slide-down">
            <img
              src="/image/myphoto.png"
              className="home-photo"
              alt="Myo Myat Thu"
            />
          </div>
          <div className="col-md-6 order-md-first home-intro-up home-intro-col">
            <p className="text-muted">Hello I am</p>
            <h1 className="text-danger text-uppercase fw-bold">Frontend Developer and Graphic Desinger</h1>
            <h2 className="text-secondary">Myo Myat Thu</h2>
            <p className="text-muted">
              I am a Frontend Developer skilled in Html, Css, JavaScript, React, and Vue.js with additional
              expertise in creative tools such as Figma, Photoshop, Illustrator, and Blender.
            </p>
            <a href="#projects"><button className="btn btn-danger text-white rounded shadow-sm">My Work</button></a>
          </div>
        </div>
      </div>
    </section>
  );
}
