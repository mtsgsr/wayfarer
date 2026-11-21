import styled from "styled-components";

export const Content = styled.main`
  max-width: 92rem;
  margin: 4.8rem auto 7.2rem;
  padding: 0 2.4rem;
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
`;

export const Card = styled.article`
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: calc(var(--radius) * 1.2);
  padding: 4.4rem;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);

  @media (max-width: 600px) {
    padding: 2.8rem 2.2rem;
  }
`;

export const Eyebrow = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--highlight);
  margin-bottom: 1.4rem;
`;

export const Heading = styled.h1`
  font-size: clamp(3rem, 5vw, 4.6rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.15;
  margin-bottom: 2.4rem;
  color: var(--white);
`;

export const Body = styled.div`
  color: var(--text-muted);

  p {
    font-size: 1.8rem;
    line-height: 1.75;
    margin-bottom: 2rem;
  }

  p:last-child {
    margin-bottom: 0;
  }

  h2,
  h3 {
    color: var(--white);
    margin: 2.8rem 0 1.2rem;
  }

  ul,
  ol {
    margin: 0 0 2rem 2.2rem;
    font-size: 1.8rem;
    line-height: 1.75;
  }

  a {
    color: var(--highlight);
    text-decoration: underline;
    text-underline-offset: 0.3rem;
  }
`;

export const SectionHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  margin-top: 1.2rem;
`;

export const SectionLabel = styled.h2`
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--highlight);
`;

export const SectionTitle = styled.p`
  font-size: 2.2rem;
  font-weight: 700;
  color: var(--white);
  line-height: 1.3;
`;

export const HighlightsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2rem;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`;

export const HighlightCard = styled.section`
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 2.6rem;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  transition: border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: rgba(33, 158, 188, 0.45);
    transform: translateY(-2px);
  }
`;

export const HighlightIcon = styled.span`
  width: 4rem;
  height: 4rem;
  border-radius: 1rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: rgba(33, 158, 188, 0.14);
  border: 1px solid rgba(33, 158, 188, 0.28);
  color: var(--highlight);
`;

export const HighlightTitle = styled.h3`
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--white);
  line-height: 1.3;
`;

export const HighlightDescription = styled.p`
  font-size: 1.5rem;
  line-height: 1.65;
  color: var(--text-muted);
`;

export const StackCard = styled.section`
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 2.8rem;
  display: flex;
  flex-direction: column;
  gap: 1.8rem;
`;

export const StackPills = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
`;

export const StackPill = styled.li`
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.8rem 1.4rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border);
  color: var(--white);
  font-size: 1.4rem;
  font-weight: 500;

  &::before {
    content: "";
    width: 0.7rem;
    height: 0.7rem;
    border-radius: 50%;
    background: var(--highlight);
  }
`;

export const FooterCard = styled.section`
  background: linear-gradient(
    135deg,
    rgba(33, 158, 188, 0.14) 0%,
    rgba(11, 16, 38, 0.95) 65%
  );
  border: 1px solid rgba(33, 158, 188, 0.32);
  border-radius: var(--radius);
  padding: 3rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  flex-wrap: wrap;
`;

export const FooterCopy = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;

  h2 {
    font-size: 2rem;
    font-weight: 700;
    color: var(--white);
  }

  p {
    font-size: 1.5rem;
    color: var(--text-muted);
  }
`;

export const FooterActions = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  flex-wrap: wrap;
`;

export const PrimaryButton = styled.div`
  a {
    display: inline-flex;
    align-items: center;
    gap: 0.8rem;
    padding: 1.1rem 2rem;
    border-radius: 999px;
    background: var(--highlight);
    color: var(--background);
    font-size: 1.45rem;
    font-weight: 700;
    text-decoration: none;
    transition: background-color 0.2s ease, transform 0.2s ease;

    &:hover {
      background: var(--highlight-hover);
      color: var(--background);
      transform: translateY(-1px);
    }
  }
`;

export const SecondaryButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  padding: 1.1rem 1.8rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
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
`;
