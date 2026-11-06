'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Laptop,
  HardDrive,
  Link as LinkIcon,
  Sparkles,
  FileVideo,
  FileImage,
  Image as ImageIcon,
  Play,
} from 'lucide-react';

export function MediaUploadWidget() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'device' | 'gdrive' | 'url'>('device');

  // Common Form States
  const [altText, setAltText] = useState('');
  const [coverImageUrl, setCoverImageUrl] = useState('');
  const [resourceType, setResourceType] = useState<'image' | 'video'>('image');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);

  // Device Upload States
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Direct URL State
  const [directUrl, setDirectUrl] = useState('');

  // Google Drive States
  const [gdriveLink, setGdriveLink] = useState('');

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSelectedFile(file);
    if (file.type.startsWith('video/')) {
      setResourceType('video');
    } else {
      setResourceType('image');
    }

    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
  };

  /**
   * Helper to format external URLs (YouTube, Vimeo, Google Drive) into playable streamable formats
   */
  const parsePlayableVideoUrl = (rawUrl: string): { streamUrl: string; thumbnail?: string } => {
    // 1. YouTube link
    const ytMatch = rawUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
    if (ytMatch && ytMatch[1]) {
      const videoId = ytMatch[1];
      return {
        streamUrl: `https://www.youtube.com/embed/${videoId}`,
        thumbnail: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
      };
    }

    // 2. Google Drive Link
    const gdriveMatch = rawUrl.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || rawUrl.match(/id=([a-zA-Z0-9_-]+)/);
    if (gdriveMatch && gdriveMatch[1]) {
      const fileId = gdriveMatch[1];
      return {
        streamUrl: `https://drive.google.com/file/d/${fileId}/preview`,
        thumbnail: `https://drive.google.com/thumbnail?id=${fileId}&sz=w1200`,
      };
    }

    return { streamUrl: rawUrl };
  };

  const handleDeviceUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      setError('Please choose a file from your device first.');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);
    setUploadProgress(15);

    try {
      let finalSecureUrl = '';
      let finalPublicId = '';
      let finalFormat = 'mp4';

      // 1. Attempt Cloudinary signed upload first
      try {
        const signRes = await fetch('/api/upload/sign', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            folder: 'vantaframe/uploads',
            resourceType,
          }),
        });

        const signData = await signRes.json();
        if (signRes.ok && signData.success) {
          setUploadProgress(35);
          const formData = new FormData();
          formData.append('file', selectedFile);
          formData.append('api_key', signData.apiKey);
          formData.append('timestamp', signData.timestamp.toString());
          formData.append('signature', signData.signature);
          formData.append('folder', signData.folder);

          const cldUrl = `https://api.cloudinary.com/v1_1/${signData.cloudName}/${resourceType}/upload`;
          const uploadRes = await fetch(cldUrl, { method: 'POST', body: formData });
          const uploadResult = await uploadRes.json();

          if (uploadRes.ok && uploadResult.secure_url) {
            finalSecureUrl = uploadResult.secure_url;
            finalPublicId = uploadResult.public_id;
            finalFormat = uploadResult.format || (resourceType === 'video' ? 'mp4' : 'jpg');
          }
        }
      } catch (cldErr) {
        console.warn('Cloudinary upload bypassed, falling back to server disk storage:', cldErr);
      }

      // 2. Reliable Local Storage Fallback if Cloudinary is misconfigured
      if (!finalSecureUrl) {
        setUploadProgress(50);
        const localFormData = new FormData();
        localFormData.append('file', selectedFile);
        localFormData.append('altText', altText || selectedFile.name);
        localFormData.append('resourceType', resourceType);

        const localRes = await fetch('/api/admin/media/upload', {
          method: 'POST',
          body: localFormData,
        });

        const localData = await localRes.json();
        if (!localRes.ok || !localData.success) {
          throw new Error(localData.message || 'Direct device upload failed');
        }

        finalSecureUrl = localData.secureUrl;
        finalPublicId = localData.publicId;
        finalFormat = localData.format;
      }

      setUploadProgress(85);

      // 3. Register asset in MongoDB catalog
      const registerRes = await fetch('/api/admin/media/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          providerAssetId: finalPublicId,
          publicId: finalPublicId,
          secureUrl: finalSecureUrl,
          posterUrl: coverImageUrl.trim() || undefined,
          resourceType,
          format: finalFormat,
          bytes: selectedFile.size,
          altText: altText || selectedFile.name,
          folder: 'vantaframe/uploads',
        }),
      });

      const registerData = await registerRes.json();
      if (!registerRes.ok || !registerData.success) {
        throw new Error(registerData.message || 'Failed to record in media catalog');
      }

      setUploadProgress(100);
      setSuccess(`Success! "${selectedFile.name}" is uploaded and live in your library.`);
      setSelectedFile(null);
      setPreviewUrl(null);
      setAltText('');
      setCoverImageUrl('');
      if (fileInputRef.current) fileInputRef.current.value = '';
      router.refresh();
    } catch (err: any) {
      console.error('Device upload error:', err);
      setError(err.message || 'Upload failed. Check file size and network.');
    } finally {
      setLoading(false);
      setUploadProgress(null);
    }
  };

  const handleGDriveImport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gdriveLink.trim()) {
      setError('Please provide a Google Drive share link.');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const parsed = parsePlayableVideoUrl(gdriveLink.trim());
      const poster = coverImageUrl.trim() || parsed.thumbnail || undefined;

      const res = await fetch('/api/admin/media/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          providerAssetId: 'gdrive_' + Date.now(),
          publicId: 'vantaframe/gdrive_' + Date.now(),
          secureUrl: parsed.streamUrl,
          posterUrl: poster,
          resourceType,
          format: resourceType === 'video' ? 'mp4' : 'jpg',
          bytes: 1048576,
          altText: altText || 'Google Drive Video Asset',
          folder: 'vantaframe/gdrive',
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to catalog Google Drive media');
      }

      setSuccess('Google Drive asset connected! It will play smoothly with thumbnail preview.');
      setGdriveLink('');
      setAltText('');
      setCoverImageUrl('');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Failed to import Google Drive asset.');
    } finally {
      setLoading(false);
    }
  };

  const handleUrlRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!directUrl.trim()) return;

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const parsed = parsePlayableVideoUrl(directUrl.trim());
      const poster = coverImageUrl.trim() || parsed.thumbnail || undefined;

      const res = await fetch('/api/admin/media/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          providerAssetId: 'cdn_' + Math.random().toString(36).substring(2, 10),
          publicId: 'vantaframe/' + Math.random().toString(36).substring(2, 10),
          secureUrl: parsed.streamUrl,
          posterUrl: poster,
          resourceType,
          format: resourceType === 'video' ? 'mp4' : 'jpg',
          bytes: 500000,
          altText: altText || 'Studio CDN Media Asset',
          folder: 'vantaframe',
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to register CDN asset.');
      }

      setSuccess('Asset registered successfully with cover image preview!');
      setDirectUrl('');
      setAltText('');
      setCoverImageUrl('');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Network communication failure during upload registration.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#101728] border border-white/10 rounded-2xl p-4 sm:p-8 space-y-6">
      {/* Header & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#8B35FF] to-[#12BFFF] flex items-center justify-center text-white shadow-lg shadow-[#8B35FF]/30 shrink-0">
            <UploadCloud className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Media Asset Studio Uploader</h2>
            <p className="text-xs text-slate-400">
              Upload videos/reels from device, Google Drive embed, or direct CDN links
            </p>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex items-center p-1 rounded-xl bg-[#080D1C] border border-white/10 self-start sm:self-auto overflow-x-auto max-w-full">
          <button
            type="button"
            onClick={() => setActiveTab('device')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'device'
                ? 'bg-gradient-to-r from-[#8B35FF] to-[#6366F1] text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Laptop className="w-3.5 h-3.5" />
            <span>Device Upload</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('gdrive')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'gdrive'
                ? 'bg-gradient-to-r from-[#8B35FF] to-[#6366F1] text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <HardDrive className="w-3.5 h-3.5" />
            <span>Google Drive</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('url')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'url'
                ? 'bg-gradient-to-r from-[#8B35FF] to-[#6366F1] text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <LinkIcon className="w-3.5 h-3.5" />
            <span>Direct CDN / YouTube</span>
          </button>
        </div>
      </div>

      {success && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* TAB 1: DEVICE UPLOAD */}
      {activeTab === 'device' && (
        <form onSubmit={handleDeviceUpload} className="space-y-4">
          <div className="border-2 border-dashed border-white/15 hover:border-[#8B35FF]/60 rounded-2xl p-6 text-center transition-all bg-white/[0.02]">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*"
              onChange={handleFileSelect}
              className="hidden"
              id="device-file-input"
            />
            <label htmlFor="device-file-input" className="cursor-pointer block space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-[#8B35FF]/10 text-[#C084FC] mx-auto flex items-center justify-center">
                <UploadCloud className="w-6 h-6" />
              </div>
              <p className="text-xs sm:text-sm font-semibold text-white">
                {selectedFile ? selectedFile.name : 'Click to select video or image from your computer'}
              </p>
              <p className="text-[11px] text-slate-400">
                Supports MP4, MOV, WEBM, JPG, PNG, WEBP (Auto-detects format)
              </p>
            </label>
          </div>

          {previewUrl && (
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
              {resourceType === 'video' ? (
                <div className="w-16 h-12 bg-slate-900 rounded-lg overflow-hidden relative flex items-center justify-center border border-white/10 shrink-0">
                  <video src={previewUrl} className="w-full h-full object-cover" muted />
                  <Play className="w-4 h-4 text-white fill-white absolute" />
                </div>
              ) : (
                <img src={previewUrl} alt="Preview" className="w-14 h-14 object-cover rounded-lg shrink-0" />
              )}
              <div className="flex-1 text-xs text-slate-300 truncate">
                <p className="font-semibold text-white truncate">{selectedFile?.name}</p>
                <p className="text-[10px] text-slate-400">
                  {selectedFile ? (selectedFile.size / 1024 / 1024).toFixed(2) + ' MB' : ''} • {resourceType.toUpperCase()}
                </p>
              </div>
            </div>
          )}

          {uploadProgress !== null && (
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Uploading to Media Library...</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#8B35FF] to-[#12BFFF] transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Asset Title / Alt Text *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Coach Authority Masterclass Reel #4"
                value={altText}
                onChange={(e) => setAltText(e.target.value)}
                className="w-full bg-[#080D1C] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#8B35FF]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Custom Video Cover / Poster Image URL (Optional)
              </label>
              <input
                type="url"
                placeholder="https://images.unsplash.com/... or thumbnail URL"
                value={coverImageUrl}
                onChange={(e) => setCoverImageUrl(e.target.value)}
                className="w-full bg-[#080D1C] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#8B35FF]"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={loading || !selectedFile}
              className="px-6 py-2.5 rounded-xl btn-gradient-primary text-white text-xs font-bold flex items-center space-x-2 disabled:opacity-40 transition-all cursor-pointer shadow-lg"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <UploadCloud className="w-4 h-4" />}
              <span>{loading ? 'Uploading Media...' : 'Upload Media to Library'}</span>
            </button>
          </div>
        </form>
      )}

      {/* TAB 2: GOOGLE DRIVE IMPORT */}
      {activeTab === 'gdrive' && (
        <form onSubmit={handleGDriveImport} className="space-y-4">
          <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-blue-200 space-y-1">
            <p className="font-bold flex items-center gap-1.5">
              <HardDrive className="w-4 h-4 text-blue-400" />
              Streamable Google Drive Embed
            </p>
            <p className="text-[11px] text-blue-300 leading-relaxed">
              Paste your Google Drive link below. We automatically convert it to a smooth in-browser streaming player with cover preview so it plays directly on your site without redirecting users!
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Google Drive Share Link *
            </label>
            <input
              type="url"
              required
              placeholder="https://drive.google.com/file/d/1A2B3C4D.../view?usp=sharing"
              value={gdriveLink}
              onChange={(e) => setGdriveLink(e.target.value)}
              className="w-full bg-[#080D1C] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#8B35FF]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Video Title / Alt Text *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Masterclass Podcast Episode - Raw Video"
                value={altText}
                onChange={(e) => setAltText(e.target.value)}
                className="w-full bg-[#080D1C] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#8B35FF]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Cover Image Thumbnail (Optional)
              </label>
              <input
                type="url"
                placeholder="https://images.unsplash.com/... (Auto-generated if empty)"
                value={coverImageUrl}
                onChange={(e) => setCoverImageUrl(e.target.value)}
                className="w-full bg-[#080D1C] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#8B35FF]"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={loading || !gdriveLink.trim()}
              className="px-6 py-2.5 rounded-xl btn-gradient-primary text-white text-xs font-bold flex items-center space-x-2 disabled:opacity-40 transition-all cursor-pointer shadow-lg"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <HardDrive className="w-4 h-4" />}
              <span>{loading ? 'Connecting Drive File...' : 'Connect Google Drive Video'}</span>
            </button>
          </div>
        </form>
      )}

      {/* TAB 3: DIRECT CDN / YOUTUBE URL */}
      {activeTab === 'url' && (
        <form onSubmit={handleUrlRegister} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Video CDN or YouTube / Vimeo URL *
              </label>
              <input
                type="url"
                required
                value={directUrl}
                onChange={(e) => setDirectUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=... or direct .mp4 CDN URL"
                className="w-full bg-[#080D1C] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#8B35FF]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Type
              </label>
              <select
                value={resourceType}
                onChange={(e) => setResourceType(e.target.value as 'image' | 'video')}
                className="w-full bg-[#080D1C] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#8B35FF]"
              >
                <option value="video">Video / Reel</option>
                <option value="image">Image / Graphic</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Title / Alt Text *
              </label>
              <input
                type="text"
                required
                value={altText}
                onChange={(e) => setAltText(e.target.value)}
                placeholder="e.g. YouTube Long-Form Podcast Cut"
                className="w-full bg-[#080D1C] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#8B35FF]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Cover Image Thumbnail (Optional)
              </label>
              <input
                type="url"
                value={coverImageUrl}
                onChange={(e) => setCoverImageUrl(e.target.value)}
                placeholder="https://images.unsplash.com/... (YouTube auto-fetches HD thumb)"
                className="w-full bg-[#080D1C] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#8B35FF]"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={loading || !directUrl.trim()}
              className="px-6 py-2.5 rounded-xl btn-gradient-primary text-white text-xs font-bold flex items-center space-x-2 disabled:opacity-40 transition-all cursor-pointer shadow-lg"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <UploadCloud className="w-4 h-4" />}
              <span>{loading ? 'Registering Asset...' : 'Save Video & Thumbnail to Catalog'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
