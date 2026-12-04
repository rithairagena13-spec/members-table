# Abanyamuryango – Members Directory

A responsive members directory built with **React 19, TanStack Query, and Tailwind CSS**. The application allows users to browse, search, filter, sort, and paginate member records retrieved from the DummyJSON API.

## Project Overview

Abanyamuryango is a cooperative member management interface designed around a clean and accessible data table. It demonstrates server-side data management, URL-synchronized table state, caching, and responsive UI development.

## Features

- **Server-side pagination:** Browse members across multiple pages.
- **Page-size selection:** Display 10, 20, or 50 members per page.
- **Server-side sorting:** Sort supported columns in ascending or descending order.
- **Debounced search:** Search members with a 400ms delay to reduce unnecessary API requests.
- **Gender filtering:** Filter members by female or male.
- **URL synchronization:** Keep pagination, sorting, search, and filter settings in the URL.
- **Browser navigation:** Support Back and Forward navigation.
- **Data caching:** Use TanStack Query to cache requests and retain previous page data.
- **Next-page prefetching:** Load the next page in advance for smoother navigation.
- **Loading states:** Display skeleton placeholders while data loads.
- **Error handling:** Provide retry functionality when requests fail.
- **Empty states:** Display helpful feedback when no members match the search.
- **Responsive layout:** Support smaller screens with a horizontally scrollable table.

## Technologies Used

- React 19
- Vite
- JavaScript (ES6+)
- Tailwind CSS
- TanStack Query
- Lucide React
- DummyJSON Users API

## API Integration

The application retrieves member information from the DummyJSON Users API.

Base URL: `https://dummyjson.com`

| Operation | Endpoint |
|---|---|
| Fetch members | `/users` |
| Search members | `/users/search` |
| Filter by gender | `/users/filter` |
| Pagination | `limit` and `skip` |
| Sorting | `sortBy` and `order` |

The application retrieves selected member fields, including names, email addresses, phone numbers, age, gender, company, and address.

**API limitation:** The search and gender-filter endpoints are separate operations. Selecting one clears the other criterion.

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone <your-repository-url>
```

Navigate into the project:

```bash
cd members-table
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### Build for Production

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Responsive Design Decision

The members directory uses a **horizontal scroll container** for the data table.

On smaller screens, the table maintains a readable minimum width while allowing horizontal scrolling. This prevents important member information and table columns from becoming excessively compressed.

The surrounding dashboard layout adapts to different screen sizes.

## URL-Synchronized Table State

The application stores table settings in URL query parameters.

Example:

```text
?page=3&sortBy=age&order=desc
```

This makes table views shareable and allows users to navigate between previous and next table states using browser history.

## Project Structure

```text
src/
├── api/
│   ├── client.js
│   └── users.js
├── components/
│   ├── EmptyState.jsx
│   └── ErrorState.jsx
├── features/
│   └── users/
│       ├── queries.js
│       ├── UsersTable.jsx
│       ├── TableToolbar.jsx
│       ├── TablePagination.jsx
│       └── SortableHeader.jsx
├── hooks/
│   ├── useDebounce.js
│   └── useTableParams.js
├── App.jsx
├── main.jsx
└── index.css
```

## Testing Checklist

- [ ] Navigate through all available pages.
- [ ] Change the page size.
- [ ] Sort table columns in ascending and descending order.
- [ ] Search for members.
- [ ] Confirm search is debounced.
- [ ] Filter members by gender.
- [ ] Confirm changing search or filter resets pagination.
- [ ] Test browser Back and Forward navigation.
- [ ] Open a URL with predefined table parameters.
- [ ] Test an empty search result using `zzzz`.
- [ ] Test the error state and retry functionality.
- [ ] Check keyboard accessibility.
- [ ] Verify the layout on a 360px-wide screen.

## Screenshots

Add screenshots of the application here after completing the final tests.

### Desktop View

<!-- Add desktop screenshot here -->

### Mobile View

<!-- Add mobile screenshot here -->

### Empty State

<!-- Add empty-state screenshot here -->

### Error State

<!-- Add error-state screenshot here -->

## Team Members

- **[Your Name]**
- **[Pair Member's Name]**

## Learning Objectives

This project demonstrates practical experience with:

- Server-side data fetching.
- TanStack Query and query caching.
- Pagination and sorting.
- Debounced search.
- API filtering.
- URL state management.
- Responsive and accessible table design.
- Loading, empty, and error handling.

## Acknowledgements

- [DummyJSON](https://dummyjson.com/) for providing sample user data.
- [TanStack Query](https://tanstack.com/query/latest) for server-state management.
- [Tailwind CSS](https://tailwindcss.com/) for styling.
- [Lucide](https://lucide.dev/) for icons.

---

**Abanyamuryango – Cooperative Members Directory**

Built with React and TanStack Query.
