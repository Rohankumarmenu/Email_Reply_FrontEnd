import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Box, Button, Container, FormControl, InputLabel, MenuItem, TextField, Typography, Select, CircularProgress } from '@mui/material'
import axios from "axios";

function App() {
  const [count, setCount] = useState(0)

  const [emailContent, setEmailContent] = useState("");
  const [tone, setTone] = useState("");
  const [generatedReply, setGeneratedReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlesubmit = async () => {
    setLoading(true);
    setError("");
    // setGeneratedReply("");
    try {
      const response = await axios.post("http://localhost:8080/api/email/generate",{ 
        emailContent,
        tone

    });
    setGeneratedReply(typeof response.data === "string" ? response.data : JSON.stringify(response.data));
  }catch (err) {
      setError("Something went wrong. Please try again.");
      console.log(err);
    }finally { 
      setLoading(false);
    } 

  }
  return (
    <>
      {/* Hello World */}
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Auto Email Reply Generator
        </Typography>

        <Box sx={{ mx: 3 }}>
          <TextField

            fullWidth
            multiline
            rows={6}
            variant="outlined"
            label="Email Content"
            value={emailContent}
            onChange={(e) => setEmailContent(e.target.value)}
            sx={{ mb: 3 }}
            placeholder="Paste the email content here"
          />

          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>
              Tone (optional)
            </InputLabel>
            <Select value={tone || ''}
              onChange={(e) => setTone(e.target.value)}
        
            >
              <MenuItem value="">None</MenuItem>
              <MenuItem value="professional">Professional</MenuItem>
              <MenuItem value="casual">Casual</MenuItem>
              <MenuItem value="friendly">Friendly</MenuItem>
              <MenuItem value="assertive">Assertive</MenuItem>

            </Select>
          </FormControl>
          <Button
            variant='contained'
            onClick={handlesubmit}
            disabled={loading || !emailContent}
            fullWidth
          >
            {loading ? <CircularProgress size={24} /> : 'Generate Reply'}
          </Button>
        </Box>
        {error && (
          <Typography color='error' sx={{ mb: 2 }}>
            {error}
          </Typography>

        )}
        {generatedReply && (
          <Box sx={{ mt: 3 }}>
            <Typography variant='h6' gutterBottom>
              Generated Reply:
            </Typography>
            <TextField fullWidth multiline rows={6} 
             variant='outlined'
             value={generatedReply || ''}
             inputProps={{ readOnly: true }}
            />
            <Button
              variant='outlined'
              sx={{ mt: 2 }}
              onClick={() => navigator.clipboard.writeText(generatedReply)}
            >Copy to Clipboards</Button>
          </Box>
        )}
      </Container>
    </>
  )
}

export default App;
