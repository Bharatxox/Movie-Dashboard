import Image from "next/image";
import Link from "next/link";
import React from "react";
import { AiFillLike } from "react-icons/ai";
import { FaComment } from "react-icons/fa";
import { IoIosStar } from "react-icons/io";

const Home = () => {
  const movies = [
    {
      id: 1,
      title: "Inception",
      director: "Christopher Nolan",
      year: 2010,
      genre: "Science Fiction",
      comments: 265,
      likes: 1500,
      rating: 4.8,
      description:
        "A mind-bending thriller about dreams within dreams and the nature of reality itself.",
      imageUrl:
        "https://image.tmdb.org/t/p/original/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg",
    },
    {
      id: 2,
      title: "The Shawshank Redemption",
      director: "Frank Darabont",
      year: 1994,
      genre: "Drama",
      comments: 320,
      likes: 2000,
      rating: 4.9,
      description:
        "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
      imageUrl:
        "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
    },
    {
      id: 3,
      title: "The Godfather",
      director: "Francis Ford Coppola",
      year: 1972,
      genre: "Crime",
      comments: 290,
      likes: 1800,
      rating: 4.9,
      description:
        "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
      imageUrl:
        "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    },
    {
      id: 4,
      title: "The Dark Knight",
      director: "Christopher Nolan",
      year: 2008,
      genre: "Action",
      comments: 400,
      likes: 2500,
      rating: 4.7,
      description:
        "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
      imageUrl:
        "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    },
    {
      id: 5,
      title: "Pulp Fiction",
      director: "Quentin Tarantino",
      year: 1994,
      genre: "Crime",
      comments: 310,
      likes: 1700,
      rating: 4.6,
      description:
        "The lives of two mob hitmen, a boxer, a gangster's wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
      imageUrl:
        "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    },
  ];
  const totalMovies = movies.length;
  const totalComments = movies.reduce((acc, movie) => acc + movie.comments, 0);
  const averageRating = (
    movies.reduce((acc, movie) => acc + movie.rating, 0) / totalMovies
  ).toFixed(1);

  const shortDescription = (description: string) => {
    if (description.length > 100) {
      return description.slice(0, 100) + "...";
    }
    return description;
  };

  const shortCountInK = (count: number) => {
    if (count >= 1000) {
      return (count / 1000).toFixed(1) + "K";
    }
    return count.toString();
  };
  return (
    <div className="p-8 space-y-8 bg-gray-900 min-h-screen">
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-6 rounded-xl shadow-lg">
        <h2 className="text-3xl font-semibold text-white mb-4">
          Dashboard Overview
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-white">
          <div className="bg-gray-800 p-4 rounded-lg flex flex-col items-center">
            <p className="text-lg font-medium">Total Movies</p>
            <p className="text-4xl font-bold">{totalMovies}</p>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg flex flex-col items-center">
            <p className="text-lg font-medium">Total Comments</p>
            <p className="text-4xl font-bold">{totalComments}</p>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg flex flex-col items-center">
            <p className="text-lg font-medium">Average Rating</p>
            <p className="text-4xl font-bold">{averageRating}</p>
          </div>
        </div>
      </div>
      {/* Movies List */}
      <h2 className="text-3xl font-semibold text-white">Movie List</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {movies.map((movie) => (
          <li
            key={movie.id}
            className="bg-gray-800 p-6 rounded-lg shadow-lg list-none"
          >
            <Link href={`/movies/${movie.id}`}>
              <div className="flex flex-col items-center">
                <Image
                  src={movie.imageUrl}
                  alt={movie.title}
                  width={400}
                  height={250}
                  className="w-full h-48 object-cover rounded-md mb-4"
                />
                <h3 className="text-2xl font-bold text-white mb-2">
                  {movie.title}
                </h3>
                <p className="text-gray-300 mb-2">
                  {shortDescription(movie.description)}
                </p>
              </div>
              <div className="flex items-end justify-between mt-2">
                <div>
                  <p className="text-gray-400">
                    Director:{" "}
                    <span className="text-white">{movie.director}</span>
                  </p>
                  <p className="text-gray-400">
                    Year: <span className="text-white">{movie.year}</span>
                  </p>
                  <p className="text-gray-400">
                    Genre: <span className="text-white">{movie.genre}</span>
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 flex items-center gap-1">
                    <AiFillLike />
                    <span className="text-white">
                      {shortCountInK(movie.likes)}
                    </span>
                  </p>
                  <p className="text-gray-400 flex items-center gap-1">
                    <FaComment />
                    <span className="text-white">
                      {shortCountInK(movie.comments)}
                    </span>
                  </p>
                  <p className="text-gray-400 flex items-center gap-1">
                    <IoIosStar />
                    <span className="text-white">{movie.rating}</span>
                  </p>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </div>
    </div>
  );
};

export default Home;
