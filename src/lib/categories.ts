export enum CategoryColor {
  'технологии' = '#4F7EC4',
  'саморазвитие' = '#C47A3A',
  'путешествия' = '#2E9E6B',
  'стиль-жизни' = '#A855B5',
}

export const getCategoryColor = (category: string): string =>
  CategoryColor[category as keyof typeof CategoryColor] ?? '#78716C'
