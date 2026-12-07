import { Wrench, Wind, Zap, House, type LucideProps } from "lucide-react";

const MAP = { plumbing: Wrench, hvac: Wind, electricians: Zap, roofing: House } as const;

export default function NicheIcon({ slug, ...props }: { slug: string } & LucideProps) {
  const Icon = MAP[slug as keyof typeof MAP] ?? Wrench;
  return <Icon aria-hidden {...props} />;
}
