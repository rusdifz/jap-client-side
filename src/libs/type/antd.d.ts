declare module 'antd' {
  import type * as React from 'react';
  export type TableColumnsType<RecordType = any> = any[];
  export const Skeleton: React.FC<any> & { Image: React.FC<any> };
  export const Spin: React.FC<any>;
  export const Result: React.FC<any>;
  export const Empty: React.FC<any> & { PRESENTED_IMAGE_SIMPLE: any };
  export const Table: <RecordType = any>(props: any) => React.ReactElement;
}
