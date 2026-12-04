package cloudinary

import (
	"context"
	"errors"
	"log"
	"mime/multipart"
	"os"

	"github.com/cloudinary/cloudinary-go/v2"
	"github.com/cloudinary/cloudinary-go/v2/api"
	"github.com/cloudinary/cloudinary-go/v2/api/uploader"
	"github.com/joho/godotenv"
)

var cld *cloudinary.Cloudinary

// InitCloudinary initializes the optional Cloudinary client.
func InitCloudinary() {
	_ = godotenv.Load()

	cloudName := os.Getenv("CLOUDINARYKEYNAME")
	apiKey := os.Getenv("CLOUDINARYAPIKEY")
	apiSecret := os.Getenv("CLOUDINARYAPISECRET")

	if cloudName == "" || apiKey == "" || apiSecret == "" {
		log.Println("WARNING: Cloudinary not configured")
		return
	}

	var err error
	cld, err = cloudinary.NewFromParams(cloudName, apiKey, apiSecret)

	if err != nil {
		cld = nil
		log.Println("WARNING: Cloudinary initialization failed")
		return
	}

	log.Println("Cloudinary initialized successfully")
}

// UploadMedia uploads an image or video.
func UploadMedia(file multipart.File) (string, string, error) {
	if cld == nil {
		return "", "", errors.New("Cloudinary is not configured")
	}

	ctx := context.Background()

	res, err := cld.Upload.Upload(ctx, file, uploader.UploadParams{
		ResourceType:   "auto",
		Folder:         "travelmate_uploads",
		UseFilename:    api.Bool(true),
		UniqueFilename: api.Bool(true),
		Overwrite:      api.Bool(false),
	})

	if err != nil {
		log.Println("Cloudinary upload failed")
		return "", "", err
	}

	log.Println("Cloudinary upload successful")

	return res.SecureURL, res.PublicID, nil
}
