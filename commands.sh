# create a new turbo monorepo
pnpm dlx create-turbo@latest  

# install turbo globally
pnpm add turbo --global
pnpm setup # if you haven't already set up the monorepo

# install turbo locally in the project
pnpm add turbo -w

# run the development server
turbo dev 