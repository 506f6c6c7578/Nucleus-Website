const repository = "https://github.com/506f6c6c7578/Nucleus";

export const site = {
  url: "https://nucleus.paulviandier.com",
  name: "Nucleus",
  repository,
  download: `${repository}/releases/latest`,
  releases: `${repository}/releases`,
  issues: `${repository}/issues`,
  license: `${repository}/blob/main/LICENSE`,
  sourceCode: "https://github.com/506f6c6c7578/Nucleus-Website",
  author: {
    name: "Paul Viandier",
    url: "https://paulviandier.com/",
  },
} as const;
