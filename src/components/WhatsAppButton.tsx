import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const WhatsAppButton = () => {
  const handleClick = () => {
    window.open("https://wa.me/918233624286?text=Hi, I need pest control services in Jaipur", "_blank");
  };

  return (
    <Button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full shadow-lg hover:scale-110 transition-transform duration-300 bg-[#25D366] hover:bg-[#20BA5A] text-white"
      size="icon"
    >
      <MessageCircle className="h-7 w-7" />
    </Button>
  );
};
