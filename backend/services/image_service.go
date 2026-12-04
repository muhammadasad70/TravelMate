// package services

// import (
// 	"encoding/json"
// 	"fmt"
// 	"net/http"
// 	"net/url"
// 	"os"
// 	"time"
// )

// func GetUnsplashAccessKey() string {
// 	key := os.Getenv("UNSPLASH_ACCESS_KEY")
// 	if key == "" {
// 		// Fallback for development (replace with your actual key)
// 		return "YOUR_ACCESS_KEY_HERE"
// 	}
// 	return key
// }

// const UNSPLASH_API_URL = "https://api.unsplash.com/search/photos"

// type UnsplashResponse struct {
// 	Results []struct {
// 		ID   string `json:"id"`
// 		URLs struct {
// 			Regular string `json:"regular"`
// 			Small   string `json:"small"`
// 			Thumb   string `json:"thumb"`
// 		} `json:"urls"`
// 	} `json:"results"`
// }

// // GetEventImage fetches an image URL from Unsplash based on category
// func GetEventImage(category string) (string, error) {
// 	searchTerms := map[string]string{
// 		"Music":         "concert music festival stage lights",
// 		"Sports":        "stadium sports game cricket pakistan",
// 		"Festival":      "festival celebration colorful crowd",
// 		"Food":          "food festival market street food",
// 		"Cultural":      "cultural heritage traditional pakistan",
// 		"Fashion":       "fashion runway models show",
// 		"Holiday":       "celebration fireworks festive pakistan",
// 		"Conference":    "conference business meeting technology",
// 		"Arts":          "art gallery exhibition performance",
// 		"Entertainment": "entertainment performance show theater",
// 		"Exhibition":    "exhibition expo trade show",
// 	}

// 	query := searchTerms[category]
// 	if query == "" {
// 		query = "event celebration pakistan"
// 	}

// 	params := url.Values{}
// 	params.Add("query", query)
// 	params.Add("per_page", "1")
// 	params.Add("orientation", "landscape")

// 	fullURL := fmt.Sprintf("%s?%s", UNSPLASH_API_URL, params.Encode())

// 	req, err := http.NewRequest("GET", fullURL, nil)
// 	if err != nil {
// 		return GetDefaultEventImage(category), nil
// 	}

// 	req.Header.Set("Authorization", "Client-ID "+GetUnsplashAccessKey())
// 	req.Header.Set("Accept-Version", "v1")

// 	client := &http.Client{Timeout: 10 * time.Second}
// 	resp, err := client.Do(req)
// 	if err != nil {
// 		return GetDefaultEventImage(category), nil
// 	}
// 	defer resp.Body.Close()

// 	if resp.StatusCode != 200 {
// 		fmt.Printf("⚠️ Unsplash API error: status %d\n", resp.StatusCode)
// 		return GetDefaultEventImage(category), nil
// 	}

// 	var unsplashResp UnsplashResponse
// 	if err := json.NewDecoder(resp.Body).Decode(&unsplashResp); err != nil {
// 		return GetDefaultEventImage(category), nil
// 	}

// 	if len(unsplashResp.Results) > 0 {
// 		fmt.Printf("✅ Got image for category: %s\n", category)
// 		return unsplashResp.Results[0].URLs.Regular, nil
// 	}

// 	return GetDefaultEventImage(category), nil
// }

// // GetDefaultEventImage returns fallback images (no API call needed)
// func GetDefaultEventImage(category string) string {
// 	// Direct Unsplash photo URLs (these work without API)
// 	imageMap := map[string]string{
// 		"Music":         "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80",
// 		"Sports":        "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&q=80",
// 		"Festival":      "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80",
// 		"Food":          "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
// 		"Cultural":      "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=800&q=80",
// 		"Fashion":       "https://images.unsplash.com/photo-1558769132-cb1aea3c90ab?w=800&q=80",
// 		"Holiday":       "https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=800&q=80",
// 		"Conference":    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
// 		"Arts":          "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80",
// 		"Entertainment": "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&q=80",
// 		"Exhibition":    "https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=800&q=80",
// 	}

// 	if img, exists := imageMap[category]; exists {
// 		return img
// 	}

// 	return "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80"
// }

package services

import (
	"encoding/json"
	"fmt"
	"net/http"
	"net/url"
	"os"
	"time"
)

func GetUnsplashAccessKey() string {
	key := os.Getenv("UNSPLASH_ACCESS_KEY")
	if key == "" {
		// Fallback: you can put your key here temporarily for testing
		return "" // Leave empty to use default images only
	}
	return key
}

const UNSPLASH_API_URL = "https://api.unsplash.com/search/photos"

type UnsplashResponse struct {
	Results []struct {
		ID   string `json:"id"`
		URLs struct {
			Regular string `json:"regular"`
			Small   string `json:"small"`
			Thumb   string `json:"thumb"`
		} `json:"urls"`
	} `json:"results"`
}

// GetEventImage fetches an image URL from Unsplash based on category
func GetEventImage(category string) (string, error) {
	accessKey := GetUnsplashAccessKey()

	// If no API key, return default image
	if accessKey == "" {
		return GetDefaultEventImage(category), nil
	}

	searchTerms := map[string]string{
		"Music":         "concert music festival stage lights",
		"Sports":        "stadium sports game crowd",
		"Festival":      "festival celebration colorful crowd",
		"Food":          "food festival market cuisine",
		"Cultural":      "cultural heritage traditional",
		"Fashion":       "fashion runway models show",
		"Holiday":       "celebration fireworks festive",
		"Conference":    "conference business meeting",
		"Arts":          "art gallery exhibition",
		"Entertainment": "entertainment performance theater",
		"Exhibition":    "exhibition expo trade show",

		// ✅ ADD THESE NEW CATEGORIES
		"Airport":        "airport airplane departure terminal",
		"Weather":        "storm clouds rain weather",
		"Disaster":       "emergency rescue disaster",
		"Security":       "security police emergency",
		"Health":         "medical hospital health",
		"School Holiday": "school students education",
		"Academic":       "university campus students",
		"Politics":       "government assembly politics",
		"Observance":     "national flag ceremony",
		"Time Change":    "clock time daylight",
	}

	query := searchTerms[category]
	if query == "" {
		query = "event celebration pakistan"
	}

	params := url.Values{}
	params.Add("query", query)
	params.Add("per_page", "1")
	params.Add("orientation", "landscape")

	fullURL := fmt.Sprintf("%s?%s", UNSPLASH_API_URL, params.Encode())

	req, err := http.NewRequest("GET", fullURL, nil)
	if err != nil {
		return GetDefaultEventImage(category), nil
	}

	req.Header.Set("Authorization", "Client-ID "+accessKey)
	req.Header.Set("Accept-Version", "v1")

	client := &http.Client{Timeout: 10 * time.Second}
	resp, err := client.Do(req)
	if err != nil {
		return GetDefaultEventImage(category), nil
	}
	defer resp.Body.Close()

	if resp.StatusCode != 200 {
		fmt.Printf("⚠️ Unsplash API error: status %d, using default image\n", resp.StatusCode)
		return GetDefaultEventImage(category), nil
	}

	var unsplashResp UnsplashResponse
	if err := json.NewDecoder(resp.Body).Decode(&unsplashResp); err != nil {
		return GetDefaultEventImage(category), nil
	}

	if len(unsplashResp.Results) > 0 {
		fmt.Printf("✅ Got Unsplash image for category: %s\n", category)
		return unsplashResp.Results[0].URLs.Regular, nil
	}

	return GetDefaultEventImage(category), nil
}

// GetDefaultEventImage returns fallback images (no API call needed)
func GetDefaultEventImage(category string) string {
	// Direct Unsplash photo URLs (these work without API key)
	imageMap := map[string]string{
		"Music":         "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80",
		"Sports":        "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80",
		"Festival":      "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80",
		"Food":          "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
		"Cultural":      "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=800&q=80",
		"Fashion":       "https://images.unsplash.com/photo-1558769132-cb1aea3c90ab?w=800&q=80",
		"Holiday":       "https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=800&q=80",
		"Conference":    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
		"Arts":          "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80",
		"Entertainment": "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&q=80",
		"Exhibition":    "https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=800&q=80",

		// ✅ ADD THESE NEW CATEGORIES
		"Airport":        "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80", // Airplane
		"Weather":        "https://images.unsplash.com/photo-1527482797697-8795b05a13fe?w=800&q=80", // Storm
		"Disaster":       "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800&q=80",    // Emergency
		"Security":       "https://images.unsplash.com/photo-1582139329536-e7284fece509?w=800&q=80", // Security
		"Health":         "https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=800&q=80", // Medical
		"School Holiday": "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80", // School
		"Academic":       "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80", // University
		"Politics":       "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&q=80", // Government
		"Observance":     "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&q=80", // Flag
		"Time Change":    "https://images.unsplash.com/photo-1501139083538-0139583c060f?w=800&q=80", // Clock
	}

	if img, exists := imageMap[category]; exists {
		return img
	}

	// Generic fallback
	return "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80"
}
