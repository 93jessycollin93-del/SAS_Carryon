export async function encryptFile(file: File, password: string): Promise<Blob> {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    enc.encode(password),
    "PBKDF2",
    false,
    ["deriveBits", "deriveKey"]
  );
  
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  
  const key = await crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: salt,
      iterations: 100000,
      hash: "SHA-256"
    },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    true,
    ["encrypt", "decrypt"]
  );

  // 1. Compress the file using native browser CompressionStream (gzip) for maximum efficiency
  let dataToEncrypt: ArrayBuffer;
  try {
    const cs = new CompressionStream('gzip');
    const compressedStream = file.stream().pipeThrough(cs);
    const compressedResponse = new Response(compressedStream);
    dataToEncrypt = await compressedResponse.arrayBuffer();
  } catch (e) {
    console.warn("CompressionStream failed or not supported, falling back to uncompressed", e);
    dataToEncrypt = await file.arrayBuffer();
  }

  // 2. Encrypt the compressed data
  const encryptedContent = await crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv: iv
    },
    key,
    dataToEncrypt
  );

  // Store salt and iv with the encrypted content
  const encryptedBlob = new Blob([salt, iv, encryptedContent], { type: 'application/octet-stream' });
  return encryptedBlob;
}
