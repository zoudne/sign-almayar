import { SignatureData } from '../types/signature';

const svgToBase64 = (svgString: string): string => {
  const encoded = encodeURIComponent(svgString)
    .replace(/'/g, '%27')
    .replace(/"/g, '%22');
  return `data:image/svg+xml;charset=utf-8,${encoded}`;
};

const getIconBase64 = (iconType: 'phone' | 'cellphone' | 'email' | 'location', color: string): string => {
  const svgMap = {
    phone: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"><path fill="${color}" d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>`,
    cellphone: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"><path fill="${color}" d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z"/></svg>`,
    email: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"><path fill="${color}" d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>`,
    location: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"><path fill="${color}" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>`,
  };
  return svgToBase64(svgMap[iconType]);
};

export const generateHTMLSignature = (signatureData: SignatureData): string => {
  // Generate icon base64 URLs
  const phoneIcon = getIconBase64('phone', signatureData.iconColor);
  const cellphoneIcon = getIconBase64('cellphone', signatureData.iconColor);
  const emailIcon = getIconBase64('email', signatureData.iconColor);
  const locationIcon = getIconBase64('location', signatureData.iconColor);

  return `
<table cellpadding="0" cellspacing="0" border="0" style="font-family: 'Cairo', Arial, sans-serif; max-width: 800px;">
  <tr>
    <td style="padding: 20px 0;">
      <table cellpadding="0" cellspacing="0" border="0" width="100%">
        <tr>
          ${signatureData.logo ? `
          <td valign="top" style="padding-right: 20px;">
            <img src="${signatureData.logo}" alt="Logo" style="height: 80px; max-width: 200px;" />
          </td>
          ` : ''}
          <td valign="top" style="text-align: left;">
            ${signatureData.name ? `<div style="font-size: 18px; font-weight: bold; color: #000000; margin-bottom: 8px;">${signatureData.name}</div>` : ''}
            ${signatureData.position ? `<div style="font-size: 16px; font-weight: bold; color: #0066cc; margin-bottom: 4px;">${signatureData.position}</div>` : ''}
            ${signatureData.jobDescription ? `<div style="font-size: 14px; color: #666666; margin-bottom: 12px;">${signatureData.jobDescription}</div>` : ''}
            <table cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td valign="top" style="padding-right: 40px;">
                  <table cellpadding="0" cellspacing="0" border="0">
                    ${signatureData.cellPhone ? `
                    <tr>
                      <td style="padding-bottom: 8px;">
                        <img src="${phoneIcon}" alt="Phone" style="width: 16px; height: 16px; vertical-align: middle; display: inline-block;" />
                        <span style="color: #333333; font-size: 14px; padding-left: 8px; vertical-align: middle;">${signatureData.cellPhone}</span>
                      </td>
                    </tr>
                    ` : ''}
                    ${signatureData.phone ? `
                    <tr>
                      <td style="padding-bottom: 8px;">
                        <img src="${cellphoneIcon}" alt="Mobile" style="width: 16px; height: 16px; vertical-align: middle; display: inline-block;" />
                        <span style="color: #333333; font-size: 14px; padding-left: 8px; vertical-align: middle;">${signatureData.phone}</span>
                      </td>
                    </tr>
                    ` : ''}
                  </table>
                </td>
                <td valign="top">
                  <table cellpadding="0" cellspacing="0" border="0">
                    ${signatureData.email ? `
                    <tr>
                      <td style="padding-bottom: 8px;">
                        <img src="${emailIcon}" alt="Email" style="width: 16px; height: 16px; vertical-align: middle; display: inline-block;" />
                        <a href="mailto:${signatureData.email}" style="color: #0066cc; text-decoration: none; font-size: 14px; padding-left: 8px; vertical-align: middle;">${signatureData.email}</a>
                      </td>
                    </tr>
                    ` : ''}
                    ${signatureData.address ? `
                    <tr>
                      <td style="padding-bottom: 8px;">
                        <img src="${locationIcon}" alt="Location" style="width: 16px; height: 16px; vertical-align: middle; display: inline-block;" />
                        <span style="color: #333333; font-size: 14px; padding-left: 8px; vertical-align: middle;">${signatureData.address}</span>
                      </td>
                    </tr>
                    ` : ''}
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </td>
  </tr>
  ${signatureData.banner ? `
  <tr>
    <td style="padding-top: 10px; padding-bottom: 30px;">
      <img src="${signatureData.banner}" alt="Banner" style="width: 100%; max-width: 720px; height: auto; display: block;" />
    </td>
  </tr>
  ` : ''}
</table>
  `.trim();
};

export const copyHTMLToClipboard = async (htmlSignature: string): Promise<void> => {
  try {
    // Try to copy as HTML first (for rich text)
    if (navigator.clipboard && window.ClipboardItem) {
      try {
        const blob = new Blob([htmlSignature], { type: 'text/html' });
        const clipboardItem = new ClipboardItem({ 'text/html': blob });
        await navigator.clipboard.write([clipboardItem]);
        alert('تم نسخ التوقيع بنجاح! يمكنك الآن لصقه في بريدك الإلكتروني.');
        return;
      } catch (clipboardError) {
        console.log('ClipboardItem failed, trying fallback:', clipboardError);
      }
    }
    
    // Fallback: Create a temporary div to copy HTML
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = htmlSignature;
    tempDiv.style.position = 'fixed';
    tempDiv.style.left = '-9999px';
    document.body.appendChild(tempDiv);
    
    // Select and copy
    const range = document.createRange();
    range.selectNodeContents(tempDiv);
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
    document.execCommand('copy');
    selection?.removeAllRanges();
    
    document.body.removeChild(tempDiv);
    
    // Show success message
    alert('تم نسخ التوقيع بنجاح! يمكنك الآن لصقه في بريدك الإلكتروني.');
  } catch (error) {
    console.error('Error copying to clipboard:', error);
    alert('حدث خطأ أثناء النسخ. يرجى المحاولة مرة أخرى.');
  }
};

