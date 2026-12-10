export type InterviewPlatform = "youtube" | "instagram" | "facebook";

export interface ChairmanInterview {
  id: string;
  url: string;
  platform: InterviewPlatform;
  title: string;
  thumbnail: string;
  youtubeId?: string;
}

/** Titles copied from uploads/media.json (original post / video titles). */
export const chairmanInterviews: ChairmanInterview[] = [
  {
    id: "ig-de63",
    url: "https://www.instagram.com/reel/De63M80iNeD/",
    platform: "instagram",
    title:
      "‏‎Masrtimes‎‏ على Instagram ‏: \"المهندس جرجس يوسف رئيس مجلس إدارة J Communities يكشف أحدث تطورات مشروع «Jura» بالعين السخنة ويستعرض تفاصيل المشروع وأبرز مميزاته\n\nJura Sokhna \nGirgis Youssef \n@jcommunities_ \n\n@girgisyoussef_official \n@jurasokhna\"‏",
    thumbnail: "/assets/interviews/interview-01.jpg",
  },
  {
    id: "ig-de9d",
    url: "https://www.instagram.com/reel/De9dMIPju2x/",
    platform: "instagram",
    title:
      "‏‎awanmasr‎‏ على Instagram ‏: \"نسب تنفيذ مرتفعة وتقدم في الأعمال الإنشائية.. المهندس جرجس يوسف، رئيس مجلس إدارة J Communities، يكشف أحدث تطورات مشروع «Jura» بالعين السخنة، ويستعرض تفاصيل المشروع وأبرز مميزاته @girgisyoussefofficial @jurasokhna  @jcommunities_  @reiki.beachsokhna\"‏",
    thumbnail: "/assets/interviews/interview-02.jpg",
  },
  {
    id: "yt-c4oe",
    url: "https://www.youtube.com/watch?v=c4oeZCRL6_k",
    platform: "youtube",
    title: "وسط إقبال العملاء... فعاليات تسكين مشروع \"Jamila North Coast\" بالساحل الشمالي | صباح النور",
    thumbnail: "/assets/interviews/interview-03.jpg",
    youtubeId: "c4oeZCRL6_k",
  },
  {
    id: "fb-jamila",
    url: "https://www.facebook.com/share/v/16tiLugG1c/",
    platform: "facebook",
    title:
      "رئيس الشركة المالكة لمشروع \"Jamila\": اختارنا موقعنا بين أكبر مشروعين في الساحل الشمالي | مصر تايمز - Masr Times",
    thumbnail: "/assets/interviews/interview-04.jpg",
  },
  {
    id: "yt-swmh",
    url: "https://www.youtube.com/watch?v=swmhEeRmCpU",
    platform: "youtube",
    title: "شاليهات بـ250 مليون جنيه لمنتخب مصر؟ | المهندس جرجس يوسف مع البودكاسترز | CH185",
    thumbnail: "/assets/interviews/interview-05.jpg",
    youtubeId: "swmhEeRmCpU",
  },
  {
    id: "yt-duyi",
    url: "https://www.youtube.com/watch?v=-duyiuXzbAk",
    platform: "youtube",
    title: "المطورين في عقار شو | م. جرجس يوسف | بمشاركة الفنان سامح حسين",
    thumbnail: "/assets/interviews/interview-06.jpg",
    youtubeId: "-duyiuXzbAk",
  },
];

export const chairmanWebsiteUrl = "https://girgisyoussef.com";