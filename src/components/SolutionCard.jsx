export default function SolutionCard({ item, onOpen }) {
  return (
    <div className="bg-white rounded-lg border shadow-sm hover:shadow-md transition">
      {/* Image */}
      <div className="aspect-square overflow-hidden rounded-t-lg bg-gray-100">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover hover:scale-105 transition"
        />
      </div>

      {/* Content */}
      <div className="p-3">
        <h2 className="text-sm font-medium text-gray-800 line-clamp-2">
          {item.name}
        </h2>

        <p className="text-lg font-semibold text-gray-900 mt-1">{item.price}</p>

        <button
          onClick={() => onOpen(item)}
          className="mt-3 w-full text-sm bg-amber-600 text-white py-1.5 rounded hover:bg-amber-700 transition"
        >
          View Details
        </button>
      </div>
    </div>
  );
}
