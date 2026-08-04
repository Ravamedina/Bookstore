function DeleteModal({ isOpen, onClose, onDelete, book }) {
  if (!isOpen || !book) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

      <div className="bg-white rounded-xl w-96 p-6 shadow-xl">

        <h2 className="text-2xl font-bold text-red-600 mb-4">
          Hapus Buku
        </h2>

        <p className="text-gray-700 mb-6">
          Apakah kamu yakin ingin menghapus buku
          <br />
          <span className="font-bold">"{book.title}"</span> ?
        </p>

        <div className="flex justify-end gap-3">

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-gray-400 text-white hover:bg-gray-500"
          >
            Batal
          </button>

          <button
            onClick={onDelete}
            className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
          >
            Ya, Hapus
          </button>

        </div>

      </div>

    </div>
  );
}

export default DeleteModal;