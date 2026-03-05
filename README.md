# CS — Ticket System

A React-based Customer Support Ticket System that lets support teams view, track, and resolve customer tickets in real time.

## 🔗 Links

- **Live Site:** [cs-ticket-system-project-hr.netlify.app](https://cs-ticket-system-project-hr.netlify.app/)
- **GitHub Repository:** [github.com/hridoy997/CS-Ticket-System](https://github.com/hridoy997/CS-Ticket-System.git)

## Live Features

- **Navbar** — Sticky navigation bar with logo, menu links, and a "+ New Ticket" button. Collapses to hamburger menu on mobile.
- **Banner** — Gradient stat cards showing live counts of In-Progress and Resolved tickets.
- **Customer Tickets** — 12 pre-loaded tickets displayed in a responsive 2-column card grid.
- **Task Status Panel** — Click any ticket card to add it to the task panel. A green "Complete" button resolves the task.
- **Resolved List** — Completed tickets move to a resolved section and are removed from the ticket grid.
- **React-Toastify** — All user interactions trigger styled toast notifications instead of native browser alerts.
- **Fully Responsive** — Works on desktop, tablet, and mobile screens.

## Tech Stack

- React.js (Vite)
- Vanilla CSS
- React-Toastify

## Getting Started

```bash
npm install
npm run dev
```

---

## React Concepts Q&A

### What is JSX, and why is it used?

JSX (JavaScript XML) is a syntax extension for JavaScript that allows you to write HTML-like markup directly inside JavaScript code. React uses it because it makes UI structure readable and co-located with the logic that drives it. Under the hood, JSX is compiled by Babel into `React.createElement()` calls, so the browser never sees JSX directly — it always runs plain JavaScript.

```jsx
// JSX
const element = <h1>Hello, world!</h1>;

// Compiled output
const element = React.createElement("h1", null, "Hello, world!");
```

---

### What is the difference between State and Props?

|              | **State**                                   | **Props**                                |
| ------------ | ------------------------------------------- | ---------------------------------------- |
| **Owned by** | The component itself                        | The parent component                     |
| **Mutable?** | Yes — via `setState` / `useState`           | No — read-only inside the child          |
| **Purpose**  | Tracks internal data that changes over time | Passes data & callbacks down to children |
| **Example**  | `const [count, setCount] = useState(0)`     | `<Banner inProgressCount={3} />`         |

In this project, `tickets`, `taskList`, and `resolvedList` are **state** managed in `App`. The counts passed to `<Banner>` and the handlers passed to `<TicketCard>` are **props**.

---

### What is the `useState` hook, and how does it work?

`useState` is a React hook that adds local state to a functional component. It returns a pair: the current state value and a setter function. Calling the setter schedules a re-render with the new value.

```jsx
const [taskList, setTaskList] = useState([]); // initial value = empty array

// Adding an item triggers a re-render
setTaskList((prev) => [...prev, newTicket]);
```

React batches state updates and re-renders the component (and its children) whenever state changes, keeping the UI in sync with the data.

---

### How can you share state between components in React?

The most common pattern is **lifting state up** — moving the shared state to the closest common ancestor and passing it down via props.

In this project, `App` owns `tickets`, `taskList`, and `resolvedList`. It passes:

- Data down as props (`tasks={taskList}`)
- Updater functions down as callback props (`onAddToTask={handleAddToTask}`)

Child components call those callbacks to update the shared state, and every component that receives the data as a prop automatically re-renders.

For deeply nested trees, React's **Context API** (`createContext` / `useContext`) avoids prop-drilling. For larger apps, external stores like **Redux** or **Zustand** are common.

---

### How is event handling done in React?

React uses camelCase synthetic event names and passes handler functions as JSX props:

```jsx
// Native HTML
<button onclick="handleClick()">Click</button>

// React
<button onClick={handleClick}>Click</button>
```

Handlers receive a **SyntheticEvent** object that wraps the native browser event with a consistent, cross-browser API. You can prevent default behaviour with `e.preventDefault()` and stop propagation with `e.stopPropagation()`.

In this project, clicking a `<TicketCard>` calls `onAddToTask(ticket)`, and clicking the Complete button calls `onComplete(task)`. Both are passed as props from `App`, keeping all state logic centralised.
