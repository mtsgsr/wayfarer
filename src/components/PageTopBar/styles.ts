import styled from "styled-components";

export const TopBar = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid var(--border);
  background: rgba(3, 5, 24, 0.8);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
`;

export const TopBarInner = styled.div`
  max-width: var(--container);
  margin: 0 auto;
  padding: 1.6rem 2.4rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.6rem;
`;

export const LeftActions = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
`;

export const KbdHint = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 1.25rem;
  color: var(--text-muted);

  kbd {
    font-family: inherit;
    font-size: 1.15rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    padding: 0.25rem 0.65rem;
    border-radius: 0.6rem;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid var(--border);
    color: var(--white);
  }

  @media (max-width: 600px) {
    display: none;
  }
`;

export const MetaBadge = styled.span`
  font-size: 1.3rem;
  font-weight: 500;
  color: var(--text-muted);
  padding: 0.6rem 1.2rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border);
`;
