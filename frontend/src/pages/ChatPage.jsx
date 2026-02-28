// frontend/src/pages/ChatPage.jsx
import React, { useState, useRef, useEffect } from 'react';
import {
  Container,
  Paper,
  Grid, 
  Typography,
  TextField,
  IconButton,
  Box,
  Avatar,
  CircularProgress,
  Chip,
  Alert,
  Button,
  useTheme,
  useMediaQuery,
  Fade,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider
} from '@mui/material';
import {
  Send as SendIcon,
  SmartToy as BotIcon,
  Person as PersonIcon,
  Refresh as RefreshIcon,
  AccessTime as AccessTimeIcon,
  Warning as WarningIcon,
  ExpandMore as ExpandMoreIcon,
  LocalHospital as HospitalIcon,
  Healing as HealingIcon,
  CheckCircle as CheckIcon,
  Info as InfoIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  LocationOn as LocationIcon,
  Schedule as ScheduleIcon,
  Payment as PaymentIcon,
  Security as SecurityIcon
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

// Dental Knowledge Base
const dentalKnowledge = {
  // General Questions
  hours: {
    keywords: ['hours', 'timing', 'open', 'close', 'available', 'schedule'],
    response: "Our clinic is open:\n• Monday-Friday: 9:00 AM - 6:00 PM\n• Saturday: 9:00 AM - 2:00 PM\n• Sunday: Closed\n• Emergency: 24/7 available at (555) 123-4567"
  },
  insurance: {
    keywords: ['insurance', 'cover', 'accept', 'payment', 'cost', 'price'],
    response: "We accept most major insurance plans including:\n• Delta Dental\n• Cigna\n• Aetna\n• MetLife\n• Blue Cross Blue Shield\n\nWe also offer flexible payment plans and accept cash, credit cards, and care credit."
  },
  emergency: {
    keywords: ['emergency', 'urgent', 'pain', 'hurt', 'bleeding', 'accident'],
    response: "🚨 For dental emergencies:\n• Severe pain or swelling\n• Knocked-out tooth\n• Uncontrolled bleeding\n• Broken jaw\n\nCall our emergency line immediately: (555) 123-4567\n\nIf life-threatening, call 911."
  },
  
  // Procedures
  cleaning: {
    keywords: ['cleaning', 'clean', 'prophylaxis', 'scale', 'polish'],
    response: "Professional teeth cleaning includes:\n• Plaque and tartar removal\n• Teeth polishing\n• Fluoride treatment\n• Oral hygiene education\n\nDuration: 30-45 minutes\nCost: $75-$200 (usually covered by insurance)\nRecommended every 6 months."
  },
  rootcanal: {
    keywords: ['root canal', 'rct', 'nerve', 'infection', 'pain'],
    response: "Root canal treatment:\n• Removes infected pulp\n• Saves natural tooth\n• Relieves pain\n• Prevents extraction\n\nDuration: 60-90 minutes\nCost: $700-$1,500\nRecovery: 1-2 days"
  },
  implant: {
    keywords: ['implant', 'missing tooth', 'replacement', 'false tooth'],
    response: "Dental implants:\n• Artificial tooth roots\n• Permanent solution\n• Natural appearance\n• Prevents bone loss\n\nProcess: 3-6 months\nCost: $3,000-$6,000 per implant\nLasts: 25+ years with proper care"
  },
  extraction: {
    keywords: ['extraction', 'pull', 'remove', 'wisdom', 'surgery'],
    response: "Tooth extraction:\n• Simple or surgical removal\n• Local anesthesia\n• Wisdom teeth removal common\n\nRecovery: 3-7 days\nCost: $75-$600 per tooth\nAftercare: Soft foods, rest, avoid straws"
  },
  filling: {
    keywords: ['filling', 'cavity', 'decay', 'composite', 'silver'],
    response: "Dental fillings:\n• Treat cavities\n• Tooth-colored composite\n• Silver amalgam option\n• Prevents further decay\n\nDuration: 30-60 minutes\nCost: $150-$400\nLasts: 5-15 years"
  },
  crown: {
    keywords: ['crown', 'cap', 'cover', 'protect'],
    response: "Dental crowns:\n• Cover damaged teeth\n• Protect after root canal\n• Porcelain or metal options\n• Natural appearance\n\nProcess: 2 visits\nCost: $800-$2,500\nLasts: 10-15 years"
  },
  bridge: {
    keywords: ['bridge', 'missing teeth', 'multiple'],
    response: "Dental bridges:\n• Replace 1-3 missing teeth\n• Supported by adjacent teeth\n• Fixed or removable options\n• Restores smile and function\n\nProcess: 2-3 visits\nCost: $1,500-$5,000\nLasts: 10-15 years"
  },
  
  // Conditions
  cavity: {
    keywords: ['cavity', 'decay', 'hole', 'toothache'],
    response: "Cavities (tooth decay):\n• Caused by bacteria and sugar\n• Symptoms: pain, sensitivity, visible holes\n• Treatment: fillings, crowns\n• Prevention: brush twice, floss, limit sugar\n\nEarly-stage cavities can be reversed with fluoride!"
  },
  gumDisease: {
    keywords: ['gum', 'periodontal', 'gingivitis', 'bleeding', 'swollen'],
    response: "Gum disease (periodontitis):\n• Stages: Gingivitis (reversible) to advanced\n• Symptoms: bleeding, swelling, bad breath\n• Treatment: deep cleaning, antibiotics, surgery\n• Prevention: good oral hygiene, regular visits\n\nLinked to heart disease and diabetes."
  },
  sensitivity: {
    keywords: ['sensitive', 'sensitivity', 'pain', 'cold', 'hot'],
    response: "Tooth sensitivity:\n• Causes: enamel wear, gum recession, cavities\n• Triggers: hot, cold, sweet, acidic foods\n• Treatment: sensitivity toothpaste, fluoride\n• Prevention: soft brush, avoid acidic foods"
  },
  badBreath: {
    keywords: ['bad breath', 'halitosis', 'breath', 'smell'],
    response: "Bad breath (halitosis):\n• Causes: poor hygiene, gum disease, dry mouth\n• Solutions: brush tongue, floss, mouthwash\n• Stay hydrated\n• Regular cleanings\n• Rule out medical conditions"
  },
  
  // Prevention & Hygiene
  brushing: {
    keywords: ['brush', 'brushing', 'technique', 'toothbrush'],
    response: "Proper brushing technique:\n• 2 minutes, twice daily\n• Soft-bristled toothbrush\n• 45-degree angle to gums\n• Gentle circular motions\n• Don't forget tongue!\n\nReplace brush every 3-4 months."
  },
  flossing: {
    keywords: ['floss', 'flossing', 'between teeth'],
    response: "Flossing essentials:\n• Once daily, before brushing\n• Gentle curve around each tooth\n• Go below gumline\n• Use fresh section each time\n• Water flossers are good alternatives"
  },
  mouthwash: {
    keywords: ['mouthwash', 'rinse', 'antiseptic'],
    response: "Mouthwash benefits:\n• Reduces plaque and gingivitis\n• Freshens breath\n• Reaches areas brushing misses\n• Fluoride rinses prevent cavities\n• Use after brushing and flossing"
  },
  diet: {
    keywords: ['diet', 'food', 'sugar', 'drink', 'nutrition'],
    response: "Diet tips for healthy teeth:\n• Limit sugary foods and drinks\n• Avoid acidic beverages\n• Eat calcium-rich foods\n• Drink water after meals\n• Chew sugar-free gum\n• Crunchy fruits/veg clean teeth naturally"
  },
  
  // Pediatric
  children: {
    keywords: ['child', 'kids', 'children', 'baby', 'pediatric'],
    response: "Children's dental care:\n• First visit by age 1\n• Start brushing with first tooth\n• Use fluoride toothpaste (pea size)\n• Avoid bedtime bottles\n• Sealants at age 6\n• Orthodontic check by age 7"
  },
  
  // Cosmetic
  whitening: {
    keywords: ['whitening', 'white', 'bleach', 'stain'],
    response: "Teeth whitening options:\n• In-office: $500-1,000, 1-2 hours\n• Take-home trays: $300-500, 2 weeks\n• Strips: $30-100, 2 weeks\n• Toothpaste: $5-15, gradual\n\nResults last 6 months to 2 years. Not for crowns/veneers."
  },
  veneers: {
    keywords: ['veneer', 'porcelain', 'smile makeover'],
    response: "Porcelain veneers:\n• Thin shells on front teeth\n• Fix chips, gaps, discoloration\n• Natural appearance\n• Stain-resistant\n\nProcess: 2-3 visits\nCost: $1,000-2,500 per tooth\nLasts: 10-15 years"
  },
  
  // Cost & Insurance
  cost: {
    keywords: ['cost', 'price', 'expensive', 'fee', 'charges'],
    response: "Typical dental costs (without insurance):\n• Exam & X-rays: $100-250\n• Cleaning: $75-200\n• Filling: $150-400\n• Crown: $800-2,500\n• Root canal: $700-1,500\n• Implant: $3,000-6,000\n\nWe offer payment plans and accept most insurance."
  },
  
  // First Visit
  firstVisit: {
    keywords: ['first visit', 'new patient', 'expect', 'initial'],
    response: "Your first visit includes:\n• Comprehensive exam\n• Digital X-rays\n• Oral cancer screening\n• Professional cleaning\n• Treatment discussion\n\nBring insurance card and medical history. Allow 60-90 minutes."
  },
  
  // Fears & Anxiety
  fear: {
    keywords: ['fear', 'scared', 'anxiety', 'nervous', 'phobia'],
    response: "We understand dental anxiety. Options include:\n• Gentle, compassionate care\n• Explain every step\n• Sedation options:\n  - Nitrous oxide (laughing gas)\n  - Oral sedation\n  - IV sedation\n• Bring headphones\n• Signal to stop anytime"
  }
};

// Quick response function
const getDentalResponse = (message) => {
  const lowerMsg = message.toLowerCase();
  
  // Check knowledge base
  for (const [key, item] of Object.entries(dentalKnowledge)) {
    if (item.keywords.some(keyword => lowerMsg.includes(keyword))) {
      return item.response;
    }
  }
  
  // Greetings
  if (lowerMsg.match(/^(hi|hello|hey|greetings)/)) {
    return "Hello! 😊 I'm your dental assistant. How can I help you with your dental health today?";
  }
  
  // Thanks
  if (lowerMsg.includes('thank')) {
    return "You're welcome! 😊 Feel free to ask if you have more questions about your dental health.";
  }
  
  // Default response
  return "I can help you with information about:\n\n" +
    "🦷 **Procedures**: Cleaning, Root Canal, Implants, Extractions, Fillings, Crowns\n" +
    "🏥 **Conditions**: Cavities, Gum Disease, Sensitivity, Bad Breath\n" +
    "💰 **Cost & Insurance**: Pricing, Coverage, Payment Plans\n" +
    "👶 **Pediatric**: Children's Dental Care\n" +
    "✨ **Cosmetic**: Whitening, Veneers\n" +
    "📅 **Appointments**: Scheduling, First Visit\n" +
    "🚨 **Emergencies**: 24/7 Support\n\n" +
    "What would you like to know more about?";
};

const ChatPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { user } = useAuth();
  
  const [messages, setMessages] = useState([
    { 
      id: 1,
      text: "Hello! I'm your dental assistant. I can help you with:\n\n• Dental procedures and treatments\n• Costs and insurance\n• Oral hygiene tips\n• Emergency care\n• Appointment information\n\nWhat would you like to know? 😊", 
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState(null);
  const [showCategories, setShowCategories] = useState(true);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: input,
      sender: 'user',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);
    setError(null);
    setShowCategories(false);

    // Simulate AI response with dental knowledge
    setTimeout(() => {
      const response = getDentalResponse(input);
      
      const botMessage = {
        id: Date.now() + 1,
        text: response,
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleQuickQuestion = (question) => {
    setInput(question);
    setTimeout(() => {
      handleSend();
    }, 100);
  };

  const handleRefresh = () => {
    setMessages([
      { 
        id: 1,
        text: "Hello! I'm your dental assistant. I can help you with:\n\n• Dental procedures and treatments\n• Costs and insurance\n• Oral hygiene tips\n• Emergency care\n• Appointment information\n\nWhat would you like to know? 😊", 
        sender: 'bot',
        timestamp: new Date()
      }
    ]);
    setShowCategories(true);
  };

  const categories = [
    { title: '🦷 Procedures', questions: ['Tell me about teeth cleaning', 'What is a root canal?', 'How much do dental implants cost?', 'Wisdom teeth removal info'] },
    { title: '💰 Cost & Insurance', questions: ['Do you accept insurance?', 'How much is a filling?', 'Payment plans available?', 'Cost of crown'] },
    { title: '🚨 Emergencies', questions: ['Toothache relief', 'Knocked out tooth', 'Emergency contact', 'Severe pain'] },
    { title: '✨ Cosmetic', questions: ['Teeth whitening cost', 'Veneers information', 'Smile makeover', 'Stained teeth'] },
    { title: '👶 Pediatric', questions: ['First dental visit for kids', 'Children\'s cavities', 'Baby teeth care', 'Thumb sucking'] },
    { title: '📋 Prevention', questions: ['Proper brushing technique', 'How to floss', 'Best mouthwash', 'Foods for healthy teeth'] }
  ];

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      bgcolor: '#f8faff'
    }}>
      <Navbar />
      
      <Box component="main" sx={{ flex: 1, py: 2 }}>
        <Container maxWidth="lg" sx={{ height: 'calc(100vh - 100px)' }}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            style={{ height: '100%' }}
          >
            <Paper
              elevation={3}
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                borderRadius: 2,
                bgcolor: 'white'
              }}
            >
              {/* Header */}
              <Box
                sx={{
                  background: 'linear-gradient(145deg, #0052a5 0%, #0096c7 100%)',
                  color: 'white',
                  p: 1.5,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Avatar sx={{ bgcolor: 'white', color: '#0052a5', width: 36, height: 36 }}>
                    <BotIcon sx={{ fontSize: 20 }} />
                  </Avatar>
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontSize: '0.95rem', fontWeight: 600 }}>
                      Dental Assistant AI
                    </Typography>
                    <Typography variant="caption" sx={{ opacity: 0.9, fontSize: '0.65rem' }}>
                      Knowledge Base • 24/7 Support
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', gap: 0.5 }}>
                  <Chip
                    icon={<AccessTimeIcon sx={{ fontSize: 12 }} />}
                    label="Online"
                    size="small"
                    sx={{ 
                      bgcolor: 'success.main', 
                      color: 'white',
                      height: 22,
                      '& .MuiChip-label': { fontSize: '0.65rem', px: 1 }
                    }}
                  />
                  <IconButton 
                    color="inherit" 
                    onClick={handleRefresh} 
                    size="small"
                    sx={{ bgcolor: 'rgba(255,255,255,0.1)', p: 0.5 }}
                  >
                    <RefreshIcon sx={{ fontSize: 16 }} />
                  </IconButton>
                </Box>
              </Box>

              {/* Categories Accordion */}
              {showCategories && (
                <Box sx={{ p: 1.5, bgcolor: '#f8faff', borderBottom: '1px solid #e0e0e0' }}>
                  <Accordion defaultExpanded={false} sx={{ bgcolor: 'transparent', boxShadow: 'none' }}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ p: 0, minHeight: 36 }}>
                      <Typography variant="subtitle2" sx={{ fontSize: '0.8rem', color: '#0052a5' }}>
                        📚 Quick Topics (Click to expand)
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails sx={{ p: 1, mt: 0.5 }}>
                      <Grid container spacing={1}>
                        {categories.map((cat, idx) => (
                          <Grid item xs={12} sm={6} md={4} key={idx}>
                            <Paper variant="outlined" sx={{ p: 1, bgcolor: 'white' }}>
                              <Typography variant="caption" sx={{ fontSize: '0.7rem', fontWeight: 600, color: '#0052a5', display: 'block', mb: 0.5 }}>
                                {cat.title}
                              </Typography>
                              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                {cat.questions.map((q, i) => (
                                  <Chip
                                    key={i}
                                    label={q}
                                    size="small"
                                    onClick={() => handleQuickQuestion(q)}
                                    sx={{ 
                                      height: 22, 
                                      fontSize: '0.6rem',
                                      bgcolor: '#f0f0f0',
                                      '&:hover': { bgcolor: '#0052a5', color: 'white' }
                                    }}
                                  />
                                ))}
                              </Box>
                            </Paper>
                          </Grid>
                        ))}
                      </Grid>
                    </AccordionDetails>
                  </Accordion>
                </Box>
              )}

              {/* Quick Questions Chips */}
              <Box
                sx={{
                  p: 1,
                  borderBottom: 1,
                  borderColor: 'divider',
                  bgcolor: '#f8faff',
                  overflowX: 'auto',
                  whiteSpace: 'nowrap',
                  '&::-webkit-scrollbar': { height: 3 },
                }}
              >
                <Box sx={{ display: 'flex', gap: 0.5 }}>
                  <Chip
                    icon={<HospitalIcon sx={{ fontSize: 12 }} />}
                    label="Clinic Hours"
                    onClick={() => handleQuickQuestion('What are your hours?')}
                    size="small"
                    sx={{ height: 24, fontSize: '0.65rem' }}
                  />
                  <Chip
                    icon={<PaymentIcon sx={{ fontSize: 12 }} />}
                    label="Insurance"
                    onClick={() => handleQuickQuestion('Do you accept insurance?')}
                    size="small"
                    sx={{ height: 24, fontSize: '0.65rem' }}
                  />
                  <Chip
                    icon={<WarningIcon sx={{ fontSize: 12 }} />}
                    label="Emergency"
                    onClick={() => handleQuickQuestion('Emergency dental care')}
                    size="small"
                    sx={{ height: 24, fontSize: '0.65rem' }}
                  />
                  <Chip
                    icon={<HealingIcon sx={{ fontSize: 12 }} />}
                    label="Root Canal"
                    onClick={() => handleQuickQuestion('What is a root canal?')}
                    size="small"
                    sx={{ height: 24, fontSize: '0.65rem' }}
                  />
                  <Chip
                    icon={<CheckIcon sx={{ fontSize: 12 }} />}
                    label="Cleaning"
                    onClick={() => handleQuickQuestion('Teeth cleaning')}
                    size="small"
                    sx={{ height: 24, fontSize: '0.65rem' }}
                  />
                  <Chip
                    icon={<InfoIcon sx={{ fontSize: 12 }} />}
                    label="First Visit"
                    onClick={() => handleQuickQuestion('First visit expectations')}
                    size="small"
                    sx={{ height: 24, fontSize: '0.65rem' }}
                  />
                </Box>
              </Box>

              {/* Messages Area */}
              <Box
                sx={{
                  flex: 1,
                  overflow: 'auto',
                  p: 2,
                  bgcolor: '#f5f5f5',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1.5
                }}
              >
                <AnimatePresence>
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        display: 'flex',
                        justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start',
                      }}
                    >
                      <Box
                        sx={{
                          display: 'flex',
                          flexDirection: message.sender === 'user' ? 'row-reverse' : 'row',
                          alignItems: 'flex-start',
                          gap: 1,
                          maxWidth: { xs: '95%', sm: '85%', md: '75%' }
                        }}
                      >
                        <Avatar
                          sx={{
                            bgcolor: message.sender === 'user' ? '#0096c7' : '#0052a5',
                            width: 32,
                            height: 32
                          }}
                        >
                          {message.sender === 'user' ? 
                            <PersonIcon sx={{ fontSize: 16 }} /> : 
                            <BotIcon sx={{ fontSize: 16 }} />
                          }
                        </Avatar>
                        
                        <Box>
                          <Paper
                            elevation={0}
                            sx={{
                              p: 1.5,
                              bgcolor: message.sender === 'user' ? '#0052a5' : 'white',
                              color: message.sender === 'user' ? 'white' : 'text.primary',
                              borderRadius: 2,
                              wordBreak: 'break-word',
                              whiteSpace: 'pre-line'
                            }}
                          >
                            <Typography variant="body2" sx={{ fontSize: '0.85rem', lineHeight: 1.5 }}>
                              {message.text}
                            </Typography>
                          </Paper>
                          
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{
                              display: 'block',
                              mt: 0.3,
                              fontSize: '0.6rem',
                              textAlign: message.sender === 'user' ? 'right' : 'left'
                            }}
                          >
                            {formatTime(message.timestamp)}
                          </Typography>
                        </Box>
                      </Box>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {isTyping && (
                  <Fade in={true}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar sx={{ bgcolor: '#0052a5', width: 32, height: 32 }}>
                        <BotIcon sx={{ fontSize: 16 }} />
                      </Avatar>
                      <Paper sx={{ p: 1.5, bgcolor: 'white', borderRadius: 2 }}>
                        <Box sx={{ display: 'flex', gap: 0.5 }}>
                          <CircularProgress size={8} sx={{ color: '#0052a5' }} />
                          <CircularProgress size={8} sx={{ color: '#0052a5' }} />
                          <CircularProgress size={8} sx={{ color: '#0052a5' }} />
                        </Box>
                      </Paper>
                    </Box>
                  </Fade>
                )}

                {error && (
                  <Alert 
                    severity="error" 
                    sx={{ 
                      py: 0.5, 
                      fontSize: '0.75rem',
                      '& .MuiAlert-message': { fontSize: '0.75rem' }
                    }}
                  >
                    {error}
                  </Alert>
                )}

                <div ref={messagesEndRef} />
              </Box>

              {/* Input Area */}
              <Box sx={{ p: 1.5, borderTop: 1, borderColor: 'divider', bgcolor: 'white' }}>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <TextField
                    fullWidth
                    variant="outlined"
                    placeholder="Ask any dental question..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    inputRef={inputRef}
                    disabled={isTyping}
                    multiline
                    maxRows={2}
                    size="small"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        fontSize: '0.85rem'
                      }
                    }}
                  />
                  <IconButton
                    color="primary"
                    onClick={handleSend}
                    disabled={!input.trim() || isTyping}
                    sx={{
                      bgcolor: '#0052a5',
                      color: 'white',
                      '&:hover': { bgcolor: '#003d7a' },
                      '&.Mui-disabled': { bgcolor: '#e0e0e0' },
                      width: 44,
                      height: 44,
                      borderRadius: 2
                    }}
                  >
                    <SendIcon sx={{ fontSize: 18 }} />
                  </IconButton>
                </Box>

                {/* Disclaimer */}
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ 
                    display: 'block', 
                    mt: 0.5, 
                    textAlign: 'center',
                    fontSize: '0.55rem'
                  }}
                >
                  <WarningIcon sx={{ fontSize: 10, verticalAlign: 'middle', mr: 0.3 }} />
                  For medical emergencies, call 911 • Information is for educational purposes
                </Typography>
              </Box>
            </Paper>
          </motion.div>
        </Container>
      </Box>
    </Box>
  );
};

export default ChatPage;