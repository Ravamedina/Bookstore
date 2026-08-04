import { useState } from "react";
import BookCard from "./components/BookCard";
import BookFormModal from "./components/BookFormModal";
import DeleteModal from "./components/DeleteModal";

function App() {
  const [books, setBooks] = useState([
    {
      id: 1,
      title: "Laskar Pelangi",
      author: "Andrea Hirata",
      year: 2005,
      price: 85000,
    },
    {
      id: 2,
      title: "Atomic Habits",
      author: "James Clear",
      year: 2018,
      price: 120000,
    },
  ]);

  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [editBook, setEditBook] = useState(null);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  // Tambah / Edit Buku
  const handleSave = (book) => {
    if (editBook) {
      setBooks(
        books.map((b) =>
          b.id === editBook.id
            ? {
                ...book,
                id: editBook.id,
                year: Number(book.year),
                price: Number(book.price),
              }
            : b
        )
      );
      setEditBook(null);
    } else {
      setBooks([
        ...books,
        {
          ...book,
          id: Date.now(),
          year: Number(book.year),
          price: Number(book.price),
        },
      ]);
    }
  };

  // Edit
  const handleEdit = (book) => {
    setEditBook(book);
    setIsOpen(true);
  };

  // Hapus
  const handleDelete = (book) => {
    setSelectedBook(book);
    setDeleteOpen(true);
  };

  const confirmDelete = () => {
    setBooks(books.filter((b) => b.id !== selectedBook.id));
    setDeleteOpen(false);
  };

  // Pencarian
  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-6xl mx-auto p-8">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-bold text-blue-700">
            📚 Book Store
          </h1>

          <button
            onClick={() => {
              setEditBook(null);
              setIsOpen(true);
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
          >
            + Tambah Buku
          </button>
        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="🔍 Cari judul atau penulis..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-80 border rounded-lg p-3 mb-4"
        />

        {/* Total Buku */}
        <p className="mb-6 text-gray-600">
          Total Buku : <b>{filteredBooks.length}</b>
        </p>

        {/* List Buku */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>

      {/* Modal Tambah/Edit */}
      <BookFormModal
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
          setEditBook(null);
        }}
        onSave={handleSave}
        editBook={editBook}
      />

      {/* Modal Hapus */}
      <DeleteModal
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onDelete={confirmDelete}
        book={selectedBook}
      />
    </div>
  );
}

export default App;