/**
 * Simple XML to JSON converter
 * For production, consider using xml2js library
 */

/**
 * Basic XML to JSON parser
 */
export const parseXmlToJson = (xml: string): any => {
  // Remove XML declaration and comments
  xml = xml.replace(/<\?xml.*?\?>/g, '').replace(/<!--.*?-->/gs, '').trim();

  const result: any = {};

  // Simple regex-based parser (basic implementation)
  // For production use, consider a proper XML parser library
  const tagRegex = /<(\w+)(?:\s+[^>]*)?>([^<]*)<\/\1>/g;
  let match;

  while ((match = tagRegex.exec(xml)) !== null) {
    const [, tagName, content] = match;

    if (!result[tagName]) {
      result[tagName] = content.trim();
    } else if (Array.isArray(result[tagName])) {
      result[tagName].push(content.trim());
    } else {
      result[tagName] = [result[tagName], content.trim()];
    }
  }

  return result;
};
