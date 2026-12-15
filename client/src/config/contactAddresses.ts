/** Shared company contact locations (footer + project contact sections). */
export const COMPANY_CONTACT = {
  email: "info@j-communities.com",
  phones: ["+20 102 568 1248", "+20 111 989 2255"] as const,
  locations: [
    {
      label: "Alexandria Branch",
      line: "Kafr Abdo, Saint Jeanie Square, Alexandria, Egypt",
    },
    {
      label: "Sheikh Zayed",
      line: "The Portal Project, Administrative Unit A-2-02, Sheikh Zayed, Giza, Egypt",
    },
  ] as const,
} as const;