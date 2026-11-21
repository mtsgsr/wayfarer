import styled from "styled-components";

export const Wrapper = styled.main`
  padding: 4.8rem 2.4rem 7.2rem;
`;

export const Container = styled.article`
  max-width: var(--container);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
`;

export const InfoCard = styled.section`
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: calc(var(--radius) * 1.2);
  padding: 4rem;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);

  @media (max-width: 600px) {
    padding: 2.8rem 2.2rem;
  }
`;

export const CoordsBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--highlight);
  padding: 0.5rem 1.1rem;
  border-radius: 999px;
  background: rgba(33, 158, 188, 0.12);
  border: 1px solid rgba(33, 158, 188, 0.28);
  margin-bottom: 1.8rem;
`;

export const Heading = styled.h1`
  font-size: clamp(3.2rem, 5vw, 5.2rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.15;
  margin-bottom: 2rem;
`;

export const Body = styled.div`
  max-width: 76ch;
  color: var(--text-muted);

  p {
    margin-bottom: 1.8rem;
    font-size: 1.8rem;
    line-height: 1.75;
  }

  p:last-child {
    margin-bottom: 0;
  }

  h2,
  h3 {
    color: var(--white);
    margin: 2.8rem 0 1.2rem;
  }
`;

export const GallerySection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

export const BottomNav = styled.div`
  display: flex;
  justify-content: center;
  padding-top: 1.6rem;

  a {
    display: inline-flex;
    align-items: center;
    gap: 0.8rem;
    padding: 1.1rem 2rem;
    border-radius: 999px;
    background: var(--surface);
    border: 1px solid var(--border);
    color: var(--white);
    font-size: 1.45rem;
    font-weight: 600;
    text-decoration: none;
    transition: border-color 0.2s ease, background-color 0.2s ease,
      transform 0.2s ease;

    &:hover {
      border-color: var(--highlight);
      background: rgba(33, 158, 188, 0.14);
      color: var(--white);
      transform: translateY(-1px);
    }
  }
`;
