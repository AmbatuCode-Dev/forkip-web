/**
 * Single source of truth for the AD/ART document shared by the
 * Program Kerja and Non Program Kerja pages. Both the Google Drive
 * view URL (fallback link) and the preview URL (inline embed) are
 * derived from the one Drive file ID below.
 */

const adArtDriveFileId = "1R0vSwLfjwvyA-VWrbkH4tshif8avFZyx";

export const adArtBadge = "PDF";
export const adArtFileName = "AD ART FORUM KIP-KULIAH UNJ.pdf";
export const adArtPreviewTitle = "AD ART FORUM KIP-KULIAH UNJ";
export const adArtViewUrl = `https://drive.google.com/file/d/${adArtDriveFileId}/view`;
export const adArtPreviewUrl = `https://drive.google.com/file/d/${adArtDriveFileId}/preview`;
