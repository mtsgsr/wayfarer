import styled, { css } from "styled-components";

type WrapperProps = {
  $inline?: boolean;
};

export const Wrapper = styled.div<WrapperProps>`
  ${({ $inline }) =>
    !$inline &&
    css`
      position: fixed;
      z-index: 1100;
      top: 2rem;
      right: 2rem;
    `}

  a {
    display: inline-flex;
    align-items: center;
    gap: 0.8rem;
    padding: 0.9rem 1.6rem;
    border-radius: 999px;
    background: var(--surface-glass);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--border);
    color: var(--white);
    font-size: 1.4rem;
    font-weight: 600;
    text-decoration: none;
    transition: border-color 0.2s ease, background-color 0.2s ease,
      color 0.2s ease, transform 0.2s ease;

    &:hover {
      border-color: var(--highlight);
      background: rgba(33, 158, 188, 0.16);
      color: var(--white);
      transform: translateY(-1px);
    }
  }
`;
