// frontend/src/pages/DentalInfo.jsx
import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  TextField,
  Chip,
  Box,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  InputAdornment,
  CircularProgress,
  Alert,
  Pagination,
  Rating,
  Avatar,
  Divider,
  Paper,
  IconButton,
  Tooltip,
  useTheme,
  useMediaQuery,
  Skeleton,
  FormControl,
  Select,
  MenuItem
} from '@mui/material';
import {
  Search as SearchIcon,
  ExpandMore as ExpandMoreIcon,
  Schedule as ScheduleIcon,
  AttachMoney as MoneyIcon,
  Warning as WarningIcon,
  CheckCircle as CheckIcon,
  Bookmark as BookmarkIcon,
  BookmarkBorder as BookmarkBorderIcon,
  LocalHospital as LocalHospitalIcon,
  HealthAndSafety as HealthIcon,
  CleaningServices as CleaningIcon,
  MenuBook as MenuBookIcon,
  AccessTime as AccessTimeIcon,
  CalendarToday as CalendarTodayIcon,
  Person as PersonIcon,
  Share as ShareIcon,
  GetApp as GetAppIcon,
  MedicalServices as MedicalIcon,
  Visibility as VisibilityIcon
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

// Custom Tooth Icon Component
const ToothIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C8 2 4 4 4 8c0 6 8 14 8 14s8-8 8-14c0-4-4-6-8-6z" />
  </svg>
);

// Mock data with unique images for each article
const mockDentalInfo = [
  {
    id: 1,
    title: 'Teeth Cleaning',
    category: 'Procedures',
    content: 'Professional cleaning removes plaque and tartar.',
    estimatedDuration: '30-45 min',
    estimatedCost: '$75-200',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=300&fit=crop',
    popular: true,
    views: 15420,
    rating: 4.8,
    author: 'Dr. Sarah Johnson',
    readTime: '5 min'
  },
  {
    id: 2,
    title: 'Root Canal',
    category: 'Procedures',
    content: 'Save infected tooth with root canal therapy.',
    estimatedDuration: '60-90 min',
    estimatedCost: '$700-1500',
    image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=400&h=300&fit=crop',
    popular: true,
    views: 12350,
    rating: 4.6,
    author: 'Dr. Michael Chen',
    readTime: '7 min'
  },
  {
    id: 3,
    title: 'Prevent Cavities',
    category: 'Oral Hygiene',
    content: 'Learn to prevent cavities effectively.',
    estimatedDuration: 'Daily',
    estimatedCost: 'Minimal',
    image: 'https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=400&h=300&fit=crop',
    popular: true,
    views: 25680,
    rating: 4.9,
    author: 'Dr. Emily Rodriguez',
    readTime: '6 min'
  },
  {
    id: 4,
    title: 'Dental Implants',
    category: 'Procedures',
    content: 'Permanent tooth replacement solution.',
    estimatedDuration: '3-6 months',
    estimatedCost: '$3k-6k',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400&h=300&fit=crop',
    popular: false,
    views: 9870,
    rating: 4.7,
    author: 'Dr. James Wilson',
    readTime: '8 min'
  },
  {
    id: 5,
    title: 'Gum Disease',
    category: 'Conditions',
    content: 'Understanding periodontitis treatment.',
    estimatedDuration: 'Varies',
    estimatedCost: '$500-4k',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=300&fit=crop',
    popular: true,
    views: 18760,
    rating: 4.5,
    author: 'Dr. Lisa Thompson',
    readTime: '7 min'
  },
  {
    id: 6,
    title: 'Teeth Whitening',
    category: 'Cosmetic',
    content: 'Professional and at-home options.',
    estimatedDuration: '1-2 hours',
    estimatedCost: '$100-800',
    image: 'https://images.unsplash.com/photo-1559599101-f02822da47ac?w=400&h=300&fit=crop',
    popular: true,
    views: 22340,
    rating: 4.4,
    author: 'Dr. Amanda Lee',
    readTime: '5 min'
  },
  {
    id: 7,
    title: 'Wisdom Teeth',
    category: 'Procedures',
    content: 'Extraction and recovery guide.',
    estimatedDuration: '45-60 min',
    estimatedCost: '$225-600',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=300&fit=crop',
    popular: true,
    views: 16540,
    rating: 4.6,
    author: 'Dr. Robert Martinez',
    readTime: '6 min'
  },
  {
    id: 8,
    title: 'Kids Dental Care',
    category: 'Oral Hygiene',
    content: 'Pediatric dental health guide.',
    estimatedDuration: 'Ongoing',
    estimatedCost: 'Varies',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=300&fit=crop',
    popular: true,
    views: 19820,
    rating: 4.9,
    author: 'Dr. Patricia Brown',
    readTime: '7 min'
  },
  {
    id: 9,
    title: 'Emergency Guide',
    category: 'Emergency',
    content: 'What to do in dental emergencies.',
    estimatedDuration: 'Immediate',
    estimatedCost: 'Varies',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=300&fit=crop',
    popular: true,
    views: 32450,
    rating: 4.8,
    author: 'Dr. David Kim',
    readTime: '5 min'
  },
  {
    id: 10,
    title: 'Pregnancy Care',
    category: 'Oral Hygiene',
    content: 'Safe dental care during pregnancy.',
    estimatedDuration: '9 months',
    estimatedCost: 'Regular',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=300&fit=crop',
    popular: false,
    views: 8760,
    rating: 4.7,
    author: 'Dr. Maria Garcia',
    readTime: '6 min'
  }
];

// Category icons mapping
const categoryIcons = {
  'Procedures': <LocalHospitalIcon sx={{ fontSize: 14 }} />,
  'Oral Hygiene': <CleaningIcon sx={{ fontSize: 14 }} />,
  'Conditions': <WarningIcon sx={{ fontSize: 14 }} />,
  'Prevention': <HealthIcon sx={{ fontSize: 14 }} />,
  'Emergency': <WarningIcon sx={{ fontSize: 14 }} />,
  'Cosmetic': <MedicalIcon sx={{ fontSize: 14 }} />
};

const DentalInfo = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { user } = useAuth();
  
  const [info, setInfo] = useState([]);
  const [filteredInfo, setFilteredInfo] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [bookmarks, setBookmarks] = useState([]);
  const [page, setPage] = useState(1);
  const [itemsPerPage] = useState(9); // 3 rows of 3 cards = 9
  const [sortBy, setSortBy] = useState('popular');
  const [selectedArticle, setSelectedArticle] = useState(null);

  const categories = [
    { value: 'all', label: 'All', icon: <MenuBookIcon sx={{ fontSize: 14 }} /> },
    { value: 'Procedures', label: 'Procedures', icon: <LocalHospitalIcon sx={{ fontSize: 14 }} /> },
    { value: 'Oral Hygiene', label: 'Hygiene', icon: <CleaningIcon sx={{ fontSize: 14 }} /> },
    { value: 'Conditions', label: 'Conditions', icon: <WarningIcon sx={{ fontSize: 14 }} /> },
    { value: 'Prevention', label: 'Prevention', icon: <HealthIcon sx={{ fontSize: 14 }} /> },
    { value: 'Emergency', label: 'Emergency', icon: <WarningIcon sx={{ fontSize: 14 }} /> },
    { value: 'Cosmetic', label: 'Cosmetic', icon: <MedicalIcon sx={{ fontSize: 14 }} /> }
  ];

  // Initialize with mock data
  useEffect(() => {
    setInfo(mockDentalInfo);
    setFilteredInfo(mockDentalInfo);
    setLoading(false);
  }, []);

  // Load bookmarks from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('dentalBookmarks');
    if (saved) {
      setBookmarks(JSON.parse(saved));
    }
  }, []);

  // Filter and sort whenever dependencies change
  useEffect(() => {
    let filtered = [...info];

    // Apply category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }

    // Apply search filter
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(item => 
        item.title.toLowerCase().includes(term) ||
        item.content.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term)
      );
    }

    // Apply sorting
    switch (sortBy) {
      case 'popular':
        filtered.sort((a, b) => (b.views || 0) - (a.views || 0));
        break;
      case 'rating':
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case 'newest':
        filtered.sort((a, b) => new Date(b.publishedDate || 0) - new Date(a.publishedDate || 0));
        break;
      default:
        break;
    }

    setFilteredInfo(filtered);
    setPage(1);
  }, [info, searchTerm, selectedCategory, sortBy]);

  const saveBookmark = (articleId) => {
    const newBookmarks = bookmarks.includes(articleId)
      ? bookmarks.filter(id => id !== articleId)
      : [...bookmarks, articleId];
    
    setBookmarks(newBookmarks);
    localStorage.setItem('dentalBookmarks', JSON.stringify(newBookmarks));
  };

  const handleSearch = () => {
    setPage(1);
  };

  const handleClearSearch = () => {
    setSearchTerm('');
    setSelectedCategory('all');
  };

  const paginatedInfo = filteredInfo.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const pageCount = Math.ceil(filteredInfo.length / itemsPerPage);

  // Article Detail View (keep as is from your original code)
  if (selectedArticle) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: '#f8faff' }}>
        <Navbar />
        <Container maxWidth="lg" sx={{ py: 3 }}>
          <Button 
            onClick={() => setSelectedArticle(null)} 
            size="small"
            sx={{ mb: 2, fontSize: '0.8rem' }}
          >
            ← Back to articles
          </Button>
          
          <Paper elevation={2} sx={{ p: { xs: 2, md: 3 }, borderRadius: 2 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={8}>
                <Typography variant="h5" gutterBottom sx={{ fontSize: '1.3rem', fontWeight: 600, color: '#0052a5' }}>
                  {selectedArticle.title}
                </Typography>
                
                <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                  <Chip 
                    icon={categoryIcons[selectedArticle.category]} 
                    label={selectedArticle.category} 
                    size="small" 
                    sx={{ height: 24, bgcolor: '#e3f2fd' }} 
                  />
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <AccessTimeIcon sx={{ fontSize: 14, color: '#666' }} />
                    <Typography variant="caption">{selectedArticle.readTime}</Typography>
                  </Box>
                </Box>

                {selectedArticle.image && (
                  <Box
                    component="img"
                    src={selectedArticle.image}
                    alt={selectedArticle.title}
                    sx={{
                      width: '100%',
                      height: 250,
                      objectFit: 'cover',
                      borderRadius: 2,
                      mb: 2
                    }}
                  />
                )}

                <Typography variant="body1" paragraph sx={{ fontSize: '1rem', fontWeight: 500 }}>
                  {selectedArticle.content}
                </Typography>

                <Typography variant="body2" paragraph sx={{ fontSize: '0.9rem', mb: 3 }}>
                  {selectedArticle.longContent || selectedArticle.content}
                </Typography>

                <Box sx={{ display: 'flex', gap: 1.5, mt: 3 }}>
                  <Button
                    variant="contained"
                    size="small"
                    onClick={() => navigate('/appointments')}
                    startIcon={<CalendarTodayIcon sx={{ fontSize: 16 }} />}
                    sx={{ fontSize: '0.8rem', bgcolor: '#0052a5' }}
                  >
                    Book Consultation
                  </Button>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => saveBookmark(selectedArticle.id)}
                    startIcon={bookmarks.includes(selectedArticle.id) ? <BookmarkIcon /> : <BookmarkBorderIcon />}
                    sx={{ fontSize: '0.8rem', borderColor: '#0052a5', color: '#0052a5' }}
                  >
                    {bookmarks.includes(selectedArticle.id) ? 'Saved' : 'Save'}
                  </Button>
                </Box>
              </Grid>

              <Grid item xs={12} md={4}>
                <Paper elevation={1} sx={{ p: 2, position: 'sticky', top: 20 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                    <Avatar sx={{ bgcolor: '#0052a5', width: 48, height: 48 }}>
                      {selectedArticle.author?.charAt(0) || 'D'}
                    </Avatar>
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontSize: '0.9rem', fontWeight: 600 }}>
                        {selectedArticle.author}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Dental Specialist
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Divider sx={{ my: 1.5 }} />
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="caption" color="text.secondary">Duration:</Typography>
                    <Typography variant="caption" fontWeight={500}>{selectedArticle.estimatedDuration}</Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="caption" color="text.secondary">Cost:</Typography>
                    <Typography variant="caption" fontWeight={500}>{selectedArticle.estimatedCost}</Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="caption" color="text.secondary">Rating:</Typography>
                    <Rating value={selectedArticle.rating} size="small" readOnly />
                  </Box>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="caption" color="text.secondary">Views:</Typography>
                    <Typography variant="caption" fontWeight={500}>{selectedArticle.views?.toLocaleString()}</Typography>
                  </Box>

                  <Divider sx={{ my: 1.5 }} />
                  
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Tooltip title="Share">
                      <IconButton size="small">
                        <ShareIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Download">
                      <IconButton size="small">
                        <GetAppIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Paper>
              </Grid>
            </Grid>
          </Paper>
        </Container>
      </Box>
    );
  }

  // Main List View - Optimized for 3 cards per line
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: '#f8faff' }}>
      <Navbar />
      
      <Box component="main" sx={{ flex: 1, py: 3 }}>
        <Container maxWidth="xl"> {/* Changed to xl for more space */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Header */}
            <Box sx={{ textAlign: 'center', mb: 3 }}>
              <Typography 
                variant="h5" 
                sx={{ 
                  fontWeight: 600,
                  color: '#0052a5',
                  fontSize: '1.3rem',
                  mb: 0.5
                }}
              >
                Dental Information Center
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                Evidence-based dental health guides
              </Typography>
            </Box>

            {/* Search Bar */}
            <Paper elevation={1} sx={{ p: 2, mb: 2 }}>
              <Grid container spacing={1} alignItems="center">
                <Grid item xs={12} sm={6} md={7} width={400}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Search articles..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon sx={{ fontSize: 18 }} />
                        </InputAdornment>
                      )
                    }}
                  />
                </Grid>
                <Grid item xs={6} sm={3} md={2.5}>
                  <Button
                    fullWidth
                    variant="contained"
                    onClick={handleSearch}
                    size="small"
                    sx={{ height: 40, fontSize: '0.75rem', bgcolor: '#0052a5' }}
                  >
                    Search
                  </Button>
                </Grid>
                <Grid item xs={6} sm={3} md={2.5} width={200} mt={0.5}>
                  <FormControl fullWidth size="small">
                    <Select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      displayEmpty
                      sx={{ height: 40, fontSize: '0.75rem' }}
                    >
                      <MenuItem value="popular" sx={{ fontSize: '0.75rem' }}>Popular</MenuItem>
                      <MenuItem value="rating" sx={{ fontSize: '0.75rem' }}>Top Rated</MenuItem>
                      <MenuItem value="newest" sx={{ fontSize: '0.75rem' }}>Newest</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </Paper>

            {/* Category Chips */}
            <Box sx={{ mb: 2, overflowX: 'auto', pb: 1 }}>
              <Box sx={{ display: 'flex', gap: 0.5, minWidth: 'min-content' }}>
                {categories.map((category) => (
                  <Chip
                    key={category.value}
                    icon={category.icon}
                    label={category.label}
                    onClick={() => setSelectedCategory(category.value)}
                    color={selectedCategory === category.value ? 'primary' : 'default'}
                    size="small"
                    sx={{ 
                      height: 32,
                      fontSize: '0.75rem',
                      '& .MuiChip-icon': { fontSize: 16 }
                    }}
                  />
                ))}
              </Box>
            </Box>

            {/* Results Count */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.8rem' }}>
                {filteredInfo.length} articles found
              </Typography>
            </Box>

            {/* Articles Grid - 3 cards per row with equal size */}
            {loading ? (
              <Grid container spacing={2}>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                  <Grid item xs={12} sm={6} md={4} key={n}>
                    <Skeleton variant="rectangular" height={260} sx={{ borderRadius: 2 }} />
                  </Grid>
                ))}
              </Grid>
            ) : paginatedInfo.length === 0 ? (
              <Paper sx={{ p: 4, textAlign: 'center' }}>
                <SearchIcon sx={{ fontSize: 40, color: '#ccc', mb: 1 }} />
                <Typography variant="body2" gutterBottom>No articles found</Typography>
                <Button size="small" onClick={handleClearSearch} sx={{ mt: 1, fontSize: '0.7rem' }}>
                  Clear filters
                </Button>
              </Paper>
            ) : (
              <>
                <Grid container spacing={2}>
                  {paginatedInfo.map((item, index) => (
                    <Grid item xs={12} sm={6} md={4} key={item.id}>
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ y: -4 }}
                        style={{ height: '100%' }}
                      >
                        <Card 
                          sx={{ 
                            cursor: 'pointer',
                            borderRadius: 2,
                            transition: 'all 0.2s',
                            height: 260, // Fixed height for all cards
                            display: 'flex',
                            flexDirection: 'column',
                            '&:hover': { 
                              boxShadow: '0 8px 20px rgba(0,82,165,0.15)',
                            }
                          }}
                          onClick={() => setSelectedArticle(item)}
                        >
                          {item.image && (
                            <CardMedia
                              component="img"
                              height="100"
                              image={item.image}
                              alt={item.title}
                              sx={{ objectFit: 'cover' }}
                            />
                          )}
                          <CardContent sx={{ p: 1.5, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                            <Box sx={{ display: 'flex', gap: 0.5, mb: 0.5, flexWrap: 'wrap' }}>
                              <Chip
                                icon={categoryIcons[item.category] || <MenuBookIcon sx={{ fontSize: 12 }} />}
                                label={item.category}
                                size="small"
                                sx={{ height: 20, fontSize: '0.6rem', bgcolor: '#e3f2fd' }}
                              />
                              {item.popular && (
                                <Chip
                                  label="Popular"
                                  size="small"
                                  sx={{ height: 20, fontSize: '0.6rem', bgcolor: '#ffd700' }}
                                />
                              )}
                            </Box>

                            <Typography variant="subtitle2" sx={{ fontSize: '0.85rem', fontWeight: 600, mb: 0.5, color: '#0052a5' }}>
                              {item.title}
                            </Typography>

                            <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem', display: 'block', mb: 0.5, flexGrow: 1 }}>
                              {item.content}
                            </Typography>

                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5, flexWrap: 'wrap' }}>
                              {item.estimatedDuration && (
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3 }}>
                                  <AccessTimeIcon sx={{ fontSize: 10, color: '#666' }} />
                                  <Typography variant="caption" sx={{ fontSize: '0.55rem' }}>
                                    {item.estimatedDuration}
                                  </Typography>
                                </Box>
                              )}
                              {item.estimatedCost && (
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3 }}>
                                  <MoneyIcon sx={{ fontSize: 10, color: '#666' }} />
                                  <Typography variant="caption" sx={{ fontSize: '0.55rem' }}>
                                    {item.estimatedCost}
                                  </Typography>
                                </Box>
                              )}
                            </Box>

                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto' }}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <Rating value={item.rating} size="small" readOnly sx={{ fontSize: '0.6rem' }} />
                                <Typography variant="caption" sx={{ fontSize: '0.5rem', color: '#666' }}>
                                  ({item.views})
                                </Typography>
                              </Box>
                              <IconButton 
                                size="small" 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  saveBookmark(item.id);
                                }}
                                sx={{ padding: 0.3 }}
                              >
                                {bookmarks.includes(item.id) ? 
                                  <BookmarkIcon sx={{ fontSize: 14, color: '#0052a5' }} /> : 
                                  <BookmarkBorderIcon sx={{ fontSize: 14 }} />
                                }
                              </IconButton>
                            </Box>
                          </CardContent>
                        </Card>
                      </motion.div>
                    </Grid>
                  ))}
                </Grid>

                {/* Pagination */}
                {pageCount > 1 && (
                  <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                    <Pagination 
                      count={pageCount} 
                      page={page} 
                      onChange={(e, value) => setPage(value)}
                      size={isMobile ? "small" : "medium"}
                      color="primary"
                      showFirstButton 
                      showLastButton
                    />
                  </Box>
                )}
              </>
            )}
          </motion.div>
        </Container>
      </Box>
    </Box>
  );
};

export default DentalInfo;