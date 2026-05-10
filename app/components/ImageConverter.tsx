'use client';

import { useMemo, useRef, useState } from 'react';

type ResultState = {
  fileName: string;
  originalUrl: string;
  convertedUrl: string;
  originalSize: string;
  convertedSize: string;
  dimensions: string;
};

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  const units = ['KB', 'MB', 'GB'];
  let size = bytes / 1024;
  let unit = units[0];
  for (let i = 1; i < units.length && size >= 1024; i += 1) {
    size /= 1024;
    unit = units[i];
  }
  return `${size.toFixed(size > 100 ? 0 : 1)} ${unit}`;
}

export function ImageConverter() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [result, setResult] = useState<ResultState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [quality, setQuality] = useState(0.92);
  const [busy, setBusy] = useState(false);

  const qualityLabel = useMemo(() => `${Math.round(quality * 100)}%`, [quality]);

  const revokeUrls = () => {
    if (result) {
      URL.revokeObjectURL(result.originalUrl);
      URL.revokeObjectURL(result.convertedUrl);
    }
  };

  const convertFile = async (file: File) => {
    revokeUrls();
    setBusy(true);
    setError(null);
    try {
      if (!file.type.includes('png')) {
        throw new Error('Please choose a PNG file.');
      }
      const originalUrl = URL.createObjectURL(file);
      const img = new Image();
      const loaded = new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Could not read the image.'));
      });
      img.src = originalUrl;
      await loaded;

      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas is not supported in this browser.');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);

      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality));
      if (!blob) throw new Error('Conversion failed.');

      const convertedUrl = URL.createObjectURL(blob);
      const base = file.name.replace(/\.png$/i, '');

      setResult({
        fileName: `${base}.jpg`,
        originalUrl,
        convertedUrl,
        originalSize: formatBytes(file.size),
        convertedSize: formatBytes(blob.size),
        dimensions: `${img.width} × ${img.height}px`,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
      setResult(null);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="card toolCard" aria-labelledby="converter-heading">
      <div>
        <h2 id="converter-heading" style={{ marginTop: 0 }}>Convert PNG to JPG online</h2>
        <p className="helper">Drop a PNG image, adjust JPG quality, preview the result, then download instantly. Everything stays in your browser.</p>
      </div>
      <div className="dropZone">
        <strong>{busy ? 'Converting…' : 'Drag a PNG here or choose a file'}</strong>
        <span className="helper">Transparent areas are flattened onto a white background for JPG export.</span>
        <div className="ctaRow" style={{ justifyContent: 'center' }}>
          <div className="fileWrap">
            <button className="button buttonPrimary" type="button" onClick={() => inputRef.current?.click()}>
              Choose PNG file
            </button>
            <input
              ref={inputRef}
              className="fileInput"
              type="file"
              accept="image/png"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) void convertFile(file);
              }}
            />
          </div>
        </div>
      </div>
      <div>
        <label className="label" htmlFor="quality">JPG quality: {qualityLabel}</label>
        <input
          id="quality"
          type="range"
          min="0.5"
          max="1"
          step="0.01"
          value={quality}
          onChange={(event) => setQuality(Number(event.target.value))}
          style={{ width: '100%' }}
        />
      </div>
      {error ? <p role="alert" className="helper" style={{ color: '#b91c1c' }}>{error}</p> : null}
      {result ? (
        <>
          <div className="previewGrid">
            <div className="previewPane">
              <strong>Original PNG</strong>
              <img src={result.originalUrl} alt="Original PNG preview" />
            </div>
            <div className="previewPane">
              <strong>Converted JPG</strong>
              <img src={result.convertedUrl} alt="Converted JPG preview" />
            </div>
          </div>
          <div className="toolbar">
            <a className="button buttonPrimary" href={result.convertedUrl} download={result.fileName}>Download JPG</a>
            <span className="helper">{result.fileName} · {result.dimensions} · {result.originalSize} → {result.convertedSize}</span>
          </div>
        </>
      ) : null}
    </section>
  );
}
