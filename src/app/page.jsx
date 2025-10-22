"use client";
import Link from "next/link";

export default function Contact() {
  async function handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const name = formData.get("name");
    const body = formData.get("body");

    await fetch("/api/comentarios", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, body }),
    });

    e.target.reset(); 
    alert("Comentario creado correctamente");
  }

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-4 text-center">Crea un comentario</h1>

      <div>
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-md rounded-2xl p-8 space-y-6"
        >
          <div>
            <label className="block text-sm font-medium mb-1">Nombre</label>
            <input
              type="text"
              name="name"
              placeholder="Nombre"
              className="w-full border rounded-md px-3 py-2 focus:ring focus:ring-pink-200 transition outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Comentario</label>
            <textarea
              name="body"
              rows="3"
              placeholder="Cuerpo del comentario"
              className="w-full border border-black/30 rounded-lg px-4 py-2 focus:outline-none focus:ring focus:ring-pink-200"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-pink-200 py-2 rounded-md hover:bg-pink-100 transition border border-pink-300 font-medium"
          >
            Crear Comentario
          </button>
        </form>
      </div>
    </section>
  );
}
