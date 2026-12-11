import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import userService from "../services/users";
import { Typography, List, ListItem, ListItemText, Paper } from "@mui/material"; 

const User = () => {
    const { id } = useParams();
    const { data: user, isLoading, isError } = useQuery({
        queryKey: ["user", id],
        queryFn: () => userService.getById(id),
    });

    if (isLoading) {
        return <div>Loading...</div>;
    }

    if (isError) {
        return <div>Error fetching user data.</div>;
    }

    return (
        <Paper style={{ padding: "1rem" }}>
            <Typography variant="h4" gutterBottom>
                {user.name}
            </Typography>
            <Typography variant="h6" gutterBottom>
                Added blogs
            </Typography>
            <List dense>
                {user.blogs && user.blogs.length > 0 ? (
                    user.blogs.map((blog) => (
                        <ListItem key={blog.id}
                            disableGutters
                            sx={{ py: 0.2 }}>
                            <ListItemText primary={blog.title} />
                        </ListItem>
                    ))
                    ) : (
                        <Typography>No blogs added by this user.</Typography>
                    )}
            </List>
        </Paper>
    );
}

export default User;