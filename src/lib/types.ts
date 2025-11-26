export type Kajian = {
  id: string;
  slug: string;
  title: string;
  speaker: string;
  date: string;
  time: string;
  location: string;
  imageUrl: string;
  isUpcoming: boolean;
  youtubeVideoId?: string;
  summary?: string[];
};

export type OrganizationMember = {
    id: string;
    name: string;
    role: string;
    imageUrl: string;
};

export type PrayerTime = {
    name: string;
    time: string;
};

export type Activity = {
    id: string;
    title: string;
    description: string;
    date?: string;
    time?: string;
};
