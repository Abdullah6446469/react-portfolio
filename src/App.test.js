import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

test('renders home route with ML Engineer headline', () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByText(/ML Engineer \/ AI Researcher/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /contact me/i })).toBeInTheDocument();
});

test('renders portfolio route with real ML projects', () => {
  render(
    <MemoryRouter initialEntries={['/portfolio']}>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByText(/MedicalAI/i)).toBeInTheDocument();
  expect(screen.getByText(/FastAPI ML Inference Service/i)).toBeInTheDocument();
  expect(
    screen.getByRole('img', { name: /MedicalAI — Calibrated Clinical ML/i })
  ).toHaveAttribute('src', '/portfolio/medical-ai.svg');
  expect(
    screen.getByRole('img', { name: /FastAPI ML Inference Service/i })
  ).toHaveAttribute('src', '/portfolio/inference-service.svg');
  expect(
    screen.getByRole('img', { name: /NEAT Neuroevolution Flappy Bird/i })
  ).toHaveAttribute('src', '/portfolio/neuroevolution.svg');
  expect(
    screen.getByRole('img', { name: /Self-Driving Car Neural Simulation/i })
  ).toHaveAttribute('src', '/portfolio/autonomous-simulation.svg');
});
