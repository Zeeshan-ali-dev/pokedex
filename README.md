````
# PokeDex

## Installation

```bash
npm i
```

## Run

```bash
npm run dev
```

## Description

This project displays a grid of Pokémon fetched from the PokéAPI. Each Pokémon card shows its image and name, and links to a detailed page with stats, abilities, and types.
The app also remembers your last scroll position when navigating back from the details page and uses lazy loading for images to improve performance.

## Design Notes

- The design uses TailwindCSS for a clean, responsive, and modern look.
- React Query provides smart caching and smooth loading states.
- Pokémon images are lazy-loaded for faster initial rendering.

## If I Had More Time

- Add tests with Vitest and MSW for better reliability.
- Implement search and filtering for Pokemon.
- Add dark/light mode themes.
- Add pagination or infinite scroll for smoother navigation.
- Include a toggle for shiny sprites and more animations.
````
