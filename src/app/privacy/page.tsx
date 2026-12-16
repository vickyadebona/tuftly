import type { Metadata } from "next";
import { Privacy } from "@/components/Privacy";

export const metadata: Metadata = {
  title: "Privacy at tuftly",
  description: "What tuftly saves, where it's kept, and how to have it deleted.",
};

export default function PrivacyPage() {
  return <Privacy />;
}
