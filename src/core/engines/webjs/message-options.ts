export function getWebjsMessageOptions(
  request: any,
  mentions: string[] | undefined,
): any {
  const quotedMessageId = request.reply_to || request.replyTo;

  return {
    mentions: mentions,
    quotedMessageId: quotedMessageId,
    linkPreview: request.linkPreview,
    // Do not return before WhatsApp has accepted the message for sending.
    waitUntilMsgSent: true,
  };
}
