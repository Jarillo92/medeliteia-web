import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import VetLanding from './VetLanding'
import './vet.css'

// Hidrata el HTML prerenderizado de /clinicas-veterinarias. Sin chat de GoHighLevel ni analítica: es una demo.
hydrateRoot(
  document.getElementById('root'),
  <StrictMode>
    <VetLanding />
  </StrictMode>
);
