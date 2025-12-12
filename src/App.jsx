import React from 'react';

//this code is for the landing page for my movie search task 1
function LandingPage() {
  return (
    <div className="landing-container">
      <header className="main-header">
        <h1>!THE MULTIVERSE OF MOVIES!
          <img src="../../public/med_eternals_ver3.jpg"/>
        </h1>
        <p className="tagline">
          A gateway to cinematic treasures.
        </p>
      </header>
      
      <main className="main-content">
        <p>
          Maximum Viewing Entertainment.
        </p>
        <button className="watch-more-button">
          Watch More &rarr;
        </button>
      </main>
      
      <footer className="main-footer">
        <p>&copy; 2024 Multiverse Of Movies</p>
      </footer>
    </div>
  );
}

export default LandingPage;