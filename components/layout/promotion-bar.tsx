import { Container } from "@/components/ui/container";
import { accessContact, promotionMessage } from "@/content/access";

export function PromotionBar() {
  return (
    <div className="flex h-[var(--fd-promo-height)] items-center bg-navy-950 text-white">
      <Container
        className="flex flex-col items-center justify-center gap-1 text-center md:flex-row md:gap-4"
        size="wide"
      >
        <p className="text-[0.69rem] font-semibold leading-4 sm:text-xs md:text-sm">
          {promotionMessage}
        </p>
        <div className="text-[0.69rem] font-bold leading-4 text-gold-300 sm:text-xs md:text-sm">
          <a className="hover:text-white" href={`mailto:${accessContact.email}`}>{accessContact.email}</a>
        </div>
      </Container>
    </div>
  );
}
