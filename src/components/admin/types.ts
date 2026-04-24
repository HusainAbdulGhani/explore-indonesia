export type IslandCode =
  | "SUMATRA"
  | "JAVA"
  | "KALIMANTAN"
  | "SULAWESI"
  | "BALI_NUSA_TENGGARA"
  | "MALUKU"
  | "PAPUA";

export type DestinationStatus = "PUBLISHED" | "DRAFT";

export type DestinationCategory = {
  category: {
    id: string;
    name: string;
    type: string;
  };
};

export type Destination = {
  id: string;
  name: string;
  island: string;
  startingPrice: number | null;
  categories: DestinationCategory[];
  imageUrls?: string[];
  status?: DestinationStatus;
};
