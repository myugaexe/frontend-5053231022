// TODO(Level 8-10): komponen TANPA props — aplikasi todo yang tersambung ke
// API lewat fungsi di '../api/todos' (JANGAN memanggil fetch() langsung di
// sini):
// - saat pertama tampil: ambil daftar (getTodos) dan tampilkan sebagai <li>,
//   tiap <li> berisi checkbox berlabel title + tombol "Hapus",
// - form dengan input berlabel "Todo baru" + tombol "Tambah": panggil
//   addTodo(title), lalu tambahkan todo HASIL RESPONS ke akhir daftar dan
//   kosongkan input,
// - klik checkbox: panggil updateTodo(id, !completed), lalu ganti todo itu di
//   state dengan HASIL RESPONS,
// - klik "Hapus": panggil hapusTodo(id), lalu buang todo itu dari state.
// Lihat SOAL.md untuk kontrak lengkap.
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { addTodo, getTodos, hapusTodo, updateTodo } from "../api/todos";
import type { Todo } from "../types";

function pesan(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

export function AplikasiTodoApi() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [judul, setJudul] = useState<string>("");

  useEffect(() => {
    let batal = false;
    getTodos()
      .then((data) => {
        if (!batal) setTodos(data);
      })
      .catch((err: unknown) => {
        if (!batal) setError(pesan(err));
      })
      .finally(() => {
        if (!batal) setLoading(false);
      });
    return () => {
      batal = true;
    };
  }, []);

  async function handleTambah(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const title = judul.trim();
    if (!title) return;
    try {
      const baru = await addTodo(title);
      setTodos((prev) => [...prev, baru]);
      setJudul("");
      setError(null);
    } catch (err) {
      setError(pesan(err));
    }
  }

  async function handleToggle(todo: Todo) {
    try {
      const hasil = await updateTodo(todo.id, !todo.completed);
      setTodos((prev) => prev.map((t) => (t.id === todo.id ? hasil : t)));
      setError(null);
    } catch (err) {
      setError(pesan(err));
    }
  }

  async function handleHapus(id: number) {
    try {
      await hapusTodo(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
      setError(null);
    } catch (err) {
      setError(pesan(err));
    }
  }

  return (
    <div>
      <form onSubmit={handleTambah}>
        <label>
          Todo baru
          <input value={judul} onChange={(e) => setJudul(e.target.value)} />
        </label>
        <button type="submit">Tambah</button>
      </form>

      {loading && <p>Memuat...</p>}
      {error && <p>Terjadi error: {error}</p>}

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <label>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggle(todo)}
              />
              {todo.title}
            </label>
            <button type="button" onClick={() => handleHapus(todo.id)}>
              Hapus
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AplikasiTodoApi;
