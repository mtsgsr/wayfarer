import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
  :root {
    --highlight: #219ebc;
    --highlight-hover: #38b6d4;
    --highlight-glow: rgba(33, 158, 188, 0.35);
    --background: #030518;
    --surface: #0b1026;
    --surface-glass: rgba(11, 16, 38, 0.8);
    --border: rgba(255, 255, 255, 0.12);
    --white: #f4f7fb;
    --text-muted: #9aa5c4;

    --container: 104rem;
    --radius: 1.4rem;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    font-size: 62.5%;
  }

  html,
  body,
  #__next {
    height: 100%;
    background: var(--background);
    color: var(--white);
  }

  body {
    font-family: var(--font-sans, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  h1,
  h2,
  h3,
  h4 {
    font-family: var(--font-display, inherit);
  }

  p {
    font-size: 1.8rem;
    line-height: 1.7;
  }

  a {
    color: var(--highlight);
    transition: color 0.2s ease;
  }

  a:hover {
    color: var(--highlight-hover);
  }

  /* Pure Leaflet + OpenStreetMap Dark Theme */
  .leaflet-container {
    background: var(--background);
    font-family: inherit;
  }

  .leaflet-tile-pane {
    filter: brightness(72%) contrast(112%) saturate(65%);
  }

  /* Custom pulsing map pin */
  .custom-map-pin {
    background: transparent;
    border: none;
  }

  .custom-map-pin .pin-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
  }

  .custom-map-pin .pin-pulse {
    position: absolute;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: var(--highlight-glow);
    animation: pinPulse 2.2s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  }

  .custom-map-pin .pin-core {
    position: relative;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--highlight);
    border: 2.5px solid var(--white);
    box-shadow: 0 0 12px var(--highlight);
    transition: transform 0.2s ease, background-color 0.2s ease;
  }

  .custom-map-pin:hover .pin-core {
    transform: scale(1.25);
    background: var(--highlight-hover);
  }

  @keyframes pinPulse {
    0% {
      transform: scale(0.7);
      opacity: 0.9;
    }
    70% {
      transform: scale(1.9);
      opacity: 0;
    }
    100% {
      transform: scale(1.9);
      opacity: 0;
    }
  }

  /* Dark glassmorphic Leaflet Popups & Controls */
  .leaflet-popup-content-wrapper,
  .leaflet-popup-tip {
    background: var(--surface-glass);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    color: var(--white);
    border: 1px solid var(--border);
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.55);
  }

  .leaflet-popup-content-wrapper {
    border-radius: var(--radius);
    padding: 0;
    overflow: hidden;
  }

  .leaflet-popup-content {
    margin: 0;
    width: 268px !important;
  }

  .leaflet-popup-content p {
    margin: 0;
  }

  .leaflet-popup-close-button {
    color: var(--text-muted) !important;
    top: 8px !important;
    right: 8px !important;
    width: 24px !important;
    height: 24px !important;
    border-radius: 50%;
    background: rgba(3, 5, 24, 0.7) !important;
    display: flex !important;
    align-items: center;
    justify-content: center;
  }

  .leaflet-popup-close-button:hover {
    color: var(--white) !important;
  }

  .leaflet-control-zoom {
    border: 1px solid var(--border) !important;
    border-radius: 1rem !important;
    overflow: hidden;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4) !important;
  }

  .leaflet-control-zoom a {
    background: var(--surface-glass) !important;
    backdrop-filter: blur(12px);
    color: var(--white) !important;
    border-bottom: 1px solid var(--border) !important;
    width: 36px !important;
    height: 36px !important;
    line-height: 36px !important;
    transition: background-color 0.2s ease, color 0.2s ease;
  }

  .leaflet-control-zoom a:hover {
    background: rgba(33, 158, 188, 0.2) !important;
    color: var(--highlight-hover) !important;
  }

  .leaflet-control-attribution {
    background: var(--surface-glass) !important;
    backdrop-filter: blur(8px);
    color: var(--text-muted) !important;
    font-size: 1.1rem !important;
    padding: 0.2rem 0.8rem !important;
    border-top-left-radius: 0.8rem;
  }

  .leaflet-control-attribution a {
    color: var(--highlight) !important;
  }
`;

export default GlobalStyles;
