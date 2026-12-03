export const City = {
  HN: 1,
  TPHCM: 2,
} as const;
export type CityType = (typeof City)[keyof typeof City];
export const CityValue: { value: CityType; text: string }[] = [
  {
    value: City.HN,
    text: "Hà Nội",
  },
  { value: City.TPHCM, text: "Hồ Chí Minh" },
];

export const Role = {
  Admin: "01",
  Agency: "02",
  Client: "03",
} as const;
export type Role = (typeof Role)[keyof typeof Role];
export const RoleValue: { value: Role; text: string }[] = [
  {
    value: Role.Admin,
    text: "Admin",
  },
  { value: Role.Agency, text: "Agency" },
  {
    value: Role.Client,
    text: "Client",
  },
];

export const PostType = {
  ForSale: 1,
  ForRent: 2,
} as const;
export type PostType = (typeof PostType)[keyof typeof PostType];
export const PostTypeValue: { value: PostType; text: string }[] = [
  {
    value: PostType.ForSale,
    text: "Bán",
  },
  {
    value: PostType.ForRent,
    text: "Cho Thuê",
  },
];

export const PostStatus = {
  Available: 1,
  Booked: 2,
  Success: 3,
} as const;
export type PostStatus = (typeof PostStatus)[keyof typeof PostStatus];
export const PostStatusValue: { value: PostStatus; text: string }[] = [
  {
    value: PostStatus.Available,
    text: "Có thể đặt lịch",
  },
  {
    value: PostStatus.Booked,
    text: "Đã đặt cọc",
  },
  {
    value: PostStatus.Success,
    text: "Đã hoàn thành",
  },
];
