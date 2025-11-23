import { SignatureData } from '../types/signature';

const drawRoundedRect = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) => {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
};

const drawIcon = async (
  ctx: CanvasRenderingContext2D,
  iconType: 'phone' | 'cellphone' | 'email' | 'location',
  x: number,
  y: number,
  size: number,
  color: string
): Promise<void> => {
  const svgMap = {
    phone: `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>`,
    cellphone: `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}"><path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z"/></svg>`,
    email: `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>`,
    location: `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>`,
  };

  return new Promise((resolve, reject) => {
    const img = new Image();
    const svg = new Blob([svgMap[iconType]], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(svg);
    
    img.onload = () => {
      ctx.drawImage(img, x, y, size, size);
      URL.revokeObjectURL(url);
      resolve();
    };
    
    img.onerror = reject;
    img.src = url;
  });
};

const loadImage = (src: string): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
};

export const exportToImage = async (signatureData: SignatureData, previewRef: React.RefObject<HTMLDivElement | null>) => {
  if (!previewRef.current) return;

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Set canvas size - Content width similar to template
  const contentWidth = 800;
  const bannerPadding = 40; // Padding on sides of banner
  const bannerAspectRatio = 2000 / 580; // Original banner aspect ratio
  const bannerDisplayWidth = contentWidth - (bannerPadding * 2); // Banner width with padding
  const bannerDisplayHeight = bannerDisplayWidth / bannerAspectRatio; // Calculate height based on aspect ratio
  
  const width = contentWidth;
  
  // We'll calculate exact height after drawing - start with a large enough canvas
  canvas.width = width;
  canvas.height = 2000; // Temporary large height

  // White background (will be resized later)
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, 2000);

  // Draw logo and text side by side (LTR layout)
  const logoX = 40;
  let textX = logoX;
  let currentY = 40;
  let logoHeight = 0;
  let logoWidth = 0;

  // Draw logo on the left
  if (signatureData.logo) {
    try {
      const logoImg = await loadImage(signatureData.logo);
      logoHeight = 150; // Increased from 80 to 110
      logoWidth = (logoImg.width / logoImg.height) * logoHeight;
      ctx.drawImage(logoImg, logoX, currentY, logoWidth, logoHeight);
      // Set text X position after logo with spacing
      textX = logoX + logoWidth + 30;
    } catch (error) {
      console.error('Error loading logo:', error);
    }
  } else {
    textX = logoX;
  }

  // Draw text information on the right (left-aligned)
  ctx.fillStyle = '#000000';
  ctx.font = 'bold 22px Cairo, Arial, sans-serif'; // Increased from 18px to 22px
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';

  let textY = currentY;

  if (signatureData.name) {
    ctx.fillText(signatureData.name, textX, textY);
    textY += 35; // Increased spacing
  }

  if (signatureData.position) {
    ctx.fillStyle = '#0066cc';
    ctx.font = 'bold 20px Cairo, Arial, sans-serif'; // Increased from 16px to 20px
    ctx.fillText(signatureData.position, textX, textY);
    textY += 30; // Increased spacing
  }

  if (signatureData.jobDescription) {
    ctx.fillStyle = '#666666';
    ctx.font = '16px Cairo, Arial, sans-serif'; // Increased from 14px to 16px
    ctx.fillText(signatureData.jobDescription, textX, textY);
    textY += 35; // Increased spacing
  }

  // Draw contact info in two columns
  const iconColor = signatureData.iconColor || '#333333';
  ctx.font = '16px Cairo, Arial, sans-serif'; // Increased from 14px to 16px
  const iconSpacing = 28; // Increased from 25 to 28
  const columnGap = 150; // Space between columns
  const leftColumnX = textX;
  const rightColumnX = textX + columnGap;
  let leftColumnY = textY;
  let rightColumnY = textY;

  // Left column - Phones
  const iconSize = 20; // Increased from 16 to 20
  if (signatureData.cellPhone) {
    // Draw icon with custom color
    await drawIcon(ctx, 'phone', leftColumnX, leftColumnY - 2, iconSize, iconColor);
    // Draw phone number text in default color
    ctx.fillStyle = '#333333';
    const phoneTextX = leftColumnX + iconSize + 8;
    ctx.fillText(signatureData.cellPhone, phoneTextX, leftColumnY);
    leftColumnY += iconSpacing;
  }

  if (signatureData.phone) {
    // Draw icon with custom color
    await drawIcon(ctx, 'cellphone', leftColumnX, leftColumnY - 2, iconSize, iconColor);
    // Draw phone number text in default color
    ctx.fillStyle = '#333333';
    const phoneTextX = leftColumnX + iconSize + 8;
    ctx.fillText(signatureData.phone, phoneTextX, leftColumnY);
    leftColumnY += iconSpacing;
  }

  // Right column - Email and Address
  if (signatureData.email) {
    // Draw icon with custom color
    await drawIcon(ctx, 'email', rightColumnX, rightColumnY - 2, iconSize, iconColor);
    // Draw email text in blue
    const emailTextX = rightColumnX + iconSize + 8;
    ctx.fillStyle = '#0066cc';
    ctx.fillText(signatureData.email, emailTextX, rightColumnY);
    rightColumnY += iconSpacing;
  }

  if (signatureData.address) {
    // Draw icon with custom color
    await drawIcon(ctx, 'location', rightColumnX, rightColumnY - 2, iconSize, iconColor);
    // Draw address text in default color
    ctx.fillStyle = '#333333';
    const addressTextX = rightColumnX + iconSize + 8;
    ctx.fillText(signatureData.address, addressTextX, rightColumnY);
    rightColumnY += iconSpacing;
  }

  // Set textY to the maximum of both columns
  textY = Math.max(leftColumnY, rightColumnY) + 20;

  // Draw banner - scaled to match content width with padding
  const bannerTopMargin = 10; // Reduced top margin
  const bannerBottomPadding = 30; // Bottom padding for banner
  let finalHeight = textY + bannerTopMargin; // Height before banner
  if (signatureData.banner) {
    const bannerY = textY + bannerTopMargin;
    try {
      const bannerImg = await loadImage(signatureData.banner);
      // Draw banner with padding on sides, maintaining aspect ratio
      ctx.drawImage(bannerImg, bannerPadding, bannerY, bannerDisplayWidth, bannerDisplayHeight);
      // Calculate exact final height: banner Y + banner height + bottom padding
      finalHeight = bannerY + bannerDisplayHeight + bannerBottomPadding;
    } catch (error) {
      console.error('Error loading banner:', error);
    }
  } else {
    finalHeight += 20; // Add bottom padding if no banner
  }

  // Resize canvas to exact height needed
  const finalCanvas = document.createElement('canvas');
  finalCanvas.width = width;
  finalCanvas.height = finalHeight;
  const finalCtx = finalCanvas.getContext('2d');
  if (finalCtx) {
    // Copy the drawn content to the correctly sized canvas
    finalCtx.drawImage(canvas, 0, 0, width, finalHeight, 0, 0, width, finalHeight);
    canvas.width = width;
    canvas.height = finalHeight;
    ctx.clearRect(0, 0, width, finalHeight);
    ctx.drawImage(finalCanvas, 0, 0);
  }

  // Download image
  canvas.toBlob((blob) => {
    if (blob) {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      // Use user's name in filename, or default name if no name provided
      const fileName = signatureData.name 
        ? `توقيع-${signatureData.name.replace(/\s+/g, '-')}.png`
        : 'توقيع-بريد-إلكتروني.png';
      a.download = fileName;
      a.click();
      URL.revokeObjectURL(url);
    }
  }, 'image/png');
};

