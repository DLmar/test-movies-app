import Container from '@mui/material/Container';

import Typography from '@mui/material/Typography';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';

import FavoriteIcon from '@mui/icons-material/Favorite';
import AddIcon from '@mui/icons-material/Add';
import Button from '@mui/material/Button';
import { Home, MovieDetails } from './pages';
import { MovieForm } from './components';

export default function App() {
    const navigate = useNavigate();

    return (
        <>
            <AppBar position="sticky">
                <Toolbar>
                    <Typography
                        variant="h6"
                        component={Link}
                        to="/"
                        sx={{
                            color: 'inherit',
                            textDecoration: 'none',
                            flexGrow: 1,
                        }}
                    >
                        Movies
                    </Typography>
                    <Button
                        color="inherit"
                        startIcon={<FavoriteIcon />}
                        component={Link}
                        to="/favourites"
                    >
                        Favourites
                    </Button>

                    <Button
                        color="inherit"
                        startIcon={<AddIcon />}
                        onClick={() => navigate('/add')}
                    >
                        Add
                    </Button>
                </Toolbar>
            </AppBar>

            <Container sx={{ py: 3 }}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/movie/:id" element={<MovieDetails />} />
                    <Route path="/favourites" element={<Home />} />
                    <Route path="/add" element={<MovieForm />} />
                    <Route path="/edit/:id" element={<MovieForm />} />
                </Routes>
            </Container>
        </>
    );
}
