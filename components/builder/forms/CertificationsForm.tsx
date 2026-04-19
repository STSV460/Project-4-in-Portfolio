'use client';

import { useState } from 'react';
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useResumeStore } from '@/store/resumeStore';

export function CertificationsForm() {
  const { data, addCertification, updateCertification, removeCertification } = useResumeStore();
  const [expanded, setExpanded] = useState<string | null>(data.certifications[0]?.id ?? null);

  return (
    <div className="p-4 space-y-3">
      <Button onClick={addCertification} size="sm" variant="outline" className="w-full gap-2 text-xs">
        <Plus className="h-3.5 w-3.5" /> Add Certification
      </Button>

      {data.certifications.map((cert) => (
        <div key={cert.id} className="border border-slate-200 rounded-lg overflow-hidden">
          <div
            className="flex items-center justify-between px-3 py-2.5 cursor-pointer hover:bg-slate-50 bg-white"
            onClick={() => setExpanded(expanded === cert.id ? null : cert.id)}
          >
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-800 truncate">{cert.name || 'New Certification'}</p>
              <p className="text-xs text-slate-500 truncate">{cert.issuer || 'Issuer'}</p>
            </div>
            <div className="flex items-center gap-1 ml-2 shrink-0">
              <Button variant="ghost" size="icon" className="h-6 w-6 text-red-400" onClick={(e) => { e.stopPropagation(); removeCertification(cert.id); }}>
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
              {expanded === cert.id ? <ChevronUp className="h-4 w-4 text-slate-400" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}
            </div>
          </div>

          {expanded === cert.id && (
            <div className="px-3 pb-3 space-y-2 border-t border-slate-100 pt-3 bg-slate-50/40">
              <div>
                <Label className="text-xs text-slate-600 mb-1 block">Certification Name</Label>
                <Input className="h-8 text-sm" value={cert.name} onChange={(e) => updateCertification(cert.id, { name: e.target.value })} placeholder="AWS Certified Developer" />
              </div>
              <div>
                <Label className="text-xs text-slate-600 mb-1 block">Issuing Organization</Label>
                <Input className="h-8 text-sm" value={cert.issuer} onChange={(e) => updateCertification(cert.id, { issuer: e.target.value })} placeholder="Amazon Web Services" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label className="text-xs text-slate-600 mb-1 block">Issue Date</Label>
                  <Input type="month" className="h-8 text-sm" value={cert.date} onChange={(e) => updateCertification(cert.id, { date: e.target.value })} />
                </div>
                <div>
                  <Label className="text-xs text-slate-600 mb-1 block">Expiry Date</Label>
                  <Input type="month" className="h-8 text-sm" value={cert.expiryDate} onChange={(e) => updateCertification(cert.id, { expiryDate: e.target.value })} />
                </div>
              </div>
              <div>
                <Label className="text-xs text-slate-600 mb-1 block">Credential ID</Label>
                <Input className="h-8 text-sm" value={cert.credentialId} onChange={(e) => updateCertification(cert.id, { credentialId: e.target.value })} placeholder="ABC-123456" />
              </div>
              <div>
                <Label className="text-xs text-slate-600 mb-1 block">Credential URL</Label>
                <Input className="h-8 text-sm" value={cert.url} onChange={(e) => updateCertification(cert.id, { url: e.target.value })} placeholder="https://..." />
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
