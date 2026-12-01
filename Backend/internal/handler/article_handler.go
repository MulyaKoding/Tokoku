package handler

import (
	"errors"
	"net/http"

	apperrors "github.com/ecommerce-system/golang-api/internal/errors"
	"github.com/ecommerce-system/golang-api/internal/repository"
	"github.com/ecommerce-system/golang-api/internal/response"
	"github.com/gin-gonic/gin"
)

type ArticleHandler struct {
	repo repository.ArticleRepository
}

func NewArticleHandler(repo repository.ArticleRepository) *ArticleHandler {
	return &ArticleHandler{repo: repo}
}

func (h *ArticleHandler) RegisterRoutes(rg *gin.RouterGroup) {
	rg.GET("/articles", h.GetAll)
	rg.GET("/articles/:slug", h.GetBySlug)
}

func (h *ArticleHandler) GetAll(c *gin.Context) {
	category := c.Query("category")
	articles, err := h.repo.FindAll(c.Request.Context(), category)
	if err != nil {
		response.Error(c, http.StatusBadGateway, "Gagal mengambil data artikel dari CMS", err)
		return
	}
	response.Success(c, http.StatusOK, "Berhasil mengambil data artikel", articles)
}

func (h *ArticleHandler) GetBySlug(c *gin.Context) {
	slug := c.Param("slug")
	article, err := h.repo.FindBySlug(c.Request.Context(), slug)
	if err != nil {
		if errors.Is(err, apperrors.ErrArticleNotFound) {
			response.Error(c, http.StatusNotFound, apperrors.ErrArticleNotFound.Error(), err)
			return
		}
		response.Error(c, http.StatusBadGateway, "Gagal mengambil detail artikel dari CMS", err)
		return
	}
	response.Success(c, http.StatusOK, "Berhasil mengambil detail artikel", article)
}
