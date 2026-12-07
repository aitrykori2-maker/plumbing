// Central LeadSmart Pay-Per-Call tracking configuration.
// Replace `defaultPhone` with your LeadSmart tracking number (and optional per-service overrides)
// whenever you're ready to go live with call tracking.

export interface CallTrackingConfig {
  enabled: boolean;
  defaultPhone: string;
  label: string;
  disclosure: string;
  // Optional per-service tracking numbers so you can measure EPC per nano-niche in LeadSmart
  byService: Partial<Record<string, string>>;
}

export const CALL_TRACKING: CallTrackingConfig = {
  enabled: true,
  defaultPhone: "(800) 555-0199", // TODO: Replace with your LeadSmart tracking number
  label: "24/7 Plumbing Dispatch Hotline",
  disclosure: "Free call · Connects you directly with an available licensed local plumber",
  byService: {
    // Example per-niche overrides (uncomment and set your LeadSmart numbers):
    // "emergency-plumber": "(800) 555-0101",
    // "drain-cleaning": "(800) 555-0102",
    // "water-heater-repair": "(800) 555-0103",
    // "sewer-line-repair": "(800) 555-0104",
    // "leak-detection": "(800) 555-0105",
    // "gas-line-repair": "(800) 555-0106",
  },
};

export function getTrackingPhone(serviceSlug?: string): string {
  if (serviceSlug && CALL_TRACKING.byService[serviceSlug]) {
    return CALL_TRACKING.byService[serviceSlug]!;
  }
  return CALL_TRACKING.defaultPhone;
}
