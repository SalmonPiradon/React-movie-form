import Header from "./Header";
import { getMovieById } from "../data/movies";

function FormResult({ data, onRestart }) {
  const selectedMovie = getMovieById(data.movie);
  const movieTitle = selectedMovie?.title ?? data.movie;
  const hasComment = data.comment.trim().length > 0;

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-6">
      <article className="w-full max-w-md overflow-hidden rounded-lg border border-slate-200 bg-white text-slate-900 shadow-lg">
        <Header />

        <section className="space-y-4 p-6">
          <div className="space-y-4 rounded-lg border border-green-200 bg-green-50 p-4">
            <div className="flex items-center gap-2 text-green-700">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5 shrink-0"
                aria-hidden="true"
              >
                <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                <path d="m9 11 2 2 4-4" />
              </svg>
              <h2 className="text-base font-semibold">ส่งแบบสำรวจสำเร็จ!</h2>
            </div>

            <dl className="space-y-2 text-sm">
              <div className="flex items-start justify-between gap-4">
                <dt className="text-slate-600">ชื่อ:</dt>
                <dd className="text-right font-medium text-slate-900">{data.name}</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-slate-600">อีเมล:</dt>
                <dd className="break-all text-right font-medium text-slate-900">{data.email}</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-slate-600">หนังที่เลือก:</dt>
                <dd className="text-right font-medium text-purple-700">{movieTitle}</dd>
              </div>
            </dl>

            {hasComment && (
              <>
                <hr className="border-green-200" />
                <div className="space-y-2">
                  <p className="text-sm text-slate-600">ความคิดเห็น:</p>
                  <p className="rounded-md border border-slate-200 bg-white p-3 text-sm text-slate-900">
                    {data.comment}
                  </p>
                </div>
              </>
            )}
          </div>

          <button
            className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800"
            type="button"
            onClick={onRestart}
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
            ทำแบบสำรวจใหม่
          </button>
        </section>
      </article>
    </main>
  );
}

export default FormResult;
