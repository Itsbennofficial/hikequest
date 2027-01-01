import { WhatsAppIcon } from "@/components/Icons";
import { whatsappLink } from "@/lib/format";

export function WhatsAppButton({ number }: { number: string }) {
  return (
    <a
      href={whatsappLink(number, "Hi HikeQuest, I would like to ask about an adventure.")}
      target="_blank"
      rel="noreferrer noopener"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] p-3 text-white shadow-lift transition hover:scale-105 focus-visible:scale-105"
    >
      <WhatsAppIcon />
    </a>
  );
}
