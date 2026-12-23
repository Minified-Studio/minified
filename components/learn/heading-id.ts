/** The anchor for a lesson heading: "Try it yourself" gives "try-it-yourself". */
export const headingId = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-");
