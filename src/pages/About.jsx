import React from 'react';

const About = () => {
  return (
    <div className="container py-5 text-center">
      <h2 className="fw-bold mb-4">About PetCare Pro</h2>
      <div className="row justify-content-center">
        <div className="col-md-8">
          <p className="lead text-muted">
            This project is part of my final evaluation for Year 3 at WE Applied Technology School. 
            PetCare Pro aims to provide a seamless shopping experience for pet owners using React and modern web technologies.
          </p>
          <div className="alert alert-info mt-4 rounded-4">
            <strong>School:</strong> WE Applied Technology School<br/>
            <strong>Specialization:</strong> Full-Stack Web Development
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;