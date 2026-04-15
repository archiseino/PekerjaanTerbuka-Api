export type ServiceResult<T> = {
  data: T;
  meta?: {
    fromCache: boolean;
  };
};
