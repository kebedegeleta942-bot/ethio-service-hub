import { VerificationRequest } from '../types';

export const mockVerifications: VerificationRequest[] = [
  {
    id: 'vr_201',
    providerId: 'prov_wonji_carpentry',
    providerName: 'Tolosa Hundessa',
    businessName: 'Wonji Custom Woodcraft',
    businessType: 'individual',
    city: 'Adama',
    submittedAt: '2026-09-24T10:15:00Z',
    documentType: 'Trade Certificate',
    documentNumber: 'OEB-AD-TVET-2021-9942',
    status: 'PENDING',
    notes: 'Submitted Adama TVET Advanced Carpentry Certification & Kebele ID copy.'
  },
  {
    id: 'vr_202',
    providerId: 'prov_adama_auto',
    providerName: 'Kassahun Worku',
    businessName: 'Addis-Adama Auto Masters',
    businessType: 'registered_company',
    city: 'Adama',
    submittedAt: '2026-09-21T14:40:00Z',
    documentType: 'TIN / Business License',
    documentNumber: 'TIN-0098451230-AD',
    status: 'APPROVED',
    notes: 'Verified against Ministry of Trade & Regional Bureau database.'
  },
  {
    id: 'vr_203',
    providerId: 'prov_abebe_elec',
    providerName: 'Abebe Kebede',
    businessName: 'Abebe Electrical Services',
    businessType: 'registered_company',
    city: 'Adama',
    submittedAt: '2026-05-12T09:00:00Z',
    documentType: 'TIN / Business License',
    documentNumber: 'TIN-0044558812-AD',
    status: 'APPROVED',
    notes: 'EEU Certified Class-3 Electrical Contractor License.'
  },
  {
    id: 'vr_204',
    providerId: 'prov_new_painter',
    providerName: 'Mulugeta Tulu',
    businessName: 'Adama Deco Painters',
    businessType: 'individual',
    city: 'Adama',
    submittedAt: '2026-09-25T16:20:00Z',
    documentType: 'National ID (Kebele / Fayda)',
    documentNumber: 'FAYDA-ETH-8849-1092',
    status: 'PENDING',
    notes: 'Awaiting national Fayda digital ID photo match verification.'
  }
];
