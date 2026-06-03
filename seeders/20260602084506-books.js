"use strict";

const covers = [
  "https://images.unsplash.com/photo-1544947950-fa07a98d237f",
  "https://images.unsplash.com/photo-1512820790803-83ca734da794",
  "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f",
  "https://images.unsplash.com/photo-1495446815901-a7297e633e8d",
  "https://images.unsplash.com/photo-1519682337058-a94d519337bc",
];

const getRandomCover = () => {
  const randomIndex = Math.floor(Math.random() * covers.length);
  return covers[randomIndex];
};
const books = [
  {
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J.K. Rowling",
    publisher: "Bloomsbury",
    category: "Fantasy",
    isbn: "9780747532699",
    publication_year: 1997,
    stock: 5,
  },
  {
    title: "Naruto Vol 1",
    author: "Masashi Kishimoto",
    publisher: "Shueisha",
    category: "Manga",
    isbn: "9781569319000",
    publication_year: 1999,
    stock: 10,
  },
  {
    title: "One Piece Vol 1",
    author: "Eiichiro Oda",
    publisher: "Shueisha",
    category: "Manga",
    isbn: "9781569319017",
    publication_year: 1997,
    stock: 8,
  },
  {
    title: "Attack on Titan Vol 1",
    author: "Hajime Isayama",
    publisher: "Kodansha",
    category: "Manga",
    isbn: "9781612620244",
    publication_year: 2009,
    stock: 6,
  },
  {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    publisher: "Allen & Unwin",
    category: "Fantasy",
    isbn: "9780547928227",
    publication_year: 1937,
    stock: 4,
  },
  {
    title: "The Lord of the Rings",
    author: "J.R.R. Tolkien",
    publisher: "Allen & Unwin",
    category: "Fantasy",
    isbn: "9780618640157",
    publication_year: 1954,
    stock: 3,
  },
  {
    title: "Dune",
    author: "Frank Herbert",
    publisher: "Chilton Books",
    category: "Sci-Fi",
    isbn: "9780441172719",
    publication_year: 1965,
    stock: 7,
  },
  {
    title: "Foundation",
    author: "Isaac Asimov",
    publisher: "Gnome Press",
    category: "Sci-Fi",
    isbn: "9780553293357",
    publication_year: 1951,
    stock: 6,
  },
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    publisher: "HarperOne",
    category: "Philosophy",
    isbn: "9780061122415",
    publication_year: 1988,
    stock: 9,
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    publisher: "Avery",
    category: "Self-Development",
    isbn: "9780735211292",
    publication_year: 2018,
    stock: 12,
  },
  {
    title: "Deep Work",
    author: "Cal Newport",
    publisher: "Grand Central",
    category: "Productivity",
    isbn: "9781455586691",
    publication_year: 2016,
    stock: 7,
  },
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    publisher: "Prentice Hall",
    category: "Programming",
    isbn: "9780132350884",
    publication_year: 2008,
    stock: 5,
  },
  {
    title: "You Don't Know JS",
    author: "Kyle Simpson",
    publisher: "O'Reilly",
    category: "Programming",
    isbn: "9781491904244",
    publication_year: 2015,
    stock: 6,
  },
  {
    title: "Eloquent JavaScript",
    author: "Marijn Haverbeke",
    publisher: "No Starch Press",
    category: "Programming",
    isbn: "9781593279509",
    publication_year: 2018,
    stock: 8,
  },
  {
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    publisher: "Plata Publishing",
    category: "Finance",
    isbn: "9781612680194",
    publication_year: 1997,
    stock: 10,
  },
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    publisher: "Harriman House",
    category: "Finance",
    isbn: "9780857197689",
    publication_year: 2020,
    stock: 11,
  },
  {
    title: "Sapiens",
    author: "Yuval Noah Harari",
    publisher: "Harper",
    category: "History",
    isbn: "9780062316097",
    publication_year: 2011,
    stock: 6,
  },
  {
    title: "Homo Deus",
    author: "Yuval Noah Harari",
    publisher: "Harper",
    category: "History",
    isbn: "9780062464316",
    publication_year: 2015,
    stock: 5,
  },
  {
    title: "It",
    author: "Stephen King",
    publisher: "Viking Press",
    category: "Horror",
    isbn: "9781501142970",
    publication_year: 1986,
    stock: 4,
  },
  {
    title: "The Shining",
    author: "Stephen King",
    publisher: "Doubleday",
    category: "Horror",
    isbn: "9780307743657",
    publication_year: 1977,
    stock: 3,
  },
];

module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();

    await queryInterface.bulkInsert(
      "books",
      books.map((b) => ({
        ...b,
        cover: getRandomCover(),
        createdAt: now,
        updatedAt: now,
      })),
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("books", null, {});
  },
};
