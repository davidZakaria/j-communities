export type InterviewPlatform = "youtube" | "instagram" | "facebook";

export interface ChairmanInterview {
  id: string;
  url: string;
  platform: InterviewPlatform;
  title: string;
  thumbnail: string;
  youtubeId?: string;
}

export const chairmanInterviews: ChairmanInterview[] = [
  {
    id: "ig-de63",
    url: "https://www.instagram.com/reel/De63M80iNeD/",
    platform: "instagram",
    title:
      "Masrtimes — Eng. Girgis Youssef on latest Jura Sokhna Red Sea developments",
    thumbnail: "/assets/interviews/interview-01.jpg",
  },
  {
    id: "ig-de9d",
    url: "https://www.instagram.com/reel/De9dMIPju2x/",
    platform: "instagram",
    title: "Awan Masr — Eng. Girgis Youssef on Jura construction progress",
    thumbnail: "/assets/interviews/interview-02.jpg",
  },
  {
    id: "yt-c4oe",
    url: "https://www.youtube.com/watch?v=c4oeZCRL6_k",
    platform: "youtube",
    title: "CTV Egypt — Jamila North Coast handover events",
    thumbnail: "/assets/interviews/interview-03.jpg",
    youtubeId: "c4oeZCRL6_k",
  },
  {
    id: "fb-jamila",
    url: "https://www.facebook.com/share/v/16tiLugG1c/",
    platform: "facebook",
    title: "Masr Times — Jamila location between North Coast flagship projects",
    thumbnail: "/assets/interviews/interview-04.jpg",
  },
  {
    id: "yt-swmh",
    url: "https://www.youtube.com/watch?v=swmhEeRmCpU",
    platform: "youtube",
    title: "El-Podcasters — Eng. Girgis Youssef with The Podcasters",
    thumbnail: "/assets/interviews/interview-05.jpg",
    youtubeId: "swmhEeRmCpU",
  },
  {
    id: "yt-duyi",
    url: "https://www.youtube.com/watch?v=-duyiuXzbAk",
    platform: "youtube",
    title: "ETHMAR — Developers on Aqar Show with Eng. Girgis Youssef",
    thumbnail: "/assets/interviews/interview-06.jpg",
    youtubeId: "-duyiuXzbAk",
  },
];

export const chairmanWebsiteUrl = "https://girgisyoussef.com";