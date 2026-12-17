import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Loader from 'react-loaders';
import AnimatedLetters from '../AnimatedLetters';
import Logo from './Logo';
import './index.scss';

const Home = () => {
  const [letterClass, setLetterClass] = useState('text-animate');
  const nameArray = Array.from('Abdullah Sattorov');

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setLetterClass('text-animate-hover');
    }, 4000);

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <>
      <div className="container home-page">
        <div className="text-zone">
          <p className="hero-kicker">Applied ML · Research · Inference</p>
          <h1 aria-label="Hi, I'm Abdullah Sattorov">
            <span className={letterClass}>Hi,</span>
            <br />
            <span className={letterClass}>I'm</span>
            <br />
            <AnimatedLetters
              letterClass={letterClass}
              strArray={nameArray}
              idx={15}
            />
          </h1>
          <h2>Machine Learning Engineer &amp; AI Researcher</h2>
          <p className="hero-summary">
            I build reliable ML systems through careful evaluation, calibrated
            predictions, and dependable inference.
          </p>
          <div className="home-actions">
            <Link to="/portfolio" className="flat-button">
              View selected work
            </Link>
            <Link to="/contact" className="flat-button secondary">
              Contact
            </Link>
          </div>
        </div>
        <Logo />
      </div>
      <Loader type="pacman" />
    </>
  );
};

export default Home;
