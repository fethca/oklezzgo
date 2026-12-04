import { IMovie } from '@fethcat/shared/types'
import { IFilters, IRatingSource, ISource } from './types.js'

export const currentYear = new Date().getFullYear()
export const defaultRating = [0, 10]
export const defaultDateRelease = [1896, currentYear]
export const defaultDuration = [0, 18000]
export const defaultPopularity = [0, 30]
export const defaultDirectors = []
export const defaultActors = []
export const defaultPolls = []
export const defaultCountries = []
export const defaultLanguages = []
export const defaultSortValue = 'tmdb.popularity'
export const defaultSortOrder = ''
export const defaultGenres = []
export const defaultCategories = [
  'Film',
  "Long-métrage d'animation",
  'Documentaire',
  'Film DTV (direct-to-video)',
  'Film VOD (vidéo à la demande)',
]
export const defaultImage = 'tmdb'
export const defaultSource: ISource = 'senscritique'
export const defaultReleased = true
export const defaultUnfound = false
export const defaultHideWatchedWithin = '0'
export const defaultWatchedBy = []

export const ratingFields: Record<IRatingSource, string> = {
  senscritique: 'senscritique.rating',
  tmdb: 'tmdb.ratings.tmdb.value',
  letterboxd: 'letterboxd.value',
}

export const staleTime = 1000 * 60 * 60

export const defaultFilters: IFilters = {
  categories: defaultCategories,
  countries: defaultCountries,
  languages: defaultLanguages,
  dateRelease: defaultDateRelease,
  directors: defaultDirectors,
  actors: defaultActors,
  polls: defaultPolls,
  duration: defaultDuration,
  genres: defaultGenres,
  genresSource: defaultSource,
  hideWatchedWithin: defaultHideWatchedWithin,
  image: defaultImage,
  popularity: defaultPopularity,
  rating: defaultRating,
  ratingSource: defaultSource,
  released: defaultReleased,
  sortOrder: defaultSortOrder,
  sortValue: defaultSortValue,
  unfound: defaultUnfound,
  watchedBy: defaultWatchedBy,
}

export const dummyMovie: Omit<IMovie, 'opsDatas'> = {
  id: 45419890,
  senscritique: {
    actors: [],
    category: 'Film',
    countries: [],
    dateRelease: '2024-03-21',
    dateReleaseOriginal: '2024-03-21',
    directors: [],
    duration: 6840,
    frenchReleaseDate: '2024-03-21',
    genresInfos: [],
    id: 45419890,
    originalTitle: 'Dummy Movie',
    pictures: { backdrops: [], posters: [], screenshots: [] },
    polls: [],
    popularity: 24.453393901198204,
    rating: 5.1,
    slug: 'dummy',
    stats: { ratingCount: 0, wishCount: 0, recommendCount: 0, reviewCount: 0 },
    synopsis: '',
    title: 'Dummy Movie',
    yearOfProduction: 2022,
  },
  tmdb: {
    cleanTitle: 'dummymovie',
    digitalRelease: '2024-03-20T00:00:00Z',
    genres: [],
    images: [],
    imdbId: 'imdbid',
    inCinemas: '',
    originalLanguage: { id: 1, name: 'English' },
    originalTitle: 'Dummy Movie',
    popularity: 2147.281,
    ratings: {},
    runtime: 0,
    searchQuery: 0,
    sortTitle: 'dummy movie',
    studio: 'dummy',
    title: 'Dummy Movie',
    tmdbId: 359410,
    year: 2024,
  },
  providers: [],
  search: '',
  updatedAt: new Date('2024-04-05T16:33:28.186Z'),
  released: true,
  edition: false,
  popularity: 12,
}

export const apiUrl: string = import.meta.env.VITE_API_URL || '__DOCKER_COMPOSE_API_URL__'
