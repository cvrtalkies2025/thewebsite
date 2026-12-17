import type { Metadata } from "next";
import { ResourcesRoomView } from "@/components/cinedex/ResourcesRoomView";
import {
  RESOURCE_CATEGORIES,
  RESOURCES_BANNER,
  RESOURCES_DATA,
} from "@/data/cinedex";

export const metadata: Metadata = {
  title: "Resources Room — CINEDEX",
  description:
    "Discover tools, software, downloadable templates, books, and curated learning materials to support your filmmaking journey.",
};

export default function ResourcesRoomPage() {
  return (
    <ResourcesRoomView
      banner={RESOURCES_BANNER}
      categories={RESOURCE_CATEGORIES}
      resources={RESOURCES_DATA}
    />
  );
}
