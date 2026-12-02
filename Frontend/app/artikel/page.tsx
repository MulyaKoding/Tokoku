"use client"

import Footer from "@/app/components/layout/Footer"
import Navbar from "@/app/components/layout/Navbar"
import { getArticlesApi } from "@/app/lib/api"
import type { Article } from "@/app/lib/articles"
import CloseIcon from "@mui/icons-material/Close"
import SearchIcon from "@mui/icons-material/Search"
import {
  Box,
  Button,
  Chip,
  Container,
  Grid,
  IconButton,
  InputAdornment,
  Skeleton,
  Stack,
  TextField,
  Typography
} from "@mui/material"
import Link from "next/link"
import { useEffect, useMemo, useState } from "react"

export default function ArtikelPage() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("Semua")

  useEffect(() => {
    let active = true
    getArticlesApi()
      .then((data) => {
        if (active) setArticles(data)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(articles.map((a) => a.category).filter(Boolean))
    )
    return ["Semua", ...unique]
  }, [articles])

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === "Semua" || article.category === selectedCategory
      if (!matchesCategory) return false
      if (!query) return true
      return (
        article.title.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.author.toLowerCase().includes(query)
      )
    })
  }, [articles, searchQuery, selectedCategory])

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh" }}>
      <Navbar />
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        {/* Header */}
        <Stack gap={1} sx={{ mb: 4 }}>
          <Typography
            variant="h3"
            sx={{ fontSize: { xs: 28, md: 36 }, fontWeight: 700 }}
          >
            Artikel & Tips
          </Typography>
          <Typography variant="body1" sx={{ color: "text.secondary" }}>
            Panduan, tips, dan insight seputar dunia gadget dan elektronik dari
            tim TokoKu.
          </Typography>
        </Stack>

        {/* Search & Filter */}
        <Stack gap={2} sx={{ mb: 4 }}>
          <TextField
            fullWidth
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari judul/kategori/topik artikel..."
            size="medium"
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "999px",
                bgcolor: "background.paper",
                px: 1.5,
                "& fieldset": {
                  borderColor: "divider"
                },
                "&:hover fieldset": {
                  borderColor: "primary.main"
                },
                "&.Mui-focused fieldset": {
                  borderColor: "primary.main",
                  borderWidth: "1.5px"
                }
              }
            }}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    {searchQuery && (
                      <IconButton
                        aria-label="Hapus pencarian"
                        size="small"
                        onClick={() => setSearchQuery("")}
                        sx={{ mr: 0.5 }}
                      >
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    )}
                    <SearchIcon sx={{ color: "text.secondary", mr: 0.5 }} />
                  </InputAdornment>
                )
              }
            }}
          />

          {categories.length > 2 && (
            <Stack direction="row" gap={1} flexWrap="wrap">
              {categories.map((cat) => {
                const active = selectedCategory === cat
                return (
                  <Chip
                    key={cat}
                    label={cat}
                    clickable
                    onClick={() => setSelectedCategory(cat)}
                    color={active ? "primary" : "default"}
                    variant={active ? "filled" : "outlined"}
                    sx={{ fontWeight: active ? 600 : 500 }}
                  />
                )
              })}
            </Stack>
          )}
        </Stack>

        {/* Grid artikel */}
        <Grid container spacing={3}>
          {loading ? (
            Array.from({ length: 6 }).map((_, idx) => (
                <Grid item xs={12} sm={6} md={4} key={idx}>
                  <Box
                    sx={{
                      bgcolor: "background.paper",
                      borderRadius: 3,
                      overflow: "hidden",
                      height: "100%"
                    }}
                  >
                    <Skeleton variant="rectangular" height={200} />
                    <Stack sx={{ p: 2.5 }} gap={1}>
                      <Skeleton variant="text" height={28} width="85%" />
                      <Skeleton variant="text" height={20} />
                      <Skeleton variant="text" height={16} width="50%" />
                    </Stack>
                  </Box>
                </Grid>
              ))
          ) : filteredArticles.length === 0 ? (
            <Grid item xs={12}>
              <Stack
                alignItems="center"
                gap={1.5}
                sx={{
                  py: 8,
                  px: 3,
                  bgcolor: "background.paper",
                  borderRadius: 3,
                  textAlign: "center"
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Artikel tidak ditemukan
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  Tidak ada artikel yang cocok dengan kata kunci atau kategori
                  yang dipilih.
                </Typography>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedCategory("Semua")
                  }}
                >
                  Reset Filter
                </Button>
              </Stack>
            </Grid>
          ) : (
            filteredArticles.map((article) => (
                <Grid item xs={12} sm={6} md={4} key={article.slug}>
                  <Box
                    component={Link}
                    href={`/artikel/${article.slug}`}
                    sx={{
                      display: "block",
                      textDecoration: "none",
                      bgcolor: "background.paper",
                      borderRadius: 3,
                      overflow: "hidden",
                      height: "100%",
                      transition: "transform 0.25s ease, box-shadow 0.25s ease",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: "0 12px 24px -8px rgba(10,36,34,0.2)"
                      }
                    }}
                  >
                    <Box
                      sx={{
                        position: "relative",
                        aspectRatio: "16 / 10",
                        overflow: "hidden"
                      }}
                    >
                      <Box
                        component="img"
                        src={article.image}
                        alt={article.title}
                        sx={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover"
                        }}
                      />
                      <Chip
                        label={article.category}
                        size="small"
                        sx={{
                          position: "absolute",
                          top: 12,
                          left: 12,
                          bgcolor: "primary.main",
                          color: "primary.contrastText",
                          fontWeight: 600,
                          fontSize: 11
                        }}
                      />
                    </Box>

                    <Stack sx={{ p: 2.5 }} gap={1}>
                      <Typography
                        sx={{
                          fontWeight: 700,
                          fontSize: 17,
                          lineHeight: 1.35,
                          color: "text.primary"
                        }}
                      >
                        {article.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "text.secondary",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden"
                        }}
                      >
                        {article.excerpt}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{ color: "text.secondary", mt: 0.5 }}
                      >
                        {article.date} • {article.readTime}
                      </Typography>
                    </Stack>
                  </Box>
                </Grid>
              ))
          )}
        </Grid>
      </Container>

      <Footer />
    </Box>
  )
}
