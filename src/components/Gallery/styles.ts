import styled from "styled-components";

type GridProps = {
  $single?: boolean;
};

export const Grid = styled.div<GridProps>`
  display: grid;
  grid-template-columns: ${({ $single }) =>
    $single ? "minmax(0, 1fr)" : "repeat(auto-fit, minmax(28rem, 1fr))"};
  gap: 2rem;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

export const CardButton = styled.button`
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  padding: 0;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  background: var(--surface);
  cursor: pointer;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.35s ease;
  }

  &:hover img,
  &:focus-visible img {
    transform: scale(1.04);
  }

  &:focus-visible {
    outline: 2px solid var(--highlight);
    outline-offset: 2px;
  }
`;

export const ExpandBadge = styled.span`
  position: absolute;
  bottom: 1.2rem;
  right: 1.2rem;
  width: 3.4rem;
  height: 3.4rem;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--surface-glass);
  backdrop-filter: blur(8px);
  border: 1px solid var(--border);
  color: var(--white);
  opacity: 0;
  transform: translateY(4px);
  transition: opacity 0.2s ease, transform 0.2s ease;

  ${CardButton}:hover &,
  ${CardButton}:focus-visible & {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const LightboxOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2.4rem;
  background: rgba(3, 5, 24, 0.9);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
`;

export const LightboxDialog = styled.div`
  position: relative;
  width: min(100%, 104rem);
  max-height: 88vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.4rem;
`;

export const LightboxImageWrap = styled.div`
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    max-width: 100%;
    max-height: 76vh;
    width: auto;
    height: auto;
    border-radius: var(--radius);
    border: 1px solid var(--border);
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
    object-fit: contain;
  }
`;

export const LightboxFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.6rem;
`;

export const Counter = styled.span`
  font-size: 1.4rem;
  font-weight: 600;
  color: var(--text-muted);
  min-width: 6rem;
  text-align: center;
`;

export const IconButton = styled.button`
  width: 4.2rem;
  height: 4.2rem;
  border-radius: 50%;
  border: 1px solid var(--border);
  background: var(--surface-glass);
  color: var(--white);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;

  &:hover {
    background: var(--highlight);
    border-color: var(--highlight);
    color: var(--background);
  }

  &:focus-visible {
    outline: 2px solid var(--highlight);
    outline-offset: 2px;
  }
`;

export const CloseButton = styled(IconButton)`
  position: fixed;
  top: 2rem;
  right: 2rem;
`;
