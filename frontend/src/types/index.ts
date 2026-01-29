export interface ImageData {
  id: string;
  title: string;
  caption: string;
  location: string;
  people: string;
  imageUrl: string;
  createdAt?: string;
}

export interface UploadFormData {
  title: string;
  caption: string;
  location: string;
  people: string;
  image: File | null;
}
