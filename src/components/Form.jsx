import Header from "./Header";
import { useState } from "react";
import { movies } from "../data/movies";
const formLabelClass = "text-sm font-medium";
const formInputClass =
  "flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-purple-700 focus-visible:ring-offset-2 md:text-sm";
const formTextareaClass =
  "flex min-h-[80px] w-full resize-y rounded-md border border-slate-200 bg-white px-3 py-2 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-purple-700 focus-visible:ring-offset-2 md:text-sm";
const errorClass = "text-sm text-red-500";
const errorBorderClass = "!border-red-500";
function Form({ onSubmit, onReset, errors = {} }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [movie, setMovie] = useState("");
  const [comment, setComment] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({ name, email, movie, comment });
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setMovie("");
    setComment("");
    onReset?.();
  };

  return (
    <>
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-6">
      <article className="w-full max-w-md rounded-lg border border-slate-200 bg-white text-slate-900 shadow-lg">
        <Header />

        <form onSubmit={handleSubmit}>
          <div className="space-y-6 p-6 pt-6">
            <section className="space-y-2">
              <label className={formLabelClass} htmlFor="name">
                ชื่อ <span className="text-red-500">*</span>
              </label>
              <input
                className={`${formInputClass} ${errors.name ? errorBorderClass : ""}`}
                type="text"
                id="name"
                name="name"
                placeholder="กรุณากรอกชื่อของคุณ"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
              {errors.name && <p className={errorClass}>{errors.name}</p>}
            </section>

            <section className="space-y-2">
              <label className={formLabelClass} htmlFor="email">
                อีเมล <span className="text-red-500">*</span>
              </label>
              <input
                className={`${formInputClass} ${errors.email ? errorBorderClass : ""}`}
                type="email"
                id="email"
                name="email"
                placeholder="example@email.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              {errors.email && <p className={errorClass}>{errors.email}</p>}
            </section>

            <section className="space-y-3">
              <p className={formLabelClass}>
                เลือกหนังที่คุณชอบ <span className="text-red-500">*</span>
              </p>
              <div
                className={`grid gap-2 space-y-3 rounded-md border border-transparent p-2 ${
                  errors.movie ? errorBorderClass : ""
                }`}
              >
                {movies.map((movieItem) => (
                  <label
                    key={movieItem.id}
                    className="flex cursor-pointer items-start gap-2 rounded-md p-2 transition-colors hover:bg-slate-100"
                    htmlFor={movieItem.id}
                  >
                    <input
                      className="mt-1 size-4 shrink-0 cursor-pointer accent-purple-700"
                      type="radio"
                      id={movieItem.id}
                      name="movie"
                      value={movieItem.id}
                      checked={movie === movieItem.id}
                      onChange={(event) => setMovie(event.target.value)}
                    />
                    <span className="grid gap-1">
                      <span className="cursor-pointer text-sm font-medium leading-none">
                        {movieItem.title} ({movieItem.year})
                      </span>
                      <span className="text-sm text-slate-500">
                        Director: {movieItem.director}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
              {errors.movie && <p className={errorClass}>{errors.movie}</p>}
            </section>

            <section className="space-y-2">
              <label className={formLabelClass} htmlFor="comment">
                ความคิดเห็นเกี่ยวกับหนัง
              </label>
              <textarea
                className={`${formTextareaClass} ${errors.comment ? errorBorderClass : ""}`}
                id="comment"                
                name="comment"
                rows="4"
                placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
                value={comment}
                onChange={(event) => setComment(event.target.value)}
              />
            </section>
          </div>

          <footer className="flex items-center justify-between border-t border-slate-200 p-6 pt-4">
            <button
              className="inline-flex h-10 cursor-pointer items-center gap-1 rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-100"
              type="button"
              onClick={handleReset}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4"
                aria-hidden="true"
              >
                <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
                <path d="M21 3v5h-5" />
                <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
                <path d="M8 16H3v5" />
              </svg>
              รีเซ็ต
            </button>

            <button
              className="inline-flex h-10 cursor-pointer items-center gap-1 rounded-md bg-gradient-to-r from-purple-700 to-indigo-600 px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
              type="submit"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4"
                aria-hidden="true"
              >
                <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
                <path d="m21.854 2.147-10.94 10.939" />
              </svg>
              ส่งแบบสำรวจ
            </button>
          </footer>
        </form>
      </article>
    </main>
    </>
  );
}

export default Form;
