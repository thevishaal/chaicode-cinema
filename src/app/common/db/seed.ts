import { db } from ".";
import { moviesTable, seatsTable, showsTable } from "./schema";

const MOVIES = [
  {
    title: "Dhurandhar",
    language: "Hindi",
    duration: 214,
    posterUrl: "/images/dhurandhar.jpeg",
    release_date: "2025-12-05",
  },
  {
    title: "KGF Chapter 2",
    language: "Hindi",
    duration: 166,
    posterUrl: "/images/kgf2.jpg",
    release_date: "2022-04-14",
  },
  {
    title: "Pushpa 2",
    language: "Telugu",
    duration: 200,
    posterUrl: "/images/pushpa2.jpg",
    release_date: "2024-12-05",
  },
  {
    title: "Oppenheimer",
    language: "English",
    duration: 180,
    posterUrl: "/images/oppenheimer.jpg",
    release_date: "2023-07-21",
  },
  {
    title: "Jawan",
    language: "Hindi",
    duration: 169,
    posterUrl: "/images/jawan.jpeg",
    release_date: "2023-09-07",
  },
  {
    title: "Pathaan",
    language: "Hindi",
    duration: 146,
    posterUrl: "/images/pathaan.jpg",
    release_date: "2023-01-25",
  },
];

async function seed() {
  console.log("[Seed] starting...");

  // Movies
  const insertedMovies = await db
    .insert(moviesTable)
    .values(MOVIES)
    .onConflictDoNothing()
    .returning({ id: moviesTable.id, title: moviesTable.title });

  if (insertedMovies.length === 0) {
    console.log("[Seed] Movies already exist — skipping...");
  } else {
    console.log(`[Seed] Inserted ${insertedMovies.length} movie(s).`);
  }

  // to insert seat
  const seats = Array.from({ length: 6 }, (_, rowIndex) => {
    const row = String.fromCharCode(65 + rowIndex); // A, B, C, D, E, F

    return Array.from({ length: 10 }, (_, seatIndex) => ({
      name: `${row}${seatIndex + 1}`,
    }));
  }).flat();

  await db.insert(seatsTable).values(seats);

  // shows
  const movies = await db.select().from(moviesTable);

  const shows = [];

  for (const movie of movies) {
    if (shows.length >= 10) break;

    // 10 days ke andar current day
    const date = new Date();
    date.setDate(date.getDate() + Math.floor(shows.length / 2));

    // 2 shows per day: 10 AM & 6 PM
    const showNumber = shows.length % 2;
    const startTime = new Date(date);

    if (showNumber === 0) {
      startTime.setHours(10, 0, 0, 0);
    } else {
      startTime.setHours(18, 0, 0, 0);
    }

    const endTime = new Date(startTime.getTime() + movie.duration * 60 * 1000);

    shows.push({
      movieId: movie.id,
      startTime,
      endTime,
    });
  }

  await db.insert(showsTable).values(shows).onConflictDoNothing();

  console.log(`[Seed] done..`);
  process.exit(0);
}

seed().catch((err) => {
  console.log("[Seed] failed:", err);
  process.exit(1);
});
