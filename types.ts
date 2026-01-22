
export interface WeddingDetails {
  bride: {
    name: string;
    house: string;
    place: string;
    father: string;
    mother: string;
  };
  groom: {
    name: string;
    house: string;
    place: string;
    father: string;
    mother: string;
  };
  event: {
    date: string;
    time: string;
    venue: string;
    mapUrl: string;
  };
}
