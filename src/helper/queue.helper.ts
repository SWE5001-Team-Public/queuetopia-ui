export const generateQueueUrl = (queueId: string) => {
  const host = `${window.location.protocol}//${window.location.host}`;
  return `${host}/queue/join/${queueId}`;
};
