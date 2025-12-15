// EcmaScript 5 -> EcmaScript 6
// var
// let можно изменить
// const не можем изменить(если изменили выходить ошибка)

// function    блок кода

const shows = [
  {
    title: "Breaking Bad",
    year: 2008,
    genre: "Crime",
    rating: 9.5,
    seasons: 5,
    duration: 47,
    finished: true,
    actors: ["Bryan Cranston", "Aaron Paul"],
    country: "USA"
  },
  {
    title: "Game of Thrones",
    year: 2011,
    genre: "Fantasy",
    rating: 9.2,
    seasons: 8,
    duration: 55,
    finished: true,
    actors: ["Emilia Clarke", "Kit Harington"],
    country: "USA"
  },
  {
    title: "Stranger Things",
    year: 2016,
    genre: "Sci-Fi",
    rating: 8.7,
    seasons: 4,
    duration: 50,
    finished: false,
    actors: ["Millie Bobby Brown"],
    country: "USA"
  },
  {
    title: "The Boys",
    year: 2019,
    genre: "Action",
    rating: 8.8,
    seasons: 4,
    duration: 60,
    finished: false,
    actors: ["Karl Urban"],
    country: "USA"
  },
  {
    title: "The Wire",
    year: 2002,
    genre: "Crime",
    rating: 9.3,
    seasons: 5,
    duration: 59,
    finished: true,
    actors: ["Dominic West"],
    country: "USA"
  },
  {
    title: "Chernobyl",
    year: 2019,
    genre: "Drama",
    rating: 9.4,
    seasons: 1,
    duration: 70,
    finished: true,
    actors: ["Jared Harris"],
    country: "UK"
  },
  {
    title: "Sherlock",
    year: 2010,
    genre: "Detective",
    rating: 9.1,
    seasons: 4,
    duration: 90,
    finished: true,
    actors: ["Benedict Cumberbatch"],
    country: "UK"
  },
  {
    title: "Friends",
    year: 1994,
    genre: "Comedy",
    rating: 8.9,
    seasons: 10,
    duration: 22,
    finished: true,
    actors: ["Jennifer Aniston"],
    country: "USA"
  },
  {
    title: "Dark",
    year: 2017,
    genre: "Sci-Fi",
    rating: 8.8,
    seasons: 3,
    duration: 53,
    finished: true,
    actors: ["Louis Hofmann"],
    country: "Germany"
  },
  {
    title: "The Mandalorian",
    year: 2019,
    genre: "Sci-Fi",
    rating: 8.8,
    seasons: 3,
    duration: 40,
    finished: false,
    actors: ["Pedro Pascal"],
    country: "USA"
  }
];


// 1. Рейтинг каждого сериала
shows.forEach(show => {
  console.log(`${show.title} — рейтинг: ${show.rating}`);
});


// 2. Форматированный список сериалов
const formattedShows = shows.map(show =>
  `${show.title} (${show.year}) — ${show.seasons} сезонов`
);
console.log(formattedShows);


// 3. Сериалы, которые не закончены
const unfinishedShows = shows.filter(show => !show.finished);
console.log(unfinishedShows);


// 4. Первый сериал с более чем 5 сезонами
const moreThanFiveSeasons = shows.find(show => show.seasons > 5);
console.log(moreThanFiveSeasons);


// 5. Есть ли сериал с рейтингом выше 9
const hasHighRating = shows.some(show => show.rating > 9);
console.log(hasHighRating);


// 6. Все сериалы вышли после 2000 года
const allAfter2000 = shows.every(show => show.year > 2000);
console.log(allAfter2000);


// 7. Средний рейтинг всех сериалов
const averageRating =
  shows.reduce((sum, show) => sum + show.rating, 0) / shows.length;
console.log(averageRating);


// 8. Сортировка по рейтингу
const sortedByRating = [...shows].sort((a, b) => b.rating - a.rating);
console.log(sortedByRating);



