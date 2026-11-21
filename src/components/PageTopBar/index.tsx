import { useEffect } from "react";
import { useRouter } from "next/router";
import { ArrowBackOutline } from "@styled-icons/evaicons-outline";

import LinkWrapper from "@/components/LinkWrapper";

import * as S from "./styles";

type PageTopBarProps = {
  badge?: string;
  backHref?: string;
  backLabel?: string;
  disableEscape?: boolean;
};

export default function PageTopBar({
  badge,
  backHref = "/",
  backLabel = "Back to Map",
  disableEscape = false,
}: PageTopBarProps) {
  const router = useRouter();

  useEffect(() => {
    if (disableEscape) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        router.push(backHref);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [backHref, disableEscape, router]);

  return (
    <S.TopBar>
      <S.TopBarInner>
        <S.LeftActions>
          <LinkWrapper href={backHref} inline>
            <ArrowBackOutline size={18} aria-hidden="true" />
            <span>{backLabel}</span>
          </LinkWrapper>
          <S.KbdHint>
            <kbd>ESC</kbd>
            <span>to return</span>
          </S.KbdHint>
        </S.LeftActions>
        {badge && <S.MetaBadge>{badge}</S.MetaBadge>}
      </S.TopBarInner>
    </S.TopBar>
  );
}
