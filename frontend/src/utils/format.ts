export const formatDate = (value: string) =>
  new Intl.DateTimeFormat("it-IT", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));

export const getFullName = (firstName: string, lastName: string) => `${firstName} ${lastName}`;
