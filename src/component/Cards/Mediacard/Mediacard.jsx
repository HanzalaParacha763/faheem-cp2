export default function Mediacard({
  imageURL,
  title,
  subtitle,
  rating,
  sold,
  discount,
}) {
  return (
    <article className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 flex flex-col overflow-hidden border border-gray-100 hover:border-blue-200 hover:bg-white m-10">
      {/* Image */}
      <div className="relative w-full aspect-[1/1.1] overflow-hidden">
        <img
          src={imageURL}
          alt={title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
          decoding="async"
        />

        {/* discount badge */}
        {discount && (
          <span className="absolute top-3 right-3 bg-gradient-to-r from-orange-500 to-red-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md">
            {discount}
          </span>
        )}

        {/* subtle gradient overlay for polish */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Content */}
      <div className="flex flex-col justify-between flex-grow p-3.5">
        {/* title */}
        <h3 className="text-sm sm:text-base font-semibold text-gray-800 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
          {title}
        </h3>

        {/* details */}
        <div className="mt-3 flex items-center justify-between text-[12px] text-gray-500">
          {/* left - rating + sold */}
          <div className="flex items-center gap-1.5">
            <svg
              className="w-4 h-4 text-yellow-400"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.29a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.29c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.176 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.29a1 1 0 00-.364-1.118L2.98 8.717c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.29z" />
            </svg>
            <span className="text-yellow-500 font-semibold">
              {rating?.toFixed?.(1) ?? "—"}
            </span>
            <span className="text-gray-300">•</span>
            <span>{sold} Sold</span>
          </div>

          {/* right - subtitle */}
          <div className="text-gray-400 font-medium">{subtitle}</div>
        </div>
      </div>

      {/* glow hover outline */}
      <div className="absolute inset-0 rounded-2xl ring-0 ring-blue-400/0 group-hover:ring-4 group-hover:ring-blue-200/50 transition-all duration-300 pointer-events-none"></div>
    </article>
  );
}
