export type Dress = {
  id: number;
  title: string;
  images: string[];
  thumbnail: string;
};

export const dresses: Dress[] = [
  {
    id: 1,
    title: "Look #1",
    images: [
      "/images/midi_dress_1.jpg",
      "/images/midi_dress_2.jpg",
      "/images/midi_dress_3.jpg",
    ],
    thumbnail: "/images/midi_dress_1.jpg",
  },
  {
    id: 2,
    title: "Look #2",
    images: [
      "/images/midi_dress_4.jpg",
      "/images/midi_dress_5.jpg",
      "/images/midi_dress_6.jpg",
    ],
    thumbnail: "/images/midi_dress_4.jpg",
  },
  {
    id: 3,
    title: "Look #3",
    images: ["/images/tshirt_1.jpg", "/images/tshirt_2.jpg", "/images/tshirt_3.jpg"],
    thumbnail: "/images/tshirt_1.jpg",
  },
  {
    id: 4,
    title: "Look #4",
    images: ["/images/tshirt_4.jpg", "/images/tshirt_5.jpg", "/images/tshirt_6.jpg"],
    thumbnail: "/images/tshirt_4.jpg",
  },
];