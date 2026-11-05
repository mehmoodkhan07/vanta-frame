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
} from 'lucide-react';

export function MediaUploadWidget() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'device' | 'gdrive' | 'url'>('device');

  // Common Form States
  const [altText, setAltText] = useState('');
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

  const handleDeviceUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      setError('Please choose a file from your device first.');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);
    setUploadProgress(10);

    try {
      // 1. Get signed signature from backend
      const signRes = await fetch('/api/upload/sign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          folder: 'vantaframe/uploads',
          resourceType: resourceType,
        }),
      });

      const signData = await signRes.json();
      if (!signRes.ok || !signData.success) {
        throw new Error(signData.message || 'Failed to acquire upload signature.');
      }

      setUploadProgress(35);

      // 2. Direct upload to Cloudinary using signed parameters
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('api_key', signData.apiKey);
      formData.append('timestamp', signData.timestamp.toString());
      formData.append('signature', signData.signature);
      formData.append('folder', signData.folder);

      const cloudinaryUrl = `https://api.cloudinary.com/v1_1/${signData.cloudName}/${resourceType}/upload`;

      const uploadRes = await fetch(cloudinaryUrl, {
        method: 'POST',
        body: formData,
      });

      setUploadProgress(75);

      const uploadResult = await uploadRes.json();
      if (!uploadRes.ok) {
        throw new Error(uploadResult.error?.message || 'Cloudinary upload failed.');
      }

      setUploadProgress(90);

      // 3. Register metadata in MongoDB
      const registerRes = await fetch('/api/admin/media/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          providerAssetId: uploadResult.asset_id || uploadResult.public_id,
          publicId: uploadResult.public_id,
          secureUrl: uploadResult.secure_url,
          resourceType: uploadResult.resource_type || resourceType,
          format: uploadResult.format,
          bytes: uploadResult.bytes,
          width: uploadResult.width,
          height: uploadResult.height,
          duration: uploadResult.duration,
          altText: altText || selectedFile.name,
          folder: signData.folder,
        }),
      });

      const registerData = await registerRes.json();
      if (!registerRes.ok || !registerData.success) {
        throw new Error(registerData.message || 'Failed to record asset in media catalog.');
      }

      setUploadProgress(100);
      setSuccess(`Success! "${selectedFile.name}" was uploaded and cataloged.`);
      setSelectedFile(null);
      setPreviewUrl(null);
      setAltText('');
      if (fileInputRef.current) fileInputRef.current.value = '';
      router.refresh();
    } catch (err: any) {
      console.error('Device upload failed:', err);
      setError(err.message || 'An error occurred during upload.');
    } finally {
      setLoading(false);
      setUploadProgress(null);
    }
  };

  const handleUrlRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!directUrl.trim()) return;

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const providerAssetId = 'url_' + Math.random().toString(36).substring(2, 12);
      const publicId = 'vantaframe/' + Math.random().toString(36).substring(2, 10);

      const res = await fetch('/api/admin/media/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          providerAssetId,
          publicId,
          secureUrl: directUrl,
          resourceType,
          format: resourceType === 'video' ? 'mp4' : 'jpg',
          bytes: 500000,
          altText: altText || 'Studio CDN Media Asset',
          folder: 'vantaframe',
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.message || 'Failed to register media asset.');
        setLoading(false);
        return;
      }

      setSuccess('Asset registered successfully in studio media library!');
      setDirectUrl('');
      setAltText('');
      router.refresh();
    } catch {
      setError('Network communication failure during upload registration.');
    } finally {
      setLoading(false);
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
      // Extract Google Drive ID if link format
      let formattedUrl = gdriveLink;
      const fileIdMatch = gdriveLink.match(/\/d\/([a-zA-Z0-9_-]+)/);
      if (fileIdMatch && fileIdMatch[1]) {
        // Direct streamable Google Drive view link
        formattedUrl = `https://drive.google.com/uc?export=view&id=${fileIdMatch[1]}`;
      }

      const res = await fetch('/api/admin/media/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          providerAssetId: 'gdrive_' + (fileIdMatch ? fileIdMatch[1] : Date.now()),
          publicId: 'vantaframe/gdrive_' + Date.now(),
          secureUrl: formattedUrl,
          resourceType,
          format: resourceType === 'video' ? 'mp4' : 'jpg',
          bytes: 1048576,
          altText: altText || 'Imported from Google Drive',
          folder: 'vantaframe/gdrive',
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to catalog Google Drive file.');
      }

      setSuccess('Google Drive file imported into VantaFrame Media Library!');
      setGdriveLink('');
      setAltText('');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Failed to import Google Drive asset.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#101728] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#8B35FF] to-[#12BFFF] flex items-center justify-center text-white shadow-lg shadow-[#8B35FF]/30">
            <UploadCloud className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Media Asset Studio Uploader</h2>
            <p className="text-xs text-slate-400">
              Upload from your device, import from Google Drive, or connect CDN URLs
            </p>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex items-center p-1 rounded-xl bg-[#080D1C] border border-white/10 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab('device')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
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
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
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
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'url'
                ? 'bg-gradient-to-r from-[#8B35FF] to-[#6366F1] text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <LinkIcon className="w-3.5 h-3.5" />
            <span>Direct CDN URL</span>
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

      {/* TAB 1: DEVICE UPLOAD (Signed Cloudinary) */}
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
                {selectedFile ? selectedFile.name : 'Click to select media from your computer'}
              </p>
              <p className="text-[11px] text-slate-400">
                Supports MP4, MOV, WEBM, JPG, PNG, WEBP (Direct secure upload to CDN)
              </p>
            </label>
          </div>

          {previewUrl && (
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
              {resourceType === 'video' ? (
                <FileVideo className="w-8 h-8 text-[#12BFFF]" />
              ) : (
                <img src={previewUrl} alt="Preview" className="w-12 h-12 object-cover rounded-lg" />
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
                <span>Uploading...</span>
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
                Descriptive Alt Text / Label
              </label>
              <input
                type="text"
                placeholder="e.g. Commercial hero product video render"
                value={altText}
                onChange={(e) => setAltText(e.target.value)}
                className="w-full bg-[#080D1C] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#8B35FF]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Media Classification
              </label>
              <select
                value={resourceType}
                onChange={(e) => setResourceType(e.target.value as 'image' | 'video')}
                className="w-full bg-[#080D1C] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#8B35FF]"
              >
                <option value="image">Image (Photograph, Thumbnail, Graphic)</option>
                <option value="video">Video (Advertisement, Reel, Commercial)</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={loading || !selectedFile}
              className="px-6 py-2.5 rounded-xl btn-gradient-primary text-white text-xs font-bold flex items-center space-x-2 disabled:opacity-40 transition-all cursor-pointer"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <UploadCloud className="w-4 h-4" />}
              <span>{loading ? 'Uploading Media...' : 'Upload from Device'}</span>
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
              Google Drive Import Instructions
            </p>
            <p className="text-[11px] text-blue-300 leading-relaxed">
              Ensure your Google Drive file permission is set to <strong>&quot;Anyone with the link can view&quot;</strong>. Paste the shared link below to catalog and stream it within VantaFrame.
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
                Asset Name / Alt Text
              </label>
              <input
                type="text"
                placeholder="e.g. Master Raw Footage - Client Project"
                value={altText}
                onChange={(e) => setAltText(e.target.value)}
                className="w-full bg-[#080D1C] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#8B35FF]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Type
              </label>
              <select
                value={resourceType}
                onChange={(e) => setResourceType(e.target.value as 'image' | 'video')}
                className="w-full bg-[#080D1C] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#8B35FF]"
              >
                <option value="video">Video (Drive Video File)</option>
                <option value="image">Image (Drive Image File)</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={loading || !gdriveLink.trim()}
              className="px-6 py-2.5 rounded-xl btn-gradient-primary text-white text-xs font-bold flex items-center space-x-2 disabled:opacity-40 transition-all cursor-pointer"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <HardDrive className="w-4 h-4" />}
              <span>{loading ? 'Importing from Drive...' : 'Import from Google Drive'}</span>
            </button>
          </div>
        </form>
      )}

      {/* TAB 3: DIRECT CDN URL */}
      {activeTab === 'url' && (
        <form onSubmit={handleUrlRegister} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Media CDN or Cloudinary URL *
              </label>
              <input
                type="url"
                required
                value={directUrl}
                onChange={(e) => setDirectUrl(e.target.value)}
                placeholder="https://res.cloudinary.com/demo/image/upload/sample.jpg"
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
                <option value="image">Image</option>
                <option value="video">Video</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
              Alt Text / Title
            </label>
            <input
              type="text"
              value={altText}
              onChange={(e) => setAltText(e.target.value)}
              placeholder="e.g. AI Product Commercial Showcase"
              className="w-full bg-[#080D1C] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#8B35FF]"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={loading || !directUrl.trim()}
              className="px-6 py-2.5 rounded-xl btn-gradient-primary text-white text-xs font-bold flex items-center space-x-2 disabled:opacity-40 transition-all cursor-pointer"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <UploadCloud className="w-4 h-4" />}
              <span>{loading ? 'Registering Asset...' : 'Save to Media Catalog'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
