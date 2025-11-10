import React, { useEffect, useState } from 'react';
import { TextField, Grid, Pagination as MuiPagination, Box, Typography, Alert, Skeleton, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { searchAnime, setPage, setQuery } from '../store/animeSlice';
import { AnimeCard } from '../components/AnimeCard';
import { useDebounce } from '../hooks/useDebounce';

export const SearchPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { results, pagination, loading, error, currentQuery, currentPage } = useAppSelector((state) => state.anime);
  
  const [inputValue, setInputValue] = useState(currentQuery);
  const debouncedInputValue = useDebounce(inputValue, 250);

  useEffect(() => {
      if (currentQuery !== inputValue && inputValue === '') {
           setInputValue(currentQuery);
      }
  }, []);

  useEffect(() => {
    if (debouncedInputValue !== currentQuery) {
        dispatch(setQuery(debouncedInputValue));
    }
  }, [debouncedInputValue, dispatch, currentQuery]);

  useEffect(() => {
    const promise = dispatch(searchAnime({ q: currentQuery, page: currentPage }));
    return () => {
      promise.abort();
    };
  }, [currentQuery, currentPage, dispatch]);

  const handlePageChange = (_: React.ChangeEvent<unknown>, value: number) => {
    dispatch(setPage(value));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Box>
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold" color="#2c3e50">
          Find Your Next Anime
        </Typography>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Start typing to search..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="action" />
              </InputAdornment>
            ),
            sx: { bgcolor: 'white' }
          }}
        />
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

      <Grid container spacing={3}>
        {loading ? (
           Array.from(new Array(8)).map((_, index) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
              <Skeleton variant="rectangular" height={280} sx={{ borderRadius: 1 }} />
              <Skeleton height={30} sx={{ mt: 1 }} />
              <Skeleton width="60%" />
            </Grid>
          ))
        ) : (
          results.map((anime) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={anime.mal_id}>
              <AnimeCard anime={anime} />
            </Grid>
          ))
        )}
      </Grid>

      {!loading && results.length === 0 && currentQuery !== '' && !error && (
          <Box textAlign="center" py={5}>
              <Typography variant="h6" color="text.secondary">No results found for "{currentQuery}"</Typography>
          </Box>
      )}

      {pagination && pagination.last_visible_page > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
          <MuiPagination
            count={pagination.last_visible_page}
            page={currentPage}
            onChange={handlePageChange}
            color="primary"
            size="large"
            showFirstButton
            showLastButton
          />
        </Box>
      )}
    </Box>
  );
};