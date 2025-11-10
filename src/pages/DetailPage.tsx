import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, Button, Grid, Chip, Paper, Skeleton, Alert, Divider } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { getAnimeDetails, clearSelectedAnime } from '../store/animeSlice';

export const DetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { selectedAnime: anime, loading, error } = useAppSelector((state) => state.anime);

  useEffect(() => {
    if (id) {
      dispatch(getAnimeDetails(id));
    }
    return () => {
      dispatch(clearSelectedAnime());
    };
  }, [id, dispatch]);

  if (loading) return <Box py={4}><Skeleton variant="rectangular" height={400} /></Box>;
  if (error) return <Alert severity="error" sx={{ mt: 4 }}>{error}</Alert>;
  if (!anime) return null;

  return (
    <Box>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)} sx={{ mb: 3 }}>
        Back to Search
      </Button>

      <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <img 
              src={anime.images.jpg.large_image_url} 
              alt={anime.title} 
              style={{ width: '100%', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }} 
            />
          </Grid>
          <Grid item xs={12} md={8}>
            <Typography variant="h3" component="h1" fontWeight="bold" gutterBottom>
              {anime.title}
            </Typography>
            {anime.title_english && anime.title_english !== anime.title && (
              <Typography variant="h5" color="text.secondary" gutterBottom>
                {anime.title_english}
              </Typography>
            )}
            
            <Box sx={{ my: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              <Chip label={`Score: ${anime.score || 'N/A'}`} color="primary" />
              <Chip label={anime.type} variant="outlined" />
              <Chip label={anime.status} color={anime.status === 'Currently Airing' ? 'success' : 'default'} />
              <Chip label={`${anime.episodes || '?'} eps`} />
            </Box>

            <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, fontSize: '1.1rem' }}>
              {anime.synopsis}
            </Typography>

            <Divider sx={{ my: 2 }} />
            
            <Box>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Genres
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {anime.genres.map((genre) => (
                  <Chip key={genre.name} label={genre.name} size="small" />
                ))}
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};