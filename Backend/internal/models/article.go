package models

// Article represents a CMS article normalized for the TokoKu frontend.
type Article struct {
	ID          string   `json:"id"`
	DocumentID  string   `json:"documentId,omitempty"`
	Slug        string   `json:"slug"`
	Title       string   `json:"title"`
	Excerpt     string   `json:"excerpt"`
	Content     []string `json:"content"`
	Category    string   `json:"category"`
	Author      string   `json:"author"`
	Date        string   `json:"date"`
	PublishedAt string   `json:"publishedAt,omitempty"`
	ReadTime    string   `json:"readTime"`
	Image       string   `json:"image"`
}
