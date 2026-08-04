import { useState, useEffect } from "react";

function BookFormModal({ isOpen, onClose, onSave, editBook }) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    year: "",
    price: "",
  });

  useEffect(() => {
    if (editBook) {
      setForm({
        title: editBook.title,
        author: editBook.author,
        year: editBook.year,
        price: editBook.price,
      });
    } else {
      setForm({
        title: "",
        author: "",
        year: "",
        price: "",
      });
    }
  }, [editBook, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.title ||
      !form.author ||
      !form.year ||
      !form.price
    ) {
      alert("Semua data harus diisi!");
      return;
    }

    onSave(form);

    setForm({
      title: "",
      author: "",
      year: "",
      price: "",
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

      <div className="bg-white w-96 rounded-xl shadow-xl p-6">

        <h2 className="text-2xl font-bold mb-5">
          {editBook ? "✏️ Edit Buku" : "📚 Tambah Buku"}
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="title"
            placeholder="Judul Buku"
            value={form.title}
            onChange={handleChange}
            className="border rounded-lg p-2 w-full mb-3"
          />

          <input
            type="text"
            name="author"
            placeholder="Penulis"
            value={form.author}
            onChange={handleChange}
            className="border rounded-lg p-2 w-full mb-3"
          />

          <input
            type="number"
            name="year"
            placeholder="Tahun"
            value={form.year}
            onChange={handleChange}
            className="border rounded-lg p-2 w-full mb-3"
          />

          <input
            type="number"
            name="price"
            placeholder="Harga"
            value={form.price}
            onChange={handleChange}
            className="border rounded-lg p-2 w-full mb-5"
          />

          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={onClose}
              className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-lg"
            >
              Batal
            </button>

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
            >
              Simpan
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default BookFormModal;