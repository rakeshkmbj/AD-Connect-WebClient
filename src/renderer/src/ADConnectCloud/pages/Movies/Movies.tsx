import { GetApi } from "@renderer/ADConnectCloud/MovieDataBase/Api";
import  { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom"; // Import for navigation

const Movies = () => {
    const [genres, setGenres] = useState<{ id: number; name: string }[]>([]);
    const [moviesByGenre, setMoviesByGenre] = useState<{ [key: number]: any[] }>({});
    const navigate = useNavigate(); // Hook for navigation

    // Fetch genres
    useEffect(() => {
        const fetchGenres = async () => {
            try {
                const data = await GetApi("genre/movie/list?language=en-US");
                setGenres(data.genres);
                // console.log("Fetched Genres:", data.genres);

                // Fetch movies for each genre
                data.genres.forEach((genre: { id: number }) => {
                    fetchMoviesByGenre(genre.id);
                });
            } catch (error) {
                // console.error("Error fetching genres:", error);
                toast.error("Error fetching genres", { duration: 5000 });
                
            }
        };

        fetchGenres();
    }, []);

    // Fetch movies for each genre
    const fetchMoviesByGenre = async (genreId: number) => {
        try {
            const data = await GetApi(`discover/movie?with_genres=${genreId}&language=en-US&page=1`);
            setMoviesByGenre((prevMovies) => ({
                ...prevMovies,
                [genreId]: data.results, // Store movies under their genre ID
            }));
            // console.log(`Fetched Movies for Genre ${genreId}:`, data.results);
        } catch (error) {
            // console.error(`Error fetching movies for genre ${genreId}:`, error);
            toast.error(`Error fetching movies for genre ${genreId}`, { duration: 5000 });
        }
    };

    // Handle click on arrow icon
    const handleGenreClick = (genreId: number) => {
        navigate(`/movies/${genreId}`); // Navigate to the genre page
    };

    return (
        <div className="p-4 bg-black border-y-2 height-[100vh] mt-2 border-green-100 min-h-screen">
            {genres.map((genre) => (
                <div key={genre.id} className="mb-6">
                    {/* Genre Header */}
                    <div className="flex items-center justify-between mb-2">
                        <h2 className="text-lg font-bold text-white border-b-2 border-gray-500">
                            {genre.name}
                        </h2>
                        {/* Arrow Icon */}
                        <button
                            onClick={() => {console.log("testing")}}
                            className="text-green-400 hover:text-green-500 text-lg"
                        >
                            ➡️
                        </button>
                    </div>

                    {/* Movies for this genre */}
                    <div className="flex overflow-x-auto space-x-4">
                        {moviesByGenre[genre.id]?.length > 0 ? (
                            moviesByGenre[genre.id].map((movie) => (
                                <div key={movie.id} className="w-40 flex-shrink-0">
                                    <img
                                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                        alt={movie.title}
                                        className="w-full h-48 object-cover rounded-lg"
                                    />
                                    <p className="text-sm text-gray-300 mt-1">{movie.title}</p>
                                </div>
                            ))
                        ) : (
                            <p className="text-gray-400">Loading movies...</p>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Movies;
