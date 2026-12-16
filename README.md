## Live-versioner

| Version | Link |
|---|---|
| Context API + useReducer | https://state-management-todo.vercel.app/ |
| Redux Toolkit | https://state-management-todo-ya3z.vercel.app/ |

## Struktur

```
state-management-todo/
├── todo-context/   Context API + useReducer
│   └── src/
│       ├── reducers/tasksReducer.js    opdateringslogik (switch + spread)
│       ├── context/TasksContext.js     TasksContext + TasksDispatchContext
│       └── context/TasksProvider.jsx   useReducer + Provider
└── todo-redux/     Redux Toolkit
    └── src/
        ├── store/tasksSlice.js         createSlice (Immer)
        ├── store/store.js              configureStore
        └── main.jsx                    <Provider store={store}>
```

Komponenterne (`Layout`, `Main`, `TaskList`, `TaskItem`, `AddTaskForm`) er ens i begge versioner. De læser state med `useContext` i Context-versionen og med `useSelector` / `useDispatch` i Redux-versionen.

## Resultater

| | Context API + useReducer | Redux Toolkit |
|---|---|---|
| Filer til state management | 3 | 2 (+ `<Provider>` i `main.jsx`) |
| Linjer til state management | 57 | 38 (+ 3 i `main.jsx`) |
| Ekstra pakker | 0 | 2 (`@reduxjs/toolkit`, `react-redux`) |
| Lister, der re-renderer ved ny opgave i én liste | 3 af 3 | 1 af 3 |
| Komponenter, der re-renderer ved ny opgave | 14 | 5 |

Re-renders er målt med React DevTools' Profiler ved at tilføje én opgave til Job-listen.

## Kør lokalt

```bash
cd todo-context   # eller: cd todo-redux
npm install
npm run dev
```

## Teknologier

React 19, Vite, Redux Toolkit, React Redux, Git/GitHub og Vercel.

Reduceren i Context-versionen er tilpasset fra react.dev ("Extracting State Logic into a Reducer"). Designet er inspireret af et udkast lavet med Lovable og tilpasset til appens egne komponenter.
