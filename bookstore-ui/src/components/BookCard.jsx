function BookCard({ book, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-5 hover:shadow-xl transition">

      <h2 className="text-2xl font-bold text-blue-700">
        {book.title}
      </h2>

      <p className="text-gray-600 mt-3">
        👤 <b>Penulis:</b> {book.author}
      </p>

      <p className="text-gray-600">
        📅 <b>Tahun:</b> {book.year}
      </p>

      <p className="text-green-600 text-lg font-bold mt-3">
        {book.price.toLocaleString("id-ID", {
          style: "currency",
          currency: "IDR",
        })}
      </p>

      <div className="flex gap-3 mt-5">

        <button
          onClick={() => onEdit(book)}
          className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-white py-2 rounded-lg"
        >
          ✏️ Edit
        </button>

        <button
          onClick={() => onDelete(book)}
          className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg"
        >
          🗑 Hapus
        </button>

      </div>

    </div>
  );
}

export default BookCard;