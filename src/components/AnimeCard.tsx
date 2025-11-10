import React from 'react';
import { Card, CardActionArea, CardContent, CardMedia, Typography, Chip, Box } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import { Anime } from '../types/jikan';
import { useNavigate } from 'react-router-dom';

interface Props {
  anime: Anime;
}

export const AnimeCard: React.FC<Props> = ({ anime }) => {
  const navigate = useNavigate();

  return (
    <Card 
      sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: '0.2s', '&:hover': { transform: 'scale(1.02)' } }}
      onClick={() => navigate(`/anime/${anime.mal_id}`)}
    >
      <CardActionArea sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
        <CardMedia
          component="img"
          height="280"
          image={anime.images.jpg.image_url}
          alt={anime.title}
          sx={{ objectFit: 'cover' }}
        />
        <CardContent sx={{ width: '100%' }}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
             <Chip 
                icon={<StarIcon sx={{ fontSize: '1rem !important' }} />} 
                label={anime.score || 'N/A'} 
                size="small" 
                color="primary" 
                variant="outlined" 
             />
             <Typography variant="caption" color="text.secondary">
               {anime.year || 'Unknown Year'}
             </Typography>
          </Box>
          <Typography gutterBottom variant="subtitle1" component="div" noWrap title={anime.title} fontWeight="bold">
            {anime.title}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};