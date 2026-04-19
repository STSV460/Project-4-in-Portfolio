'use client';

import { useRef } from 'react';
import { User, Upload, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useResumeStore } from '@/store/resumeStore';
import { usePhotoUpload } from '@/hooks/usePhotoUpload';

export function PersonalInfoForm() {
  const { data, updatePersonal } = useResumeStore();
  const { personal } = data;
  const { handleUpload } = usePhotoUpload();
  const fileRef = useRef<HTMLInputElement>(null);

  const fields = [
    { key: 'firstName', label: 'First Name', placeholder: 'Alex' },
    { key: 'lastName', label: 'Last Name', placeholder: 'Johnson' },
    { key: 'jobTitle', label: 'Job Title', placeholder: 'Full Stack Developer' },
    { key: 'email', label: 'Email', placeholder: 'alex@example.com' },
    { key: 'phone', label: 'Phone', placeholder: '+1 (555) 000-0000' },
    { key: 'location', label: 'Location', placeholder: 'San Francisco, CA' },
    { key: 'website', label: 'Website', placeholder: 'yoursite.dev' },
    { key: 'linkedin', label: 'LinkedIn', placeholder: 'linkedin.com/in/username' },
    { key: 'github', label: 'GitHub', placeholder: 'github.com/username' },
  ] as const;

  return (
    <div className="space-y-4 p-4">
      {/* Photo */}
      <div>
        <Label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 block">
          Profile Photo
        </Label>
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden shrink-0 border-2 border-slate-200">
            {personal.photo ? (
              <img src={personal.photo} alt="profile" className="w-full h-full object-cover" />
            ) : (
              <User className="w-6 h-6 text-slate-400" />
            )}
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="text-xs"
              onClick={() => fileRef.current?.click()}
            >
              <Upload className="h-3 w-3 mr-1" /> Upload
            </Button>
            {personal.photo && (
              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-red-500 hover:text-red-600"
                onClick={() => updatePersonal({ photo: null })}
              >
                <X className="h-3 w-3 mr-1" /> Remove
              </Button>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (file) {
                const base64 = await handleUpload(file);
                if (base64) updatePersonal({ photo: base64 });
              }
              e.target.value = '';
            }}
          />
        </div>
      </div>

      {/* Fields grid */}
      <div className="grid grid-cols-2 gap-3">
        {fields.map(({ key, label, placeholder }) => (
          <div key={key} className={key === 'jobTitle' ? 'col-span-2' : ''}>
            <Label htmlFor={key} className="text-xs text-slate-600 mb-1 block">{label}</Label>
            <Input
              id={key}
              placeholder={placeholder}
              value={personal[key] ?? ''}
              onChange={(e) => updatePersonal({ [key]: e.target.value })}
              className="h-8 text-sm"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
