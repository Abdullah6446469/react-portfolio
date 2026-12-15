import { useEffect, useRef, useState } from 'react';
import Loader from 'react-loaders';
import emailjs from '@emailjs/browser';
import AnimatedLetters from '../AnimatedLetters';
import './index.scss';

const EMAILJS_SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID || '';
const EMAILJS_TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID || '';
const EMAILJS_PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY || '';

const Contact = () => {
  const [letterClass, setLetterClass] = useState('text-animate');
  const [statusMessage, setStatusMessage] = useState('');
  const form = useRef(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setLetterClass('text-animate-hover');
    }, 3000);
    return () => clearTimeout(timeout);
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      const formData = new FormData(form.current);
      const subject = encodeURIComponent(formData.get('subject') || 'Portfolio Inquiry');
      const body = encodeURIComponent(
        `From: ${formData.get('form_name')} (${formData.get('form_email')})\n\n${formData.get('message')}`
      );
      window.location.href = `mailto:abdullahsattorovv@gmail.com?subject=${subject}&body=${body}`;
      setStatusMessage('Opening your email client to send the message.');
      return;
    }

    emailjs
      .sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        form.current,
        EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setStatusMessage('Message sent successfully.');
          form.current.reset();
        },
        (error) => {
          console.error('Error sending email:', error);
          setStatusMessage('Failed to send message. Please email abdullahsattorovv@gmail.com directly.');
        }
      );
  };

  return (
    <>
      <div className="container contact-page">
        <div className="text-zone">
          <h1>
            <AnimatedLetters
              letterClass={letterClass}
              strArray={['C', 'o', 'n', 't', 'a', 'c', 't', ' ', 'm', 'e']}
              idx={15}
            />
          </h1>
          <p>
            Open to ML Engineer and AI Researcher roles as well as applied AI
            engineering collaborations. Reach out using the form below or
            directly at abdullahsattorovv@gmail.com.
          </p>
          <div className="contact-form">
            <form ref={form} onSubmit={sendEmail}>
              <ul>
                <li className="half">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    placeholder="Name"
                    type="text"
                    name="form_name"
                    required
                  />
                </li>
                <li className="half">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    placeholder="Email"
                    type="email"
                    name="form_email"
                    required
                  />
                </li>
                <li>
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    placeholder="Subject"
                    type="text"
                    name="subject"
                    required
                  />
                </li>
                <li>
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    placeholder="Message"
                    name="message"
                    required
                  ></textarea>
                </li>
                <li>
                  <input type="submit" className="flat-button" value="SEND" />
                </li>
              </ul>
            </form>
            {statusMessage && <p role="status">{statusMessage}</p>}
          </div>
        </div>
      </div>
      <Loader type="pacman" />
    </>
  );
};

export default Contact;
