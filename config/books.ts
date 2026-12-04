import type { Book } from "@/config/types";

export const bookshelfConfig = {
  title: "Bookshelf",
  href: "/#bookshelf",
  defaultBookId: "designing-data-intensive-applications",
  coverUnavailable: "Cover unavailable",
  empty: "More books will find their way here.",
};

export const booksConfig: Book[] = [
  {
    id: "designing-data-intensive-applications",
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    cover: {
      src: "/images/books/designing-data-intensive-applications.svg",
      width: 1000,
      height: 1500,
      alt: "Designing Data-Intensive Applications by Martin Kleppmann",
    },
    sourceUrl: "",
    coverSourceUrl: "",
    spine: {
      src: "/images/books/designing-data-intensive-applications-spine.svg",
      height: 260,
      width: 50,
    },
    order: 0,
  },
  {
    id: "effective-java",
    title: "Effective Java",
    author: "Joshua Bloch",
    cover: {
      src: "/images/books/effective-java.svg",
      width: 1000,
      height: 1500,
      alt: "Effective Java by Joshua Bloch",
    },
    sourceUrl: "",
    coverSourceUrl: "",
    spine: {
      src: "/images/books/effective-java-spine.svg",
      height: 250,
      width: 46,
    },
    order: 1,
  },
  {
    id: "clean-code",
    title: "Clean Code",
    author: "Robert C. Martin",
    cover: {
      src: "/images/books/clean-code.svg",
      width: 1000,
      height: 1500,
      alt: "Clean Code by Robert C. Martin",
    },
    sourceUrl: "",
    coverSourceUrl: "",
    spine: {
      src: "/images/books/clean-code-spine.svg",
      height: 248,
      width: 44,
    },
    order: 2,
  },
  {
    id: "the-pragmatic-programmer",
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt and David Thomas",
    cover: {
      src: "/images/books/the-pragmatic-programmer.svg",
      width: 1000,
      height: 1500,
      alt: "The Pragmatic Programmer by Andrew Hunt and David Thomas",
    },
    sourceUrl: "",
    coverSourceUrl: "",
    spine: {
      src: "/images/books/the-pragmatic-programmer-spine.svg",
      height: 254,
      width: 50,
    },
    order: 3,
  },
  {
    id: "system-design-interview",
    title: "System Design Interview",
    author: "Alex Xu",
    cover: {
      src: "/images/books/system-design-interview.svg",
      width: 1000,
      height: 1500,
      alt: "System Design Interview by Alex Xu",
    },
    sourceUrl: "",
    coverSourceUrl: "",
    spine: {
      src: "/images/books/system-design-interview-spine.svg",
      height: 252,
      width: 46,
    },
    order: 4,
  },
  {
    id: "spring-in-action",
    title: "Spring in Action",
    author: "Craig Walls",
    cover: {
      src: "/images/books/spring-in-action.svg",
      width: 1000,
      height: 1500,
      alt: "Spring in Action by Craig Walls",
    },
    sourceUrl: "",
    coverSourceUrl: "",
    spine: {
      src: "/images/books/spring-in-action-spine.svg",
      height: 250,
      width: 48,
    },
    order: 5,
  },
  {
    id: "kafka-the-definitive-guide",
    title: "Kafka: The Definitive Guide",
    author: "Neha Narkhede, Gwen Shapira, and Todd Palino",
    cover: {
      src: "/images/books/kafka-the-definitive-guide.svg",
      width: 1000,
      height: 1500,
      alt: "Kafka: The Definitive Guide by Neha Narkhede, Gwen Shapira, and Todd Palino",
    },
    sourceUrl: "",
    coverSourceUrl: "",
    spine: {
      src: "/images/books/kafka-the-definitive-guide-spine.svg",
      height: 256,
      width: 52,
    },
    order: 6,
  },
  {
    id: "release-it",
    title: "Release It!",
    author: "Michael T. Nygard",
    cover: {
      src: "/images/books/release-it.svg",
      width: 1000,
      height: 1500,
      alt: "Release It! by Michael T. Nygard",
    },
    sourceUrl: "",
    coverSourceUrl: "",
    spine: {
      src: "/images/books/release-it-spine.svg",
      height: 246,
      width: 44,
    },
    order: 7,
  },
];

export function getEnabledBooks() {
  return booksConfig
    .filter((book) => book.enabled !== false)
    .sort((a, b) => a.order - b.order);
}
