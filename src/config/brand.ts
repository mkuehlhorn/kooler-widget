// ONLY edit this file for branding.
// Avatar: public/k-avatar.png = Kooler's approved standalone K mark (same file as the website icon) on white.
// Colors: update primaryColor + accentColor below.
// Everything else in the widget reads from this file — zero hardcoded brand values elsewhere.

export interface BrandConfig {
  agentName: string;
  companyName: string;
  greeting: string;
  callbackSubtitle: string;
  callbackNote: string;
  callbackSuccessTitle: string;
  callbackSuccessMessage: string;
  primaryColor: string;
  accentColor: string;
  avatarPath: string;
  privacyPolicyUrl: string;
  emergencyPhone: string;
  suggestionChips: string[];
}

export const BRAND: BrandConfig = {
  agentName: 'K',
  companyName: 'Kooler Garage Doors',
  greeting:
    "Hi! I'm K, your AI-powered Kooler concierge. Whatever you need, we got you. How can I make your day even cooler?",
  callbackSubtitle: 'A Kooler technician will call you shortly',
  callbackNote: "I'll make sure you get the fastest possible service!",
  callbackSuccessTitle: "You're all set!",
  callbackSuccessMessage: "Got it! We'll call you within 30 minutes during business hours.",
  primaryColor: '#FF671F',
  accentColor: '#FF671F',
  avatarPath: '/k-avatar.png',
  privacyPolicyUrl: 'https://koolergaragedoors.com/privacy',
  emergencyPhone: '+1-XXX-XXX-XXXX', // ← FILL IN before go-live
  suggestionChips: [
    'I need a repair',
    'Schedule an installation',
    'Get a free quote',
    'Emergency service',
  ],
};
