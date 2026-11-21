import Link from "next/link";

import * as S from "./styles";

type LinkWrapperProps = {
  href: string;
  children: React.ReactNode;
  inline?: boolean;
};

const LinkWrapper = ({ href, children, inline = false }: LinkWrapperProps) => {
  return (
    <S.Wrapper $inline={inline}>
      <Link href={href}>{children}</Link>
    </S.Wrapper>
  );
};

export default LinkWrapper;
