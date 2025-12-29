
export interface Artwork {
  id: string;
  title: string;
  year: string;
  medium: string;
  dimensions: string;
  imageUrl: string;
  series: string;
  description: string;
}

export interface NewsLetterFormData {
  email: string;
}

export interface InquiryFormData {
  name: string;
  contact: string;
  artworkTitle: string;
  message: string;
}
