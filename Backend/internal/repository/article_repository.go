package repository

import (
	"context"

	"github.com/ecommerce-system/golang-api/internal/models"
)

// ArticleRepository defines read operations for CMS articles.
type ArticleRepository interface {
	FindAll(ctx context.Context, category string) ([]models.Article, error)
	FindBySlug(ctx context.Context, slug string) (*models.Article, error)
}
