import { ApolloProvider } from '@apollo/client/react';
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router';
import './App.css';
import PostDetails from './components/PostDetails';
import PostList from './components/PostList';

function App({ client, Router = BrowserRouter }) {
  return (
    <ApolloProvider client={client}>
      <Router>
        <div className="App">
          <h1>Simple Blog!</h1>
          <hr />
          <nav>
            <Link to="/posts">Posts</Link>
          </nav>
          <Routes>
            <Route path="/" element={<Navigate to="/posts" replace />} />
            <Route path="/posts" element={<PostList />} />
            <Route path="/post/:id" element={<PostDetails />} />
          </Routes>
        </div>
      </Router>
    </ApolloProvider>
  );
}

export default App;
