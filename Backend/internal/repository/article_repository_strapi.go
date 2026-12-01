package repository

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"strconv"
	"strings"
	"time"

	apperrors "github.com/ecommerce-system/golang-api/internal/errors"
	"github.com/ecommerce-system/golang-api/internal/models"
)

type StrapiArticleRepository struct {
	baseURL    string
	publicURL  string
	apiToken   string
	httpClient *http.Client
}

// NewStrapiArticleRepository creates an ArticleRepository backed by Strapi v5 REST API.
func NewStrapiArticleRepository(baseURL, publicURL, apiToken string) *StrapiArticleRepository {
	cleanBase := strings.TrimRight(baseURL, "/")
	cleanPublic := strings.TrimRight(publicURL, "/")
	if cleanPublic == "" {
		cleanPublic = cleanBase
	}
	return &StrapiArticleRepository{
		baseURL:   cleanBase,
		publicURL: cleanPublic,
		apiToken:  apiToken,
		httpClient: &http.Client{
			Timeout: 10 * time.Second,
		},
	}
}

type strapiListResponse struct {
	Data []strapiArticle `json:"data"`
}

type strapiArticle struct {
	ID          int              `json:"id"`
	DocumentID  string           `json:"documentId"`
	Title       string           `json:"title"`
	Description string           `json:"description"`
	Slug        string           `json:"slug"`
	CoverURL    string           `json:"coverUrl"`
	ReadTime    string           `json:"readTime"`
	PublishedAt string           `json:"publishedAt"`
	CreatedAt   string           `json:"createdAt"`
	Cover       *strapiMedia     `json:"cover"`
	Author      *strapiAuthor    `json:"author"`
	Category    *strapiCategory  `json:"category"`
	Blocks      []strapiBlock    `json:"blocks"`
}

type strapiMedia struct {
	URL string `json:"url"`
}

type strapiAuthor struct {
	Name string `json:"name"`
}

type strapiCategory struct {
	Name string `json:"name"`
	Slug string `json:"slug"`
}

type strapiBlock struct {
	Component string `json:"__component"`
	Body      string `json:"body"`
	Title     string `json:"title"`
}

func (r *StrapiArticleRepository) FindAll(ctx context.Context, category string) ([]models.Article, error) {
	params := url.Values{}
	params.Set("populate[0]", "cover")
	params.Set("populate[1]", "author")
	params.Set("populate[2]", "category")
	params.Set("populate[3]", "blocks")
	params.Set("sort", "publishedAt:desc")
	params.Set("pagination[pageSize]", "100")

	if category != "" && !strings.EqualFold(category, "Semua") {
		params.Set("filters[category][name][$eqi]", category)
	}

	items, err := r.fetchArticles(ctx, params)
	if err != nil {
		return nil, err
	}

	articles := make([]models.Article, 0, len(items))
	for _, item := range items {
		articles = append(articles, r.mapArticle(item))
	}
	return articles, nil
}

func (r *StrapiArticleRepository) FindBySlug(ctx context.Context, slug string) (*models.Article, error) {
	params := url.Values{}
	params.Set("filters[slug][$eq]", slug)
	params.Set("populate[0]", "cover")
	params.Set("populate[1]", "author")
	params.Set("populate[2]", "category")
	params.Set("populate[3]", "blocks")
	params.Set("pagination[pageSize]", "1")

	items, err := r.fetchArticles(ctx, params)
	if err != nil {
		return nil, err
	}
	if len(items) == 0 {
		return nil, apperrors.ErrArticleNotFound
	}

	article := r.mapArticle(items[0])
	return &article, nil
}

func (r *StrapiArticleRepository) fetchArticles(ctx context.Context, params url.Values) ([]strapiArticle, error) {
	endpoint := fmt.Sprintf("%s/api/articles?%s", r.baseURL, params.Encode())
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, endpoint, nil)
	if err != nil {
		return nil, err
	}
	req.Header.Set("Accept", "application/json")
	if r.apiToken != "" {
		req.Header.Set("Authorization", "Bearer "+r.apiToken)
	}

	resp, err := r.httpClient.Do(req)
	if err != nil {
		return nil, fmt.Errorf("gagal menghubungi Strapi CMS: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		body, _ := io.ReadAll(io.LimitReader(resp.Body, 1024))
		return nil, fmt.Errorf("Strapi CMS mengembalikan status %d: %s", resp.StatusCode, string(body))
	}

	var parsed strapiListResponse
	if err := json.NewDecoder(resp.Body).Decode(&parsed); err != nil {
		return nil, fmt.Errorf("gagal mem-parsing response Strapi CMS: %w", err)
	}
	return parsed.Data, nil
}

func (r *StrapiArticleRepository) mapArticle(item strapiArticle) models.Article {
	paragraphs := extractParagraphs(item.Blocks)

	category := "Umum"
	if item.Category != nil && item.Category.Name != "" {
		category = item.Category.Name
	}

	author := "Tim TokoKu"
	if item.Author != nil && item.Author.Name != "" {
		author = item.Author.Name
	}

	image := r.resolveCoverURL(item)

	dateStr := item.PublishedAt
	if dateStr == "" {
		dateStr = item.CreatedAt
	}

	readTime := strings.TrimSpace(item.ReadTime)
	if readTime == "" {
		readTime = estimateReadTime(paragraphs)
	}

	return models.Article{
		ID:          strconv.Itoa(item.ID),
		DocumentID:  item.DocumentID,
		Slug:        item.Slug,
		Title:       item.Title,
		Excerpt:     item.Description,
		Content:     paragraphs,
		Category:    category,
		Author:      author,
		Date:        formatIndonesianDate(dateStr),
		PublishedAt: dateStr,
		ReadTime:    readTime,
		Image:       image,
	}
}

func (r *StrapiArticleRepository) resolveCoverURL(item strapiArticle) string {
	if item.Cover != nil && item.Cover.URL != "" {
		if strings.HasPrefix(item.Cover.URL, "http://") || strings.HasPrefix(item.Cover.URL, "https://") {
			return item.Cover.URL
		}
		return r.publicURL + item.Cover.URL
	}
	if item.CoverURL != "" {
		return item.CoverURL
	}
	return "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900&q=80"
}

func extractParagraphs(blocks []strapiBlock) []string {
	var paragraphs []string
	for _, block := range blocks {
		if block.Body == "" {
			continue
		}
		parts := strings.Split(strings.ReplaceAll(block.Body, "\r\n", "\n"), "\n\n")
		for _, p := range parts {
			trimmed := strings.TrimSpace(p)
			if trimmed != "" {
				paragraphs = append(paragraphs, trimmed)
			}
		}
	}
	if paragraphs == nil {
		return []string{}
	}
	return paragraphs
}

func estimateReadTime(paragraphs []string) string {
	wordCount := 0
	for _, p := range paragraphs {
		wordCount += len(strings.Fields(p))
	}
	minutes := wordCount / 200
	if minutes < 1 {
		minutes = 1
	}
	return fmt.Sprintf("%d menit baca", minutes)
}

var indonesianMonths = [...]string{
	"", "Januari", "Februari", "Maret", "April", "Mei", "Juni",
	"Juli", "Agustus", "September", "Oktober", "November", "Desember",
}

func formatIndonesianDate(iso string) string {
	if iso == "" {
		return ""
	}
	t, err := time.Parse(time.RFC3339Nano, iso)
	if err != nil {
		t, err = time.Parse(time.RFC3339, iso)
		if err != nil {
			return iso
		}
	}
	return fmt.Sprintf("%d %s %d", t.Day(), indonesianMonths[t.Month()], t.Year())
}
