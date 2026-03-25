import { useState } from "react";
import "./App.css";
import Grid from "./components/Grid";
import { Box, TextField, Button, Typography } from "@mui/material";

function App() {
  const [inputText, setInputText] = useState("0,0 NORTH");
  const [placement, setPlacement] = useState("0,0 NORTH");

  const handleSubmit = (event) => {
    event.preventDefault();
    setPlacement(inputText);
  };

  return (
    <Box
      sx={{
        p: 2,
        minHeight: "100vh",
        bgcolor: "#f7f7f7",
        alignItems: "center",
        justifyContent: "center",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Typography variant="h4" gutterBottom>
        Frontend Assessment
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          display: "flex",
          gap: 2,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <TextField
          label="Placement"
          variant="outlined"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          helperText="Format: x,y Direction (ex: 0,0 NORTH)"
        />
        <Button type="submit" variant="contained">
          Set Placement
        </Button>
      </Box>

      <Grid placement={placement} />
    </Box>
  );
}

export default App;
