import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/authProvider';
import ProtectedRoute from './components/ProtectedRoute';
import Header from './components/Header';
import Home from './pages/Home';
import PostDetail from './pages/PostDetail';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import CreatePost from './pages/CreatePost';
import EditPost from './pages/EditPost';
import UserProfile from './pages/UserProfile';
import EditProfile from './pages/EditProfile';
import './App.css';




function App(){
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/posts/:id" element={<PostDetail />} />

            <Route path="/register" element={<RegisterPage />} />
            <Route path ="/login" element={<LoginPage/>} />

            <Route
              path = "/posts/create"
              element=
              {<ProtectedRoute>
                <CreatePost/>
              </ProtectedRoute>}
            />
            <Route
              path = "/posts/:id/edit"
              element=
              {<ProtectedRoute>
                <EditPost/>
              </ProtectedRoute>}
            />

            <Route
              path = "/users/:id"
              element={<UserProfile/>}
            />
            <Route
            path = "/users/:id/edit"
            element=
            {<ProtectedRoute>
              <EditProfile/>
            </ProtectedRoute>
            }/>

          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}
export default App
