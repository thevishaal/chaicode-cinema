import { sql } from "drizzle-orm";
import pg, { pgTable } from "drizzle-orm/pg-core";

// timestamps for all tables
const timestamps = {
  createdAt: pg.timestamp("created_at").defaultNow().notNull(),
  updatedAt: pg
    .timestamp("updated_at")
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
};

// movies table
export const moviesTable = pg.pgTable("movies", {
  id: pg.serial("id").primaryKey(),
  title: pg.varchar("title", { length: 500 }).notNull(),
  language: pg.varchar("language", { length: 50 }).notNull(),
  duration: pg.integer().notNull(),
  posterUrl: pg.varchar("poster_url", { length: 600 }),
  release_date: pg.date(),
  ...timestamps,
});

// users table
export const usersTable = pg.pgTable("users", {
  id: pg.uuid("id").defaultRandom().primaryKey(),
  name: pg.varchar("name", { length: 255 }).notNull(),
  email: pg.varchar("email", { length: 322 }).notNull().unique(),
  isVerified: pg.boolean("is_verified").default(false),
  verificationToken: pg.text("verification_token"),
  verificationTokenExpiresAt: pg.timestamp("verification_token_exp_at"),
  password: pg.varchar("password", { length: 66 }).notNull(),
  resetToken: pg.text("reset_token"),
  resetTokenExpiresAt: pg.timestamp("reset_token_exp_at"),
  ...timestamps,
});

// shows tables
export const showsTable = pg.pgTable(
  "shows",
  {
    id: pg.serial("id").primaryKey(),
    movieId: pg
      .integer("movie_id")
      .references(() => moviesTable.id)
      .notNull(),
    startTime: pg.timestamp("start_time").notNull(),
    endTime: pg.timestamp("end_time").notNull(),
    ...timestamps,
  },
  (t) => ({
    uniqueMovieShow: pg.unique("unique_movie_show").on(t.movieId, t.startTime),
  }),
);

// seats table
export const seatsTable = pg.pgTable("seats", {
  id: pg.serial("id").primaryKey(),
  name: pg.varchar("name", { length: 5 }).notNull().unique(),
  isBooked: pg.integer("is_booked").notNull().default(0),
  ...timestamps,
});

// bookings table
export const bookingTable = pg.pgTable(
  "bookings",
  {
    id: pg.uuid("id").defaultRandom().primaryKey(),
    userId: pg
      .uuid("user_id")
      .references(() => usersTable.id)
      .notNull(),
    showId: pg
      .integer("show_id")
      .references(() => showsTable.id)
      .notNull(),
    seatId: pg
      .integer("seat_id")
      .references(() => seatsTable.id)
      .notNull(),
    status: pg.varchar("status").default("confirmed").notNull(),
    bookedAt: pg.timestamp("booked_at").defaultNow().notNull(),
    ...timestamps,
  },
  (t) => {
    return {
      uniqueShowSeat: pg
        .uniqueIndex("unique_show_seat_idx")
        .on(t.showId, t.seatId)
        .where(sql`${t.status} = ${"confirmed"}`),
    };
  },
);
