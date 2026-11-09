export type ClientLogo = {
  id: string;
  name: string;
  image: string;
  alt: string;
};

export const clientLogos: ClientLogo[] = Array.from({ length: 15 }, (_, index) => {
  const number = index + 1;
  return {
    id: `client-${number}`,
    name: `Client ${String(number).padStart(2, "0")}`,
    image: `/client/${number}.png`,
    alt: `Client ${number} logo`,
  };
});
