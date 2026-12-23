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
    id: "yt-qwjt",
    url: "https://www.youtube.com/watch?v=Qwjt5XJykkY",
    platform: "youtube",
    title:
      "Want to make a lot of money? Learn the right way | Eng. Girgis Youssef with Dr. Hatem Settin (60 Show)",
    thumbnail: "/assets/interviews/interview-07.jpg",
    youtubeId: "Qwjt5XJykkY",
  },
  {
    id: "ig-de63",
    url: "https://www.instagram.com/reel/De63M80iNeD/",
    platform: "instagram",
    title:
      "Eng. Girgis Youssef, Chairman of J Communities, on the latest Jura Sokhna developments and project highlights (Masr Times)",
    thumbnail: "/assets/interviews/interview-01.jpg",
  },
  {
    id: "ig-de9d",
    url: "https://www.instagram.com/reel/De9dMIPju2x/",
    platform: "instagram",
    title:
      "High construction progress at Jura Sokhna: Eng. Girgis Youssef outlines milestones and key amenities (Awan Masr)",
    thumbnail: "/assets/interviews/interview-02.jpg",
  },
  {
    id: "yt-c4oe",
    url: "https://www.youtube.com/watch?v=c4oeZCRL6_k",
    platform: "youtube",
    title:
      "Amid strong client demand — Jamila North Coast allocation events on the North Coast | Sabah El Nour (CTV Egypt)",
    thumbnail: "/assets/interviews/interview-03.jpg",
    youtubeId: "c4oeZCRL6_k",
  },
  {
    id: "fb-jamila",
    url: "https://www.facebook.com/share/v/16tiLugG1c/",
    platform: "facebook",
    title:
      'Jamila chairman on choosing a site between the North Coast’s largest developments | Masr Times',
    thumbnail: "/assets/interviews/interview-04.jpg",
  },
  {
    id: "yt-swmh",
    url: "https://www.youtube.com/watch?v=swmhEeRmCpU",
    platform: "youtube",
    title:
      "EGP 250 million in chalets for Egypt’s national team? Eng. Girgis Youssef with El-Podcasters | CH185",
    thumbnail: "/assets/interviews/interview-05.jpg",
    youtubeId: "swmhEeRmCpU",
  },
  {
    id: "yt-duyi",
    url: "https://www.youtube.com/watch?v=-duyiuXzbAk",
    platform: "youtube",
    title: "Developers on Aqar Show — Eng. Girgis Youssef with actor Sameh Hussein | ETHMAR",
    thumbnail: "/assets/interviews/interview-06.jpg",
    youtubeId: "-duyiuXzbAk",
  },
];

export const chairmanWebsiteUrl = "https://girgisyoussef.com";