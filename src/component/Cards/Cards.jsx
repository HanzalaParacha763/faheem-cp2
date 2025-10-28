import Mediacard from "./Mediacard/Mediacard";
import items from "../../games.json";
import { Link } from "react-router-dom";

export default function Cards({ search }) {
  // Filter items based on search term (case-insensitive)
  const filteredItems = search
    ? items.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    )
    : items;

  return (
    <section className="container mx-auto max-w-7xl px-4 py-8">
      {/* Header */}
      <header className="flex items-center justify-between mb-6 flex-wrap gap-2">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            Hot-Selling Top-Up Games
          </h2>
          <p className="text-sm text-gray-500">
            Safe and always at affordable prices
          </p>
        </div>
        <a
          href="#"
          className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
        >
          View All ({filteredItems.length}) &rarr;
        </a>
      </header>

      {/* Cards Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredItems.map((item) => (
          <Link
            to={`/product/${item.id}`}
            key={item.id}
            className="block hover:scale-[1.02] transition-transform"
          >
            <Mediacard {...item} />
          </Link>
        ))}
      </div>
    </section>
  );
}
