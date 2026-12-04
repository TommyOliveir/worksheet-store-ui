// Shared: the worksheets catalog, the cart store and checkout all read this.
export interface IWorksheetAuthor {
  id: string;
  fullName: string;
}

export interface IWorksheet {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: number;
  gradeLevel: string;
  subject: string;
  previewImageUrl: string;
  author: IWorksheetAuthor;
  createdAt: string;
  updatedAt: string;
}
