import Image from "next/image";
import React from "react";
import { AiFillLike } from "react-icons/ai";
import { FaComment } from "react-icons/fa";
import { IoIosStar } from "react-icons/io";
interface MovieDetailsProps {
  params: {
    id: string;
  };
}

const MovieDetails = async ({ params }: MovieDetailsProps) => {
  const { id } = await params;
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
      review: [
        "The best movie of all time",
        "Incredible concept and execution",
        "Nolan never disappoints",
      ],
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
      review: [
        "A timeless classic",
        "Hope is a powerful thing",
        "One of the greatest films ever made",
      ],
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
      review: [
        "An offer you can’t refuse",
        "Masterpiece of cinema",
        "Brilliant storytelling and acting",
      ],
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
      review: [
        "Heath Ledger’s Joker is legendary",
        "Best superhero movie ever",
        "Dark, thrilling, and unforgettable",
      ],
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
      review: [
        "Tarantino at his finest",
        "Iconic dialogues and soundtrack",
        "A true cult classic",
      ],
    },
  ];

  const movie = movies.find((movie) => movie.id.toString() == id);
  if (!movie) {
    return <div className="text-white p-8 text-center">Movie not found</div>;
  }
  return (
    <div className="p-8 space-y-8 bg-gray-900 min-h-screen">
      {/* Movie Content */}
      <div className="flex flex-col md:flex-row gap-8 bg-gray-800 p-6 rounded-xl shadow-lg">
        {/* Image */}
        <div className="md:w-1/3">
          <Image
            src={movie.imageUrl}
            alt={movie.title}
            width={200}
            height={200}
            className="rounded-lg shadow-md w-full object-cover"
          />
        </div>

        {/* Details */}
        <div className="md:w-2/3 space-y-4">
          {/* Movie Header */}
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-8 rounded-xl shadow-lg">
            <h2 className="text-4xl font-semibold text-white mb-4">
              {movie.title}
            </h2>
            <p className="text-gray-200 text-lg mb-2">
              Directed by {movie.director}
            </p>
            <p className="text-gray-300 text-sm">
              {movie.year} • {movie.genre}
            </p>
          </div>
          <p className="text-gray-300">{movie.description}</p>

          <div className="flex items-center gap-6 mt-4">
            <span className="text-yellow-400 font-semibold text-lg flex gap-1 items-center">
              <IoIosStar /> {movie.rating}
            </span>
            <span className="text-gray-400">👍 {movie.likes} Likes</span>
            <span className="text-gray-400">💬 {movie.comments} Comments</span>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-white">Comments</h2>
            <div>
              {movie.review.map((review, index) => (
                <li
                  className="list-none bg-gray-900 rounded-md py-2 px-3 mt-3 text-white"
                  key={index}
                >
                  {review}
                </li>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
