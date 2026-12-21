# Leegality Store – Product Listing & Detail Page

## Setup Instructions

1. Clone the repository:

   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:

   ```bash
   cd <project-folder>
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in the terminal.

## Assumptions Made

- Product data comes from the public DummyJSON API.
- All products are fetched initially and filtering and pagination are handled on the client side.
- Serach,Cart, profile, account buttons are present for UI completeness, but they do not yet perform actions.
- The product detail page is expected to load by route parameter using /product/:id.

## Architectural Decisions

- Vite was used for a fast React development workflow and simple production builds.
- Separate reusable components are used for the header, sidebar, product grid, product cards, pagination.
-  A custom `useProducts` hook handles fetching products and categories, along with loading and error states.
-  API calls are maintained separately in the services folder, while pages handle application-level logic.
- Used for navigation between product listing and product detail pages.
- Filtering is performed on the fetched product data to allow immediate updates without repeated API requests.
- Session Storage:Used to preserve filter selections when navigating between pages.

## Improvements If Given More Time

- Implement server-side filtering and pagination for better performance with larger datasets.
- Add search functionality for products.
- Add loading skeletons for the grid and detail view.
- Replace hard-coded UI actions like cart/profile with real interactions.

