export const generateQueueUrl = (queueId: string) => {
  const host = `${window.location.protocol}//${window.location.host}`;
  return `${host}/join-queue/${queueId}`;
};
