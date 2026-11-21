import styled from "styled-components";

export const PopupCard = styled.div`
  display: flex;
  flex-direction: column;
  background: var(--surface);
`;

export const PopupImage = styled.div`
  position: relative;
  width: 100%;
  height: 13.5rem;
  overflow: hidden;
  background: var(--background);

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to top,
      rgba(11, 16, 38, 0.75) 0%,
      transparent 55%
    );
    pointer-events: none;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.35s ease;
  }

  ${PopupCard}:hover & img {
    transform: scale(1.04);
  }
`;

export const PopupHeader = styled.div`
  padding: 1.1rem 1.4rem;
  background: rgba(255, 255, 255, 0.045);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;

export const TitleDot = styled.span`
  width: 0.8rem;
  height: 0.8rem;
  border-radius: 50%;
  background: var(--highlight);
  box-shadow: 0 0 8px var(--highlight);
  flex-shrink: 0;
`;

export const PopupTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--white);
  line-height: 1.25;
  letter-spacing: -0.01em;
`;

export const PopupBody = styled.div`
  padding: 1.2rem 1.4rem 1.4rem;
  background: rgba(3, 5, 24, 0.72);
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
`;

export const PopupExcerpt = styled.p`
  font-size: 1.25rem;
  line-height: 1.5;
  color: var(--text-muted);
  padding: 0.9rem 1.1rem;
  border-radius: 0.9rem;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid rgba(255, 255, 255, 0.07);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const PopupLink = styled.div`
  a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 0.9rem 1.2rem;
    border-radius: 0.9rem;
    background: var(--highlight);
    color: var(--background);
    font-size: 1.3rem;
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
