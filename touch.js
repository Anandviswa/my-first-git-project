const results = [];

for (const item of $input.all()) {
  const ticket = item.json;
  const attachments = ticket.attachments || [];

  for (const attachment of attachments) {
    results.push({
      json: {
        ticket_id: ticket.id,
        attachment_id: attachment.id,
        attachment_url: attachment.attachment_url,
        file_name: attachment.name,
        content_type: attachment.content_type,
        size: attachment.size,
      }
    });
  }
}

return results;