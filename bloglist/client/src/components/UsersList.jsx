import { useQuery } from "@tanstack/react-query";
import userService from "../services/users";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, Link as MuiLink } from '@mui/material';
import { Link } from 'react-router-dom';

const UsersList = () => {
    const { data: users = [] } = useQuery({
        queryKey: ['users'],
        queryFn: userService.getAll,
    });

    return (
        <div>
            <Typography variant="h4" gutterBottom>
                Users
            </Typography>
            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Name</TableCell>
                            <TableCell>Username</TableCell>
                            <TableCell>Blogs Created</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {users.map((user) => (
                            <TableRow key={user.id}>
                                <TableCell>
                                    <MuiLink component={Link} to={`/users/${user.id}`}>
                                        {user.name}
                                    </MuiLink>
                                </TableCell>
                                <TableCell>{user.username}</TableCell>
                                <TableCell>{user.blogs?.length ?? 0}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </div>
    );
};

export default UsersList;