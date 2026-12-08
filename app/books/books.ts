export type Book = {
  title: string;
  author: string;
  // Year finished. Leave it out while the book is still in progress.
  finished?: number;
  reading?: boolean;
  // Read before the years listed above.
  previous?: boolean;
};

// Listed in the order they should appear within a year.
export const books: Book[] = [
  {
    title: "AI Engineering",
    author: "Chip Huyen",
    reading: true,
  },
  {
    title: "Why Machines Learn",
    author: "Anil Ananthaswamy",
    reading: true,
  },
  {
    title: "Learning Domain-Driven Design",
    author: "Vlad Khononov",
    finished: 2026,
  },
  {
    title: "Elixir in Action",
    author: "Saša Jurić",
    finished: 2026,
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    finished: 2026,
  },
  {
    title: "Grande Sertão: Veredas",
    author: "João Guimarães Rosa",
    finished: 2026,
  },
  {
    title: "A Christmas Carol",
    author: "Charles Dickens",
    finished: 2026,
  },
  {
    title: "Braving the Wilderness",
    author: "Brené Brown",
    finished: 2026,
  },
  {
    title: "Designing Elixir Systems with OTP",
    author: "James Edward Gray II and Bruce A. Tate",
    finished: 2026,
  },
  {
    title: "Outliers",
    author: "Malcolm Gladwell",
    finished: 2025,
  },
  {
    title: "The Innovation Biome",
    author: "Kumar Mehta",
    finished: 2025,
  },
  {
    title: "Radical Candor",
    author: "Kim Scott",
    finished: 2025,
  },
  {
    title: "Life 3.0",
    author: "Max Tegmark",
    finished: 2025,
  },
  {
    title: "Real-World Event Sourcing",
    author: "Kevin Hoffman",
    finished: 2025,
  },
  {
    title: "Predictably Irrational",
    author: "Dan Ariely",
    finished: 2025,
  },
  {
    title: "Craft GraphQL APIs in Elixir with Absinthe",
    author: "Bruce Williams and Ben Wilson",
    finished: 2025,
  },
  {
    title: "Team Geek",
    author: "Brian W. Fitzpatrick and Ben Collins-Sussman",
    previous: true,
  },
  {
    title: "Software Engineering at Google",
    author: "Titus Winters, Tom Manshreck, and Hyrum Wright",
    previous: true,
  },
  {
    title: "The Manager's Path",
    author: "Camille Fournier",
    previous: true,
  },
];
