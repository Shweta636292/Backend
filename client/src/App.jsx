
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddBook from "./pages/AddBook";
import Books from "./pages/book";
import MyBorrowedBooks from "./pages/MyBorrowedBooks";
import BorrowBook from "./pages/BorrowBook";
import Fines from "./pages/Fines";
import Profile from "./pages/Profile";
import Notifications from "./pages/Notifications";
import UserManagement from "./pages/UserManagement";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import BookDetails from "./pages/BookDetails";

<Route path="/books/:id" element={<BookDetails />} />

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
       <Route path="/books/add" element={<AddBook />} />
       <Route path="/dashboard" element={<Dashboard />} />
       <Route path="/books" element={<book />} />
       <Route path="/borrow-book" element={<BorrowBook />} />
       <Route path="/fines" element={<Fines />} />
       <Route path="/profile" element={<Profile />} />
       <Route path="/reports" element={<Reports />} />
       <Route path="/settings" element={<Settings />} />
       <Route path="/notifications" element={<Notifications />} />
       <Route
  path="/users"
  element={<UserManagement />}
/>
       <Route
  path="/my-borrowed-books"
  element={<MyBorrowedBooks />}
/>
      
      </Routes>
    </BrowserRouter>
  );
}

export default App;
