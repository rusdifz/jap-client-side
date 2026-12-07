import { IProperty } from '@/libs/interfaces';

export type PropSlug = {
  slug: string;
  initialProperty?: IProperty | null;
};

export type PropPropertyDetail = {
  property: IProperty;
  style?: any;
};
