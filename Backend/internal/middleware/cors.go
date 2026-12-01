package middleware

import (
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
)

var defaultAllowedOrigins = []string{
	"https://tokoku-guest.vercel.app",
	"https://tokoku.vercel.app",
	"http://localhost:3000",
	"http://127.0.0.1:3000",
}

func buildAllowedOrigins() map[string]struct{} {
	allowed := make(map[string]struct{})
	for _, o := range defaultAllowedOrigins {
		allowed[o] = struct{}{}
	}
	if extra := os.Getenv("CORS_ALLOWED_ORIGINS"); extra != "" {
		for _, o := range strings.Split(extra, ",") {
			trimmed := strings.TrimRight(strings.TrimSpace(o), "/")
			if trimmed != "" {
				allowed[trimmed] = struct{}{}
			}
		}
	}
	return allowed
}

// Cors mengembalikan middleware Gin untuk menangani Cross-Origin Resource Sharing dengan origin whitelist.
func Cors() gin.HandlerFunc {
	allowedOrigins := buildAllowedOrigins()

	return func(c *gin.Context) {
		origin := strings.TrimRight(c.GetHeader("Origin"), "/")
		if origin != "" {
			if _, ok := allowedOrigins[origin]; ok {
				c.Writer.Header().Set("Access-Control-Allow-Origin", origin)
				c.Writer.Header().Set("Vary", "Origin")
				c.Writer.Header().Set("Access-Control-Allow-Credentials", "true")
			}
		}

		c.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type, Content-Length, Accept-Encoding, X-CSRF-Token, Authorization, accept, origin, Cache-Control, X-Requested-With")
		c.Writer.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS, GET, PUT, DELETE")

		if c.Request.Method == http.MethodOptions {
			c.AbortWithStatus(http.StatusNoContent)
			return
		}
		c.Next()
	}
}
