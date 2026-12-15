import { useEffect, useRef } from 'react';
import gsap from 'gsap-trial';
import LogoS from '../../../assets/images/logo-icon3.png';
import './index.scss';

const Logo = () => {
  const bgRef = useRef(null);
  const solidLogoRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        duration: 1,
        opacity: 1,
      });

      gsap.fromTo(
        solidLogoRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          delay: 1.5,
          duration: 2,
        }
      );
    }, bgRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="logo-container" ref={bgRef}>
      <img
        className="solid-logo"
        ref={solidLogoRef}
        src={LogoS}
        alt="Abdullah Sattorov ML Engineer emblem"
      />
    </div>
  );
};

export default Logo;
