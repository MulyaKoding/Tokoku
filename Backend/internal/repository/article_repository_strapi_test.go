package repository

import (
	"context"
	"errors"
	"net/http"
	"net/http/httptest"
	"testing"

	apperrors "github.com/ecommerce-system/golang-api/internal/errors"
)

func TestStrapiArticleRepository_FindAllAndFindBySlug(t *testing.T) {
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path != "/api/articles" {
			t.Fatalf("unexpected path: %s", r.URL.Path)
		}
		w.Header().Set("Content-Type", "application/json")
		if r.URL.Query().Get("filters[slug][$eq]") == "not-found" {
			_, _ = w.Write([]byte(`{"data":[]}`))
			return
		}
		_, _ = w.Write([]byte(`{
			"data": [{
				"id": 1,
				"documentId": "doc-1",
				"title": "Cara Memilih Kamera",
				"description": "Panduan singkat kamera.",
				"slug": "cara-memilih-kamera",
				"readTime": "4 menit baca",
				"publishedAt": "2026-08-12T07:00:00.000Z",
				"cover": { "url": "/uploads/kamera.jpg" },
				"author": { "name": "Tim TokoKu" },
				"category": { "name": "Kamera", "slug": "kamera" },
				"blocks": [{ "__component": "shared.rich-text", "body": "Paragraf satu.\n\nParagraf dua." }]
			}]
		}`))
	}))
	defer server.Close()

	repo := NewStrapiArticleRepository(server.URL, "https://cms.tokoku.id", "")

	list, err := repo.FindAll(context.Background(), "")
	if err != nil {
		t.Fatalf("FindAll error: %v", err)
	}
	if len(list) != 1 {
		t.Fatalf("expected 1 article, got %d", len(list))
	}
	art := list[0]
	if art.Image != "https://cms.tokoku.id/uploads/kamera.jpg" {
		t.Fatalf("unexpected image URL: %s", art.Image)
	}
	if art.Date != "12 Agustus 2026" {
		t.Fatalf("unexpected formatted date: %s", art.Date)
	}
	if len(art.Content) != 2 {
		t.Fatalf("expected 2 paragraphs, got %d", len(art.Content))
	}

	single, err := repo.FindBySlug(context.Background(), "cara-memilih-kamera")
	if err != nil {
		t.Fatalf("FindBySlug error: %v", err)
	}
	if single.Slug != "cara-memilih-kamera" {
		t.Fatalf("unexpected slug: %s", single.Slug)
	}

	_, err = repo.FindBySlug(context.Background(), "not-found")
	if !errors.Is(err, apperrors.ErrArticleNotFound) {
		t.Fatalf("expected ErrArticleNotFound, got %v", err)
	}
}
