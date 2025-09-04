import { 
  serial, 
  text, 
  pgTable, 
  timestamp, 
  numeric, 
  integer, 
  date,
  pgEnum
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Enum definitions
export const userRoleEnum = pgEnum('user_role', ['admin_sekolah', 'wali_kelas', 'siswa']);
export const guruStatusEnum = pgEnum('guru_status', ['aktif', 'tidak_aktif']);
export const siswaStatusEnum = pgEnum('siswa_status', ['aktif', 'lulus', 'tidak_aktif']);
export const jenisTransaksiEnum = pgEnum('jenis_transaksi', ['menabung', 'menarik']);
export const statusVerifikasiEnum = pgEnum('status_verifikasi', ['menunggu', 'terverifikasi', 'ditolak']);

// Users table
export const usersTable = pgTable('users', {
  id: serial('id').primaryKey(),
  username: text('username').notNull().unique(),
  password_hash: text('password_hash').notNull(),
  role: userRoleEnum('role').notNull(),
});

// Sekolah table
export const sekolahTable = pgTable('sekolah', {
  id: serial('id').primaryKey(),
  nama_sekolah: text('nama_sekolah').notNull(),
  npsn: text('npsn').notNull().unique(),
  jenjang: text('jenjang').notNull(),
  jenis_sekolah: text('jenis_sekolah').notNull(),
  nama_kepala_sekolah: text('nama_kepala_sekolah').notNull(),
  nip_nik_kepala: text('nip_nik_kepala').notNull(),
  alamat_sekolah: text('alamat_sekolah').notNull(),
  nomor_telepon: text('nomor_telepon').notNull(),
  email: text('email').notNull(),
});

// Guru table
export const guruTable = pgTable('guru', {
  id: serial('id').primaryKey(),
  nama_guru: text('nama_guru').notNull(),
  nip_nik: text('nip_nik').notNull().unique(),
  nomor_hp: text('nomor_hp').notNull(),
  email: text('email').notNull(),
  status: guruStatusEnum('status').notNull(),
  user_id: integer('user_id').notNull().references(() => usersTable.id),
});

// Kelas table
export const kelasTable = pgTable('kelas', {
  id: serial('id').primaryKey(),
  nama_kelas: text('nama_kelas').notNull(),
  tingkat: integer('tingkat').notNull(),
  wali_kelas_id: integer('wali_kelas_id').notNull().references(() => guruTable.id),
});

// Siswa table
export const siswaTable = pgTable('siswa', {
  id: serial('id').primaryKey(),
  nama_siswa: text('nama_siswa').notNull(),
  nisn: text('nisn').notNull().unique(),
  nis: text('nis').notNull().unique(),
  tanggal_lahir: date('tanggal_lahir').notNull(),
  nomor_hp: text('nomor_hp').notNull(),
  email: text('email').notNull(),
  kelas_id: integer('kelas_id').notNull().references(() => kelasTable.id),
  status: siswaStatusEnum('status').notNull(),
  user_id: integer('user_id').notNull().references(() => usersTable.id),
});

// Bank table
export const bankTable = pgTable('bank', {
  id: serial('id').primaryKey(),
  nama_bank: text('nama_bank').notNull(),
});

// Jenis_Rekening table
export const jenisRekeningTable = pgTable('jenis_rekening', {
  id: serial('id').primaryKey(),
  nama_jenis_rekening: text('nama_jenis_rekening').notNull(),
});

// Rekening_Siswa table
export const rekeningSiswaTable = pgTable('rekening_siswa', {
  id: serial('id').primaryKey(),
  siswa_id: integer('siswa_id').notNull().references(() => siswaTable.id),
  bank_id: integer('bank_id').notNull().references(() => bankTable.id),
  jenis_rekening_id: integer('jenis_rekening_id').notNull().references(() => jenisRekeningTable.id),
  nomor_rekening: text('nomor_rekening').notNull().unique(),
});

// Transaksi table
export const transaksiTable = pgTable('transaksi', {
  id: serial('id').primaryKey(),
  siswa_id: integer('siswa_id').notNull().references(() => siswaTable.id),
  tanggal_transaksi: timestamp('tanggal_transaksi').defaultNow().notNull(),
  jumlah: numeric('jumlah', { precision: 12, scale: 2 }).notNull(),
  jenis_transaksi: jenisTransaksiEnum('jenis_transaksi').notNull(),
  status_verifikasi: statusVerifikasiEnum('status_verifikasi').notNull().default('menunggu'),
  catatan_penolakan: text('catatan_penolakan'), // Nullable by default
});

// Log_Sistem table
export const logSistemTable = pgTable('log_sistem', {
  id: serial('id').primaryKey(),
  user_id: integer('user_id').notNull().references(() => usersTable.id),
  aksi: text('aksi').notNull(),
  tanggal: timestamp('tanggal').defaultNow().notNull(),
  keterangan: text('keterangan').notNull(),
});

// Harapan_Siswa table
export const harapanSiswaTable = pgTable('harapan_siswa', {
  id: serial('id').primaryKey(),
  siswa_id: integer('siswa_id').notNull().references(() => siswaTable.id),
  isi_harapan: text('isi_harapan').notNull(),
  tanggal_harapan: date('tanggal_harapan').defaultNow().notNull(),
});

// Badges_Siswa table
export const badgesSiswaTable = pgTable('badges_siswa', {
  id: serial('id').primaryKey(),
  siswa_id: integer('siswa_id').notNull().references(() => siswaTable.id),
  nama_badge: text('nama_badge').notNull(),
  tanggal_dapat: date('tanggal_dapat').defaultNow().notNull(),
});

// Relations
export const usersRelations = relations(usersTable, ({ one, many }) => ({
  guru: one(guruTable, {
    fields: [usersTable.id],
    references: [guruTable.user_id],
  }),
  siswa: one(siswaTable, {
    fields: [usersTable.id],
    references: [siswaTable.user_id],
  }),
  logSistem: many(logSistemTable),
}));

export const guruRelations = relations(guruTable, ({ one, many }) => ({
  user: one(usersTable, {
    fields: [guruTable.user_id],
    references: [usersTable.id],
  }),
  kelasDiampu: many(kelasTable),
}));

export const kelasRelations = relations(kelasTable, ({ one, many }) => ({
  waliKelas: one(guruTable, {
    fields: [kelasTable.wali_kelas_id],
    references: [guruTable.id],
  }),
  siswa: many(siswaTable),
}));

export const siswaRelations = relations(siswaTable, ({ one, many }) => ({
  user: one(usersTable, {
    fields: [siswaTable.user_id],
    references: [usersTable.id],
  }),
  kelas: one(kelasTable, {
    fields: [siswaTable.kelas_id],
    references: [kelasTable.id],
  }),
  rekenings: many(rekeningSiswaTable),
  transaksis: many(transaksiTable),
  harapans: many(harapanSiswaTable),
  badges: many(badgesSiswaTable),
}));

export const bankRelations = relations(bankTable, ({ many }) => ({
  rekenings: many(rekeningSiswaTable),
}));

export const jenisRekeningRelations = relations(jenisRekeningTable, ({ many }) => ({
  rekenings: many(rekeningSiswaTable),
}));

export const rekeningSiswaRelations = relations(rekeningSiswaTable, ({ one }) => ({
  siswa: one(siswaTable, {
    fields: [rekeningSiswaTable.siswa_id],
    references: [siswaTable.id],
  }),
  bank: one(bankTable, {
    fields: [rekeningSiswaTable.bank_id],
    references: [bankTable.id],
  }),
  jenisRekening: one(jenisRekeningTable, {
    fields: [rekeningSiswaTable.jenis_rekening_id],
    references: [jenisRekeningTable.id],
  }),
}));

export const transaksiRelations = relations(transaksiTable, ({ one }) => ({
  siswa: one(siswaTable, {
    fields: [transaksiTable.siswa_id],
    references: [siswaTable.id],
  }),
}));

export const logSistemRelations = relations(logSistemTable, ({ one }) => ({
  user: one(usersTable, {
    fields: [logSistemTable.user_id],
    references: [usersTable.id],
  }),
}));

export const harapanSiswaRelations = relations(harapanSiswaTable, ({ one }) => ({
  siswa: one(siswaTable, {
    fields: [harapanSiswaTable.siswa_id],
    references: [siswaTable.id],
  }),
}));

export const badgesSiswaRelations = relations(badgesSiswaTable, ({ one }) => ({
  siswa: one(siswaTable, {
    fields: [badgesSiswaTable.siswa_id],
    references: [siswaTable.id],
  }),
}));

// Export all tables for proper query building
export const tables = {
  users: usersTable,
  sekolah: sekolahTable,
  guru: guruTable,
  kelas: kelasTable,
  siswa: siswaTable,
  bank: bankTable,
  jenisRekening: jenisRekeningTable,
  rekeningSiswa: rekeningSiswaTable,
  transaksi: transaksiTable,
  logSistem: logSistemTable,
  harapanSiswa: harapanSiswaTable,
  badgesSiswa: badgesSiswaTable,
};