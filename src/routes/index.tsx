import { createFileRoute } from '@tanstack/react-router'
import { Navbar } from '@/components/Navbar'
import { FaEye, FaHeart, FaFireAlt, FaStar } from 'react-icons/fa'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const popularAnimes = [
    {
      name: 'Chainsaw Man',
      img: 'https://m.media-amazon.com/images/I/71wp0XTXsAL._UF1000,1000_QL80_.jpg',
      views: '200.000',
      likes: '150.000',
    },
    {
      name: 'Jujutsu Kaisen',
      img: 'https://m.media-amazon.com/images/I/91b0PpE6fbL._AC_UF1000,1000_QL80_.jpg',
      views: '180.000',
      likes: '130.000',
    },
    {
      name: 'Demon Slayer',
      img: 'https://m.media-amazon.com/images/I/81NexSxWqVL._AC_UF1000,1000_QL80_.jpg',
      views: '250.000',
      likes: '200.000',
    },
    {
      name: 'Attack on Titan',
      img: 'https://m.media-amazon.com/images/I/81z6xhzMKQL._AC_UF1000,1000_QL80_.jpg',
      views: '300.000',
      likes: '250.000',
    },
  ]

  return (
    <main className="bg-[#0d0d0d] min-h-screen text-white">
      <Navbar />

      <header className="flex flex-col lg:flex-row items-center justify-center px-6 py-10 lg:py-20 gap-10">
        {/* Destaque principal */}
        <div className="relative w-full lg:w-2/3">
                    <div className="flex items-center gap-2 bg-yellow-500/90 text-black font-bold px-4 py-2 rounded-full text-sm shadow-lg w-fit mb-4">
              <FaStar className="text-black" />
              <span>NOVO</span>
            </div>
          <img
            src="https://c4.wallpaperflare.com/wallpaper/578/804/4/anime-art-characters-black-clover-wallpaper-preview.jpg"
            className="w-full h-[65vh] object-cover rounded-2xl shadow-lg"
            alt="Black Clover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent rounded-2xl"></div>

          {/* Conteúdo sobre a imagem */}
          <div className="absolute bottom-8 left-8 max-w-lg">
            <div className="flex items-center gap-2 mb-2">
              <FaStar className="text-yellow-400 text-lg" />
              <h2 className="text-5xl font-extrabold text-transparent bg-clip-text gold-text drop-shadow-lg">
                Black Clover
              </h2>
            </div>

            {/* Tags */}
            <div className="flex gap-2 mb-3">
              <span className="px-2 py-1 text-xs bg-gray-800 rounded">HD</span>
              <span className="px-2 py-1 text-xs bg-gray-800 rounded">SD</span>
              <span className="px-2 py-1 text-xs bg-gray-800 rounded">DUB</span>
            </div>

            {/* Descrição */}
            <p className="text-gray-200 text-sm leading-relaxed">
              A história segue Asta, um garoto nascido sem poderes mágicos em um mundo
              onde a magia é tudo. Ele sonha em se tornar o Rei Mago e desafiar o impossível.
            </p>

            <button className="mt-4 px-6 py-2 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold rounded-md transition">
              Assistir agora
            </button>
          </div>
        </div>

        {/* Populares */}
        <div className="w-full lg:w-1/3 flex flex-col gap-4">
          <div className="flex items-center gap-2 mb-2">
            <FaFireAlt className="text-red-500 text-xl" />
            <h2 className="text-3xl font-bold text-yellow-400">Populares</h2>
          </div>

          <div className="flex flex-col gap-4">
            {popularAnimes.map((anime) => (
              <div
                key={anime.name}
                className="flex gap-3 items-center bg-gray-900/60 hover:bg-gray-800 rounded-lg p-3 transition"
              >
                <img
                  className="w-16 h-20 object-cover rounded-md"
                  src={anime.img}
                  alt={anime.name}
                />
                <div className="flex flex-col justify-between">
                  <h3 className="font-semibold text-white text-lg">{anime.name}</h3>
                  <div className="flex gap-4 text-gray-300 text-sm mt-1">
                    <div className="flex items-center gap-2">
                      <FaEye className="text-yellow-400" />
                      <span>{anime.views}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaHeart className="text-red-500" />
                      <span>{anime.likes}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>
    </main>
  )
}