import { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Link,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
    DialogActions,
    TextField,
    Divider,
    Paper,
    List,
    ListItem,
    ListItemText,
    ListItemAvatar,
    Avatar
} from '@mui/material';

const Blog = ({ blog, addLike, currentUser, removeBlog, addComment }) => {
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [comment, setComment] = useState('');

    if (blog === undefined) {
        return <div>Loading...</div>
    }

  if (!blog) {
      throw new Error('Blog not found');
  }

    if (!blog.user) {
        throw new Error('Blog user not found');
    }

  const canBeRemoved = () => currentUser && blog.user && currentUser.username === blog.user.username;

  const handleRemove = () => {
    removeBlog(blog);
    setConfirmOpen(false);
  };

    const handleAddComment = async (event) => {
        event.preventDefault();
        if (comment.trim() === '') {
            return;
        }
        await addComment(blog, comment);
        setComment('');
    }

  return (
    <Card sx={{ mt: 2, maxWidth: 600 }} className="blog">
      <CardContent>
        <Typography variant="h5" gutterBottom>
          {blog.title}
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" gutterBottom>
          by {blog.author}
        </Typography>

        <Link href={blog.url} target="_blank" rel="noopener" display="block" sx={{ mb: 1 }}>
          {blog.url}
        </Link>

        <Typography variant="body2" color="text.secondary" gutterBottom>
                  Added by {blog.user ? blog.user.name : <em>unknown</em>}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
          <Typography variant="body1">{blog.likes} likes</Typography>
          {currentUser && (
            <Button size="small" variant="outlined" onClick={() => addLike(blog)}>
              like
            </Button>
          )}
          {canBeRemoved() && (
            <Button
              size="small"
              variant="outlined"
              color="error"
              onClick={() => setConfirmOpen(true)}
            >
              remove
            </Button>
          )}
        </Box>
      </CardContent>

      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle>Remove blog</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Remove blog <strong>{blog.title}</strong> by {blog.author}?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>cancel</Button>
          <Button onClick={handleRemove} color="error" variant="contained">
            remove
                  </Button>
        </DialogActions>
          </Dialog>

          <Divider sx={{ my: 2 }} />
          <CardContent>
              <Typography variant="h6" gutterBottom>
                  Comments ({blog.comments ? blog.comments.length : 0})
              </Typography>
              <Paper
                  elevation={0}
                  sx={{ p: 2, mb: 2, backgroundColor: 'rgba(0, 0, 0, 0.03)' }}
              >
              <Box component="form" onSubmit={handleAddComment} sx={{ display: 'flex', gap: 1, mb: 2 }}>
                  <TextField
                      label="Add a comment"
                      size="small"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      fullWidth
                  />
                  <Button type="submit" variant="contained">
                      Add Comment
                  </Button>
                  </Box>
              </Paper>
              {blog.comments && blog.comments.length > 0 ? (
                  <List dense>
                      {blog.comments.map((c, index) => (
                          <ListItem key={index} alignItems="flex-start" sx={{ px: 0 }}>
                              <ListItemAvatar>
                                  <Avatar sx={{ width: 24, height: 24, bgcolor: 'primary.main', fontSize: 14 }}>
                                      {c.charAt(0).toUpperCase()}
                                  </Avatar>
                              </ListItemAvatar>
                              <ListItemText
                                  primary={c}
                                  sx={{ ml: 1 }}
                              />
                          </ListItem>
                      ))}
                  </List>
              ) : (
                  <Typography variant="body2" color="text.secondary">
                      No comments yet.
                  </Typography>
              )}
          </CardContent>
    </Card>
  );
};

export default Blog;
