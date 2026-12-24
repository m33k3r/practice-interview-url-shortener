export type Link = {
  id: number;
  code: string;
  destination: string;
  visits: number;
  enabled: boolean;
};
export const shortPath = (code: string) => "/api/go/" + code;
