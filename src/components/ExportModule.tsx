import { useState, useRef } from 'react';
import { User } from 'firebase/auth';
import { UploadCloud, Download, Lock, File as FileIcon, CheckCircle2, AlertCircle, Database, Server } from 'lucide-react';
import { encryptFile } from '../crypto';

interface ExportModuleProps {
  token: string | null;
  user: User | null;
  onLogin: () => void;
}

export function ExportModule({ token, user, onLogin }: ExportModuleProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [password, setPassword] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{type: 'success' | 'error' | 'info', text: string} | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
      setStatusMsg(null);
    }
  };

  const handleDownload = async () => {
    if (!selectedFile || !password) return;
    setIsProcessing(true);
    setStatusMsg({ type: 'info', text: 'Encrypting file locally...' });
    
    try {
      const encryptedBlob = await encryptFile(selectedFile, password);
      const url = URL.createObjectURL(encryptedBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${selectedFile.name}.encrypted`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      setStatusMsg({ type: 'success', text: 'Downloaded. Safe for iCloud.' });
    } catch (err: any) {
      setStatusMsg({ type: 'error', text: `Failed: ${err.message}` });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDriveUpload = async () => {
    if (!selectedFile || !password || !token) return;
    setIsProcessing(true);
    setStatusMsg({ type: 'info', text: 'Encrypting & Uploading...' });
    
    try {
      const encryptedBlob = await encryptFile(selectedFile, password);
      
      const metadata = { name: `${selectedFile.name}.encrypted`, mimeType: 'application/octet-stream' };
      const form = new FormData();
      form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
      form.append('file', encryptedBlob);

      const res = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: form
      });
      
      if (!res.ok) throw new Error(`Drive API: ${res.statusText}`);
      setStatusMsg({ type: 'success', text: 'Securely uploaded to Drive.' });
    } catch (err: any) {
      setStatusMsg({ type: 'error', text: `Upload failed: ${err.message}` });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-5 backdrop-blur shadow-2xl relative overflow-hidden flex flex-col flex-1 min-h-[250px]">
      <div className="absolute top-0 left-0 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full"></div>
      
      <div className="flex items-center justify-between mb-4 relative z-10">
        <div className="flex items-center space-x-3">
          <Database className="w-5 h-5 text-blue-400" />
          <h2 className="text-sm font-semibold text-slate-200 tracking-wider uppercase">Memory Layer & Sync</h2>
        </div>
        <div className="flex items-center space-x-2 text-[10px] text-slate-400 font-mono bg-slate-950/50 px-2 py-1 rounded border border-slate-800/50">
          <Server className="w-3 h-3 text-emerald-400" />
          <span className="uppercase tracking-wider">Local Vector Store (Chroma)</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 relative z-10 flex-1">
        {/* File Select */}
        <div className="flex-1">
          <div 
            className={`h-full min-h-[120px] border-2 border-dashed rounded-xl p-4 flex flex-col items-center justify-center transition-colors cursor-pointer
              ${selectedFile ? 'border-blue-500/50 bg-blue-500/5' : 'border-slate-700 hover:border-slate-600 bg-slate-950/50'}
            `}
            onClick={() => fileInputRef.current?.click()}
          >
            <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
            {selectedFile ? (
              <div className="text-center">
                <FileIcon className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                <span className="font-medium text-white text-xs block truncate max-w-[200px]">{selectedFile.name}</span>
              </div>
            ) : (
              <div className="text-center">
                <UploadCloud className="w-6 h-6 text-slate-500 mx-auto mb-2" />
                <span className="font-medium text-slate-400 text-xs uppercase tracking-wider">Select Artifact</span>
              </div>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="flex-1 flex flex-col justify-center space-y-3">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-4 w-4 text-slate-500" />
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="AES-GCM Encryption Key"
              className="w-full pl-9 pr-3 py-2 bg-slate-950/80 border border-slate-700 rounded-lg text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500 transition-colors shadow-inner"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            {!user ? (
              <button onClick={onLogin} className="col-span-2 flex items-center justify-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-2 rounded-lg text-[10px] uppercase font-bold tracking-wider transition-colors border border-slate-700">
                <span>Connect Drive to Export</span>
              </button>
            ) : (
              <button
                onClick={handleDriveUpload}
                disabled={isProcessing || !selectedFile || !password}
                className="flex items-center justify-center space-x-1.5 bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 border border-blue-500/30 px-3 py-2 rounded-lg text-[10px] uppercase font-bold tracking-wider transition-colors disabled:opacity-50"
              >
                <UploadCloud className="w-3.5 h-3.5" />
                <span>Google Drive Sync</span>
              </button>
            )}
            
            <button
              onClick={handleDownload}
              disabled={isProcessing || !selectedFile || !password}
              className="flex items-center justify-center space-x-1.5 bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700 px-3 py-2 rounded-lg text-[10px] uppercase font-bold tracking-wider transition-colors disabled:opacity-50"
            >
              <Download className="w-3.5 h-3.5" />
              <span>iCloud / Local</span>
            </button>
          </div>
          
          {statusMsg && (
            <div className={`p-2 rounded border text-[10px] font-mono tracking-wider flex items-center space-x-2
              ${statusMsg.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : ''}
              ${statusMsg.type === 'error' ? 'bg-red-500/10 border-red-500/20 text-red-400' : ''}
              ${statusMsg.type === 'info' ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' : ''}
            `}>
              {statusMsg.type === 'success' && <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />}
              {statusMsg.type === 'error' && <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />}
              {statusMsg.type === 'info' && <div className="w-3.5 h-3.5 border border-blue-400/50 border-t-blue-400 rounded-full animate-spin flex-shrink-0" />}
              <span className="truncate">{statusMsg.text}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
