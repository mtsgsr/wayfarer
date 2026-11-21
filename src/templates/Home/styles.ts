import styled from "styled-components";

export const Header = styled.header`
  position: fixed;
  top: 2rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1100;
  width: min(calc(100% - 3.2rem), 68rem);
  padding: 1rem 1.4rem 1rem 1.8rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.6rem;
  background: var(--surface-glass);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--border);
  border-radius: 999px;
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.45);

  @media (max-width: 520px) {
    top: 1.4rem;
    padding: 0.9rem 1.2rem 0.9rem 1.4rem;
  }
`;

export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  min-width: 0;
`;

export const BrandIcon = styled.span`
  width: 3.2rem;
  height: 3.2rem;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: rgba(33, 158, 188, 0.16);
  color: var(--highlight);
  flex-shrink: 0;
`;

export const BrandTitle = styled.h1`
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--white);
  letter-spacing: -0.01em;
  white-space: nowrap;
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-shrink: 0;
`;

export const CountBadge = styled.span`
  font-size: 1.25rem;
  font-weight: 500;
  color: var(--text-muted);
  padding: 0.5rem 1rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  white-space: nowrap;

  @media (max-width: 520px) {
    display: none;
  }
`;

export const AboutLink = styled.div`
  a {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.7rem 1.4rem;
    border-radius: 999px;
    background: rgba(33, 158, 188, 0.16);
    border: 1px solid rgba(33, 158, 188, 0.35);
    color: var(--white);
    font-size: 1.35rem;
    font-weight: 600;
    text-decoration: none;
    transition: background-color 0.2s ease, border-color 0.2s ease,
      transform 0.2s ease;

    &:hover {
      background: var(--highlight);
      border-color: var(--highlight);
      color: var(--background);
      transform: translateY(-1px);
    }
  }
`;
