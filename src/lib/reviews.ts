export interface GoogleReview {
  id: string;
  name: string;
  date: string;
  rating: number;
  text: string;
  avatarColor: string;
}

export type Review = GoogleReview;

export const googleReviews: GoogleReview[] = [
  {
    id: "jessica-leggett",
    name: "Jessica Leggett",
    date: "Recently",
    rating: 5,
    avatarColor: "#1e2b37",
    text: "We're so impressed with the work Eugene from Valour Construction did on our deck. He was dependable, organised and clearly knew his trade, making the whole project run smoothly from start to finish. He was easy to communicate with and kept us informed throughout.",
  },
  {
    id: "jessica-anderson",
    name: "Jessica Anderson",
    date: "Recently",
    rating: 5,
    avatarColor: "#3b9edb",
    text: "Eugene was an absolute pleasure to work with. He listened to what we wanted, offered helpful advice and made sure every detail came together exactly as planned. The job was completed efficiently, the site was kept tidy and the finished deck looks fantastic.",
  },
  {
    id: "ezy-electrical",
    name: "Ezy Electrical",
    date: "Recently",
    rating: 5,
    avatarColor: "#c28b53",
    text: "Couldn't be happier with the deck Eugene built for us! Competitive price, quality work, great communication and a really smooth process from start to finish. Eugene was professional, approachable and took real pride in getting the job done right.",
  },
  {
    id: "ezra-anderson",
    name: "Ezra Anderson",
    date: "Recently",
    rating: 5,
    avatarColor: "#141e28",
    text: "Eugene from Valour Construction did an outstanding job on our new deck. Great price, excellent workmanship, reliable, always on time and easy to deal with. He kept us informed the whole way through and made the entire process simple and stress-free. We couldn't be happier with the finished result — highly recommend!",
  },
  {
    id: "ezra-anderson-deck",
    name: "Ezra Anderson",
    date: "Recently",
    rating: 5,
    avatarColor: "#3b9edb",
    text: "We couldn't recommend Eugene from Valour Construction highly enough. He recently built the deck out the back of our house, and we couldn't be happier with both the whole process and the end result.",
  },
];

export const reviews = googleReviews;

export function getReviewInitial(name: string): string {
  const letter = name.trim().charAt(0);
  return letter ? letter.toUpperCase() : "?";
}
