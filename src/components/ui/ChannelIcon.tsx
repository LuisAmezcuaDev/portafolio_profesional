import { Mail, MessageCircle } from "lucide-react";
import type { SocialNetwork } from "@/types";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

/** Icono correspondiente a cada canal de contacto. */
export function ChannelIcon({ network, size = 20 }: { network: SocialNetwork; size?: number }) {
  switch (network) {
    case "email":
      return <Mail size={size} aria-hidden="true" />;
    case "whatsapp":
      return <MessageCircle size={size} aria-hidden="true" />;
    case "linkedin":
      return <LinkedInIcon size={size} />;
    case "github":
      return <GitHubIcon size={size} />;
  }
}
