// Screenshots for the earlier projects in earlier.ts, keyed by slug.
import type { ImageMetadata } from 'astro';
import weddingRsvp from '../assets/weddingRsvp.png';
import wedsnap from '../assets/wedsnap.webp';
import schoolManager from '../assets/school-manager.webp';
import pokemon from '../assets/pokemon-guessing-game.webp';
import landingPage from '../assets/landing-page.webp';
import adminDashboard from '../assets/admin-dashboard.webp';
import rockPaperScissors from '../assets/rock-paper-scissors.webp';
import etchASketch from '../assets/etch-a-sketch.webp';
import calculator from '../assets/calculator.webp';
import signupForm from '../assets/signup-form.webp';
import library from '../assets/library.webp';
import ticTacToe from '../assets/tic-tac-toe.webp';
import restaurantPage from '../assets/restaurant-page.webp';
import todoList from '../assets/todo-list.webp';
import weatherApp from '../assets/weather-app.webp';
import battleship from '../assets/battleship.webp';
import cvApplication from '../assets/cv-application.webp';
import memoryCard from '../assets/memory-card.webp';
import shoppingCart from '../assets/shopping-cart.webp';

export const earlierShots: Record<string, ImageMetadata> = {
  'wedding-rsvp': weddingRsvp,
  wedsnap,
  'school-manager': schoolManager,
  'pokemon-guessing-game': pokemon,
  'landing-page': landingPage,
  'admin-dashboard': adminDashboard,
  'rock-paper-scissors': rockPaperScissors,
  'etch-a-sketch': etchASketch,
  calculator,
  'signup-form': signupForm,
  library,
  'tic-tac-toe': ticTacToe,
  'restaurant-page': restaurantPage,
  'todo-list': todoList,
  'weather-app': weatherApp,
  battleship,
  'cv-application': cvApplication,
  'memory-card': memoryCard,
  'shopping-cart': shoppingCart,
};
