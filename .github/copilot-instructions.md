# Copilot Instructions for ecomfrontend

## Project Overview
- This is a React + Vite e-commerce frontend, organized for modularity and scalability.
- Main entry: `src/main.jsx` bootstraps the app.
- Routing is handled via `react-router-dom` (see `Navbar.jsx` for navigation patterns).
- Context API is used for global state (see `src/Context/ShopContext.jsx`).
- Product data is imported from `src/assets/all_product.js` and accessed via context.

## Directory Structure
- `src/Components/`: Reusable UI components, grouped by feature (e.g., `Navbar`, `Item`, `Footer`).
- `src/Pages/`: Page-level components, each representing a route/view (e.g., `ShopCategory.jsx`, `Cart.jsx`).
- `src/Context/`: App-wide state management (currently only `ShopContext`).
- `src/assets/`: Static assets and product data.

## Developer Workflows
- **Start Dev Server:** `npm run dev` (or `yarn dev`) from `ecomfrontend` directory.
- **Build for Production:** `npm run build`
- **Preview Production Build:** `npm run preview`
- **Lint:** `npm run lint` (uses ESLint, config in `eslint.config.js`).
- No test scripts or test files are present.

## Patterns & Conventions
- **Component Imports:** Use relative imports from `src/Components` and `src/assets`.
- **Styling:** Each component/page has a corresponding CSS file in the same folder.
- **Props:** Pages/components expect props for dynamic rendering (e.g., `ShopCategory` expects `banner` and `category`).
- **Context Usage:** Access global product data via `ShopContext` (see example in `ShopCategory.jsx`).
- **Routing:** Use `<Link>` from `react-router-dom` for navigation; routes are defined in the main app file.
- **Product Rendering:** Filter and map over `all_product` for category-specific views (see `ShopCategory.jsx`).

## Integration Points
- **External Dependencies:**
  - React 19
  - Vite (build tool)
  - react-router-dom (routing)
- **No backend/API integration** is present; all data is local/static.

## Example: Rendering Category Products
```jsx
const { all_product } = React.useContext(ShopContext);
{all_product.map((item) => (
  item.category === props.category ? <Item ... /> : null
))}
```

## Key Files
- `src/Context/ShopContext.jsx`: Context setup and product data provider.
- `src/Pages/ShopCategory.jsx`: Example of context usage and product filtering.
- `src/Components/Navbar/Navbar.jsx`: Routing and navigation pattern.
- `vite.config.js`, `eslint.config.js`: Build and lint configuration.

---
If any conventions or workflows are unclear or missing, please provide feedback to improve these instructions.
