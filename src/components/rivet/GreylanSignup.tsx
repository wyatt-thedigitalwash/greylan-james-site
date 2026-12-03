import RivetSignup from "@/components/rivet/RivetSignup";
import { RIVET_CENTERED_CSS, RIVET_THEME_CSS } from "@/components/rivet/rivetTheme";

// Rivet fan signup widget (managed in the Rivet dashboard), restyled to the
// original forms. Both pages render their own heading, so Rivet's stays hidden.
export const RIVET_SIGNUP_WIDGET_ID = "7003e27b-289b-4c8e-8cb3-66c9a5538081";

export default function GreylanSignup({ centered = false }: { centered?: boolean }) {
  return (
    <RivetSignup
      widgetId={RIVET_SIGNUP_WIDGET_ID}
      theme={centered ? RIVET_THEME_CSS + RIVET_CENTERED_CSS : RIVET_THEME_CSS}
      labels="sr-only"
      header="hidden"
      placeholders={{
        first_name: "First name",
        last_name: "Last name",
        email: "Email address",
        phone: "555-555-5555",
        zip: "Zip code",
        country: "Country",
      }}
      requiredMark=" *"
      loadingClassName="min-h-[520px] md:min-h-[340px]"
      fallbackClassName="text-brand-brown/80 font-body text-center py-6"
    />
  );
}
