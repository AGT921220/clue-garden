# Clue Garden - Core #

All the logic associated to the Clue Garden mobile app.

## Reducer structure ##

Let's use [fractal](https://hackernoon.com/fractal-a-react-app-structure-for-infinite-scale-4dab943092af)!

## Useful links ##

- `rexuxsauce` >> https://github.com/jkeam/reduxsauce
- `reselect` >> https://github.com/reduxjs/reselect
- `@mrnkr/entity` >> https://ngrx.io/guide/entity/adapter (the code in the library I copied and pasted - had to remove some Angular dependencies 🤷🏻‍♂️)

## Miscellaneous information ##

- `reduxsauce` is installed from my fork for now because the typings were outdated (made a PR with a small update and as soon as it gets merged and released we can go back to regular channels).
- `@mrnkr/entity` has some utilities for working with lists within the state primarily, thanks to it operations like sorting, adding, removing, ..., become trivial one-liners 🤓
