import { useEffect, useState } from 'react';
import {
  faDocker,
  faGitAlt,
  faLinux,
  faPython,
  faReact,
  faJsSquare,
} from '@fortawesome/free-brands-svg-icons';
import Loader from 'react-loaders';
import AnimatedLetters from '../AnimatedLetters';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import './index.scss';

const About = () => {
  const [letterClass, setLetterClass] = useState('text-animate');

  useEffect(() => {
    const timeout = setTimeout(() => {
      setLetterClass('text-animate-hover');
    }, 3000);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <>
      <div className="container about-page">
        <div className="text-zone">
          <h1>
            <AnimatedLetters
              letterClass={letterClass}
              strArray={['A', 'b', 'o', 'u', 't', ' ', 'm', 'e']}
              idx={15}
            />
          </h1>
          <div className="interactive-paragraph">
            <p>
              I am an ML Engineer and AI Researcher focused on designing,
              evaluating, and deploying reliable machine learning systems—from
              calibrated clinical models and neuroevolution to production FastAPI
              inference services.
            </p>
            <p align="left">
              My engineering toolkit centers on Python, PyTorch, scikit-learn,
              ONNX Runtime, FastAPI, and Docker, with an emphasis on
              reproducible experiments, rigorous validation without data
              leakage, and clean CI-verified software architecture.
            </p>
            <p>
              I enjoy turning research ideas into measurable, maintainable
              systems and collaborating across open-source and applied AI
              teams.
            </p>
          </div>
        </div>

        <div className="stage-cube-cont">
          <div className="cubespinner">
            <div className="face1">
              <FontAwesomeIcon icon={faPython} color="#3776AB" />
            </div>
            <div className="face2">
              <FontAwesomeIcon icon={faDocker} color="#2496ED" />
            </div>
            <div className="face3">
              <FontAwesomeIcon icon={faLinux} color="#FCC624" />
            </div>
            <div className="face4">
              <FontAwesomeIcon icon={faReact} color="#5ED4F4" />
            </div>
            <div className="face5">
              <FontAwesomeIcon icon={faJsSquare} color="#EFD81D" />
            </div>
            <div className="face6">
              <FontAwesomeIcon icon={faGitAlt} color="#EC4D28" />
            </div>
          </div>
        </div>
      </div>
      <Loader type="pacman" />
    </>
  );
};

export default About;
