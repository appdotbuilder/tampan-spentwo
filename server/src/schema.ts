import { z } from 'zod';

// Enum schemas
export const userRoleSchema = z.enum(['admin_sekolah', 'wali_kelas', 'siswa']);
export type UserRole = z.infer<typeof userRoleSchema>;

export const guruStatusSchema = z.enum(['aktif', 'tidak_aktif']);
export type GuruStatus = z.infer<typeof guruStatusSchema>;

export const siswaStatusSchema = z.enum(['aktif', 'lulus', 'tidak_aktif']);
export type SiswaStatus = z.infer<typeof siswaStatusSchema>;

export const jenisTransaksiSchema = z.enum(['menabung', 'menarik']);
export type JenisTransaksi = z.infer<typeof jenisTransaksiSchema>;

export const statusVerifikasiSchema = z.enum(['menunggu', 'terverifikasi', 'ditolak']);
export type StatusVerifikasi = z.infer<typeof statusVerifikasiSchema>;

// Users schema
export const userSchema = z.object({
  id: z.number(),
  username: z.string(),
  password_hash: z.string(),
  role: userRoleSchema,
});

export type User = z.infer<typeof userSchema>;

export const createUserInputSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(6),
  role: userRoleSchema,
});

export type CreateUserInput = z.infer<typeof createUserInputSchema>;

// Sekolah schema
export const sekolahSchema = z.object({
  id: z.number(),
  nama_sekolah: z.string(),
  npsn: z.string(),
  jenjang: z.string(),
  jenis_sekolah: z.string(),
  nama_kepala_sekolah: z.string(),
  nip_nik_kepala: z.string(),
  alamat_sekolah: z.string(),
  nomor_telepon: z.string(),
  email: z.string().email(),
});

export type Sekolah = z.infer<typeof sekolahSchema>;

export const createSekolahInputSchema = z.object({
  nama_sekolah: z.string(),
  npsn: z.string(),
  jenjang: z.string(),
  jenis_sekolah: z.string(),
  nama_kepala_sekolah: z.string(),
  nip_nik_kepala: z.string(),
  alamat_sekolah: z.string(),
  nomor_telepon: z.string(),
  email: z.string().email(),
});

export type CreateSekolahInput = z.infer<typeof createSekolahInputSchema>;

// Guru schema
export const guruSchema = z.object({
  id: z.number(),
  nama_guru: z.string(),
  nip_nik: z.string(),
  nomor_hp: z.string(),
  email: z.string(),
  status: guruStatusSchema,
  user_id: z.number(),
});

export type Guru = z.infer<typeof guruSchema>;

export const createGuruInputSchema = z.object({
  nama_guru: z.string(),
  nip_nik: z.string(),
  nomor_hp: z.string(),
  email: z.string().email(),
  status: guruStatusSchema,
  user_id: z.number(),
});

export type CreateGuruInput = z.infer<typeof createGuruInputSchema>;

// Kelas schema
export const kelasSchema = z.object({
  id: z.number(),
  nama_kelas: z.string(),
  tingkat: z.number().int(),
  wali_kelas_id: z.number(),
});

export type Kelas = z.infer<typeof kelasSchema>;

export const createKelasInputSchema = z.object({
  nama_kelas: z.string(),
  tingkat: z.number().int().min(1).max(12),
  wali_kelas_id: z.number(),
});

export type CreateKelasInput = z.infer<typeof createKelasInputSchema>;

// Siswa schema
export const siswaSchema = z.object({
  id: z.number(),
  nama_siswa: z.string(),
  nisn: z.string(),
  nis: z.string(),
  tanggal_lahir: z.coerce.date(),
  nomor_hp: z.string(),
  email: z.string(),
  kelas_id: z.number(),
  status: siswaStatusSchema,
  user_id: z.number(),
});

export type Siswa = z.infer<typeof siswaSchema>;

export const createSiswaInputSchema = z.object({
  nama_siswa: z.string(),
  nisn: z.string(),
  nis: z.string(),
  tanggal_lahir: z.string(),
  nomor_hp: z.string(),
  email: z.string().email(),
  kelas_id: z.number(),
  status: siswaStatusSchema,
  user_id: z.number(),
});

export type CreateSiswaInput = z.infer<typeof createSiswaInputSchema>;

// Bank schema
export const bankSchema = z.object({
  id: z.number(),
  nama_bank: z.string(),
});

export type Bank = z.infer<typeof bankSchema>;

export const createBankInputSchema = z.object({
  nama_bank: z.string(),
});

export type CreateBankInput = z.infer<typeof createBankInputSchema>;

// Jenis_Rekening schema
export const jenisRekeningSchema = z.object({
  id: z.number(),
  nama_jenis_rekening: z.string(),
});

export type JenisRekening = z.infer<typeof jenisRekeningSchema>;

export const createJenisRekeningInputSchema = z.object({
  nama_jenis_rekening: z.string(),
});

export type CreateJenisRekeningInput = z.infer<typeof createJenisRekeningInputSchema>;

// Rekening_Siswa schema
export const rekeningSiswaSchema = z.object({
  id: z.number(),
  siswa_id: z.number(),
  bank_id: z.number(),
  jenis_rekening_id: z.number(),
  nomor_rekening: z.string(),
});

export type RekeningSiswa = z.infer<typeof rekeningSiswaSchema>;

export const createRekeningSiswaInputSchema = z.object({
  siswa_id: z.number(),
  bank_id: z.number(),
  jenis_rekening_id: z.number(),
  nomor_rekening: z.string(),
});

export type CreateRekeningSiswaInput = z.infer<typeof createRekeningSiswaInputSchema>;

// Transaksi schema
export const transaksiSchema = z.object({
  id: z.number(),
  siswa_id: z.number(),
  tanggal_transaksi: z.coerce.date(),
  jumlah: z.number(),
  jenis_transaksi: jenisTransaksiSchema,
  status_verifikasi: statusVerifikasiSchema,
  catatan_penolakan: z.string().nullable(),
});

export type Transaksi = z.infer<typeof transaksiSchema>;

export const createTransaksiInputSchema = z.object({
  siswa_id: z.number(),
  jumlah: z.number().positive(),
  jenis_transaksi: jenisTransaksiSchema,
  status_verifikasi: statusVerifikasiSchema.optional(),
  catatan_penolakan: z.string().nullable().optional(),
});

export type CreateTransaksiInput = z.infer<typeof createTransaksiInputSchema>;

// Log_Sistem schema
export const logSistemSchema = z.object({
  id: z.number(),
  user_id: z.number(),
  aksi: z.string(),
  tanggal: z.coerce.date(),
  keterangan: z.string(),
});

export type LogSistem = z.infer<typeof logSistemSchema>;

export const createLogSistemInputSchema = z.object({
  user_id: z.number(),
  aksi: z.string(),
  keterangan: z.string(),
});

export type CreateLogSistemInput = z.infer<typeof createLogSistemInputSchema>;

// Harapan_Siswa schema
export const harapanSiswaSchema = z.object({
  id: z.number(),
  siswa_id: z.number(),
  isi_harapan: z.string(),
  tanggal_harapan: z.coerce.date(),
});

export type HarapanSiswa = z.infer<typeof harapanSiswaSchema>;

export const createHarapanSiswaInputSchema = z.object({
  siswa_id: z.number(),
  isi_harapan: z.string(),
});

export type CreateHarapanSiswaInput = z.infer<typeof createHarapanSiswaInputSchema>;

// Badges_Siswa schema
export const badgesSiswaSchema = z.object({
  id: z.number(),
  siswa_id: z.number(),
  nama_badge: z.string(),
  tanggal_dapat: z.coerce.date(),
});

export type BadgesSiswa = z.infer<typeof badgesSiswaSchema>;

export const createBadgesSiswaInputSchema = z.object({
  siswa_id: z.number(),
  nama_badge: z.string(),
});

export type CreateBadgesSiswaInput = z.infer<typeof createBadgesSiswaInputSchema>;