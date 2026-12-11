import { useState, useEffect } from 'react';

import { Routes, Route, Link, useMatch, useNavigate } from 'react-router-dom';

import { Container, AppBar, Toolbar, Button, Typography } from '@mui/material';
import BlogList from './components/BlogList';
import UsersList from './components/UsersList';
import Login from './components/Login';
import blogService from './services/blogs';
import loginService from './services/login';
import Blog from './components/Blog';
import BlogForm from './components/BlogForm';
import User from './components/User';
import { saveUser, removeUser } from './services/persistentUser';

import Notification from './components/Notification';
import ErrorBoundary from './components/ErrorBoundary';
import { useNotification } from './components/NotificationContext';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useUser } from './components/UserContext';

const App = () => {
    const { user, login: loginUser, logout: logoutUser } = useUser();
    const { dispatch } = useNotification();
    const navigation = useNavigate();
    const queryClient = useQueryClient();

    const { data: blogs = [] } = useQuery({
        queryKey: ['blogs'],
        queryFn: blogService.getAll,
    });

    const createBlogMutation = useMutation({
        mutationFn: blogService.create,
        onSuccess: (newBlog) => {
            queryClient.invalidateQueries({ queryKey: ['blogs'] });
            notifyWith(`a new blog ${newBlog.title} by ${newBlog.author} added`);
            navigation('/');
        },
        onError: (error) => {
            console.log('Creating new blog failed:', error);
        },
    });

    const updateBlogMutation = useMutation({
        mutationFn: blogService.update,
        onSuccess: (updatedBlog) => {
            queryClient.invalidateQueries({ queryKey: ['blogs'] });
        },
        onError: (error) => {
            console.log('Error while trying to like a blog:', error);
        },
    });

    const removeBlogMutation = useMutation({
        mutationFn: blogService.remove,
        onSuccess: (_, blog) => {
            queryClient.invalidateQueries({ queryKey: ['blogs'] });
            notifyWith(`Blog ${blog.title} by ${blog.author} removed`);
            navigation('/');
        },
        onError: (error) => {
            console.log('Error while trying to delete a blog', error);
        },
    });

    const addCommentMutation = useMutation({
        mutationFn: ({ blogId, comment }) => blogService.addComment(blogId, comment),
        onSuccess: (updatedBlog) => {
            queryClient.setQueryData(['blogs'], (oldBlogs = []) => 
                oldBlogs.map((b) => (b.id === updatedBlog.id ? updatedBlog : b))
            );
            queryClient.invalidateQueries({ queryKey: ['blogs'] });
        },
        onError: (error) => {
            notifyWith(`Error while trying to add a comment: ${error.message}`, true);
            console.log('Error while trying to add a comment:', error);
        },
    });

  const notifyWith = (message, isError = false) => {
      dispatch({ type: 'SET_NOTIFICATION', payload: { message, isError } });
    setTimeout(() => {
        dispatch({ type: 'CLEAR_NOTIFICATION' });
    }, 5000);
  };

    const addBlog = async (blogObject) => {
        createBlogMutation.mutate(blogObject);
    };

    const addLike = async (blog) => {
        updateBlogMutation.mutate({ ...blog, likes: blog.likes + 1, user: blog.user ? blog.user.id : undefined });
    };

    const removeBlog = async (blog) => {
        removeBlogMutation.mutate(blog.id, {meta:blog});
    };

    const addComment = async (blog, comment) => {
        addCommentMutation.mutate({ blogId: blog.id, comment });
    }
    

  const doLogin = async ({ username, password }) => {
    try {
      const user = await loginService.login({ username, password });

        loginUser(user);
      navigation('/');
    } catch {
      notifyWith('wrong username or password', true);
      console.log('wrong credentials');
    }
  };

  const handleLogout = async () => {
      removeUser();
    navigation('/');
  };

  const match = useMatch('/blogs/:id');
  const blog = match ? blogs.find((b) => b.id === match.params.id) : null;

  return (
    <Container>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Blog App
          </Typography>
          <Button
            color="inherit"
            component={Link}
            to="/"
            sx={{ '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' } }}
          >
            blogs
                  </Button>
                  <Button
                      color="inherit"
                      component={Link}
                      to="/users"
                      sx={{ '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' } }}
                  >
                      users
                  </Button>
          {!user ? (
            <Button
              color="inherit"
              component={Link}
              to="/login"
              sx={{ '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' } }}
            >
              login
            </Button>
          ) : (
            <>
              <Button
                color="inherit"
                component={Link}
                to="/create"
                sx={{ '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' } }}
              >
                new blog
              </Button>
              <Button
                color="inherit"
                onClick={handleLogout}
                sx={{ '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' } }}
              >
                logout
              </Button>
            </>
          )}
        </Toolbar>
      </AppBar>
          <ErrorBoundary>
              <Notification />
        <Routes>
          <Route path="/" element={<BlogList blogs={blogs} />} />
          <Route
            path="/blogs/:id"
            element={
                <Blog blog={blog} addLike={addLike} currentUser={user} removeBlog={removeBlog} addComment={addComment } />
            }
          />
          <Route path="/login" element={<Login doLogin={doLogin} />} />
                  <Route path="/create" element={<BlogForm createBlog={addBlog} />} />
                  <Route path="/users" element={<UsersList />} />
                  <Route path="/users/:id" element={<User />} />
                  <Route path="*" element={<h2>404 - Page Not Found</h2>} />
        </Routes>
      </ErrorBoundary>
    </Container>
  );
};

export default App;
