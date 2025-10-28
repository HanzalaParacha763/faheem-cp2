import { useNavigate } from "react-router-dom";
import { styled, alpha } from "@mui/material/styles";
import {
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Typography,
  InputBase,
  Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import LanguageIcon from "@mui/icons-material/Language";
import { useState } from "react";

const APP_BG = "#111217";
const ACCENT = "#FFD24A";
const PILL_BG = "#1A1B1F";
const INPUT_ALPHA = 0.1;

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha("#ffffff", INPUT_ALPHA),
  "&:hover": {
    backgroundColor: alpha("#ffffff", INPUT_ALPHA * 1.8),
  },
  marginLeft: theme.spacing(1),
  width: "100%",
  transition: "all 0.3s ease",
  [theme.breakpoints.up("sm")]: {
    width: "auto",
    minWidth: "200px",
  },
  [theme.breakpoints.up("md")]: {
    minWidth: "280px",
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#ffffff",
  opacity: 0.8,
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "#ffffff",
  width: "100%",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    fontSize: "0.9rem",
    [theme.breakpoints.up("sm")]: {
      width: "16ch",
      "&:focus": {
        width: "24ch",
      },
    },
  },
}));

export default function Header({ setSearch }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearchChange = (event) => {
    const value = event.target.value;
    setQuery(value);
    setSearch(value);

    if (value.trim()) navigate("/");
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="static"
        sx={{
          backgroundColor: APP_BG,
          boxShadow: "0 1px 0 rgba(255,255,255,0.05)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <Toolbar
          sx={{
            minHeight: { xs: 56, sm: 64 },
            display: "flex",
            justifyContent: "space-between",
            gap: 2,
            px: { xs: 1.5, sm: 3, md: 5 },
          }}
        >
          {/* ☰ Menu Button */}
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ display: { xs: "flex", md: "none" }, color: "#fff" }}
          >
            <MenuIcon />
          </IconButton>

          {/* 🏷️ Logo */}
          <Typography
            variant="h6"
            component="a"
            href="/"
            sx={{
              color: ACCENT,
              fontWeight: 800,
              letterSpacing: "0.02em",
              fontSize: { xs: "1rem", sm: "1.2rem", md: "1.4rem" },
              textDecoration: "none",
              flexGrow: { xs: 1, md: 0 },
              textAlign: { xs: "center", md: "left" },
            }}
          >
            LOOTBAR.gg
          </Typography>

          {/* 🔍 Search */}
          <Search>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Search games…"
              value={query}
              onChange={handleSearchChange}
              inputProps={{ "aria-label": "search" }}
            />
          </Search>

          {/* 🌐 Language/Currency */}
          <Box
            sx={{
              ml: 2,
              display: { xs: "none", sm: "inline-flex" },
              alignItems: "center",
              bgcolor: PILL_BG,
              px: 1.8,
              py: 0.7,
              borderRadius: "9999px",
              gap: 1,
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <LanguageIcon sx={{ fontSize: 16, color: "#fff" }} />
            <Typography variant="caption" sx={{ color: "#fff", fontWeight: 500 }}>
              EN
            </Typography>
            <Divider
              orientation="vertical"
              flexItem
              sx={{ mx: 0.5, borderColor: "rgba(255,255,255,0.3)" }}
            />
            <Typography variant="caption" sx={{ color: "#fff", fontWeight: 500 }}>
              USD
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
