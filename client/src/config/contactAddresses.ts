/** Shared company contact locations (footer + project contact sections). */
export const COMPANY_CONTACT = {
  email: "info@j-communities.com",
  phones: ["+20 103 003 0111", "16107"] as const,
  locations: [
    {
      label: "Head Office",
      line: "Concord Plaza Mall, 2nd Floor, Office 204, South 90th Street, 5th Settlement, New Cairo.",
    },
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