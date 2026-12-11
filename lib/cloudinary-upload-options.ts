import type { UploadOptions } from './cloudinary-upload-widget'

export const productUploadOptions: UploadOptions = {
                    multiple: true,
                    maxFiles: 10,
                    sources: ['local', 'url', 'camera'],
                    showAdvancedOptions: false,
                    cropping: false,
                    maxImageFileSize: 10000000,
                    maxImageWidth: 2000,
                    maxImageHeight: 2000,
                    clientAllowedFormats: ['jpg', 'jpeg', 'png', 'webp'],
                    styles: {
                      palette: {
                        window: "#FFFFFF",
                        windowBorder: "#000000",
                        tabIcon: "#000000",
                        menuIcons: "#5E18EB",
                        textDark: "#000000",
                        textLight: "#FFFFFF",
                        link: "#5E18EB",
                        action: "#000000",
                        inactiveTabIcon: "#999999",
                        error: "#FF0000",
                        inProgress: "#5E18EB",
                        complete: "#00CC00",
                        sourceBg: "#FFFFFF"
                      },
                      fonts: {
                        default: null,
                        "'Poppins', sans-serif": {
                          url: null,
                          active: true
                        }
                      }
                    },
                    text: {
                      'local.dd_title_single': 'Galería',
                      'local.dd_title_multi': 'Galería',
                      'camera.capture': 'Tomar Foto',
                      'camera.title': 'Cámara',
                      'url.inner_title': 'URL Pública',
                    }
                  }
